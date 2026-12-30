// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkupsFor, saveCheckup } from '../checkup/checkupStore';
import ExerciseCoach from './ExerciseCoach';
import { activePlans, dayOf, painDaysFor, savePlan } from './planStore';
import SavePlan from './SavePlan';
import { deletePatient, saveSession, writePatient } from './sessionStore';
import { testPlan, testSession } from './testPlans';

const at = (day: number, hour = 10) => new Date(2026, 11, day, hour);

beforeEach(() => {
  deletePatient('Mona'); // the store also keeps an in-memory copy
  localStorage.clear();
  vi.useFakeTimers({ toFake: ['Date'], now: at(22) }); // a Tuesday
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function openWith(change: Parameters<typeof testPlan>[0] = {}) {
  writePatient('Mona');
  savePlan(testPlan(change));
  return render(<ExerciseCoach />);
}

describe('saving a plan', () => {
  const { id, patient, sets, weekdays, painLimit, status, createdAt, ...base } =
    testPlan();
  void [id, sets, weekdays, painLimit, status, createdAt];

  function fill() {
    fireEvent.change(screen.getByLabelText('عدد المجموعات في اليوم'), {
      target: { value: '3' },
    });
    fireEvent.click(screen.getByLabelText('الثلاثاء'));
    fireEvent.click(screen.getByRole('button', { name: 'احفظ الخطة' }));
  }

  it('needs sets and days, and leaves the pain limit empty unless the physio sets one', () => {
    const onSaved = vi.fn();
    render(<SavePlan patient={patient} base={base} onSaved={onSaved} />);
    fireEvent.click(screen.getByRole('button', { name: 'احفظ الخطة' }));
    expect(screen.getByRole('alert').textContent).toContain('مجموعات');
    expect(activePlans('Mona')).toHaveLength(0);
    fill();
    expect(onSaved).toHaveBeenCalledTimes(1);
    expect(activePlans('Mona')[0]).toMatchObject({
      sets: 3,
      weekdays: [2],
      painLimit: null,
      reference: base.reference,
    });
  });

  it('says so when the phone did not keep it', () => {
    const onSaved = vi.fn();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    render(<SavePlan patient={patient} base={base} onSaved={onSaved} />);
    fill();
    expect(screen.getByRole('alert').textContent).toContain('لم تُحفظ الخطة');
    expect(onSaved).not.toHaveBeenCalled();
  });
});

describe('today’s session', () => {
  it('is there when the app is opened again, with the sets done today', () => {
    openWith();
    saveSession(testSession({ id: 'a', dateIso: at(22, 8).toISOString() }));
    saveSession(testSession({ id: 'b', dateIso: at(21).toISOString() }));
    cleanup();
    render(<ExerciseCoach />);
    const today = screen.getByRole('region', { name: /جلسة اليوم · الثلاثاء/ });
    expect(within(today).getByText(/المجموعات بالكاميرا اليوم: 1 من 2/)).toBeTruthy();
    fireEvent.click(within(today).getByRole('button', { name: /^ابدأ/ }));
    expect(within(today).getByRole('button', { name: 'شغّل الكاميرا' })).toBeTruthy();
  });

  it('moves to the new day when the open app is brought back', () => {
    openWith();
    vi.setSystemTime(at(23));
    fireEvent(document, new Event('visibilitychange'));
    expect(screen.getByRole('region', { name: /جلسة اليوم · الأربعاء/ })).toBeTruthy();
  });

  it('asks for the pain score first when there is a limit, and stops at the limit', () => {
    openWith({ painLimit: 5 });
    const today = screen.getByRole('region', { name: /جلسة اليوم/ });
    const start = () => within(today).queryByRole('button', { name: /^ابدأ/ });
    const before = within(today).getByRole('group', { name: /قبل التمرين/ });
    expect((start() as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(within(before).getByLabelText('4'));
    expect((start() as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(start()!);
    const after = within(today).getByRole('group', { name: /بعد التمرين/ });
    fireEvent.click(within(after).getByLabelText('5'));
    expect(within(today).getByRole('alert').textContent).toContain('اتصل بأخصائيك');
    expect(start()).toBeNull();
    expect(within(today).queryByRole('button', { name: 'شغّل الكاميرا' })).toBeNull();
    expect(painDaysFor('Mona')).toEqual([
      { patient: 'Mona', date: dayOf(at(22)), before: 4, after: 5 },
    ]);
  });

  it('does not compare with a reference from another engine version', () => {
    openWith({ engineVersion: 'coach-old' });
    const today = screen.getByRole('region', { name: /جلسة اليوم/ });
    expect(within(today).getByText(/سجّل تكرارًا مرجعيًا جديدًا/)).toBeTruthy();
    expect(within(today).queryByRole('button', { name: /^ابدأ/ })).toBeNull();
  });
});

describe('weekly report', () => {
  it('asks the patient before it shows any count, and asks again on a later day', () => {
    saveSession(testSession({ dateIso: at(20).toISOString() }));
    openWith({ createdAt: at(19).toISOString() });
    const week = () => screen.getByRole('region', { name: /تقرير الأسبوع/ });
    expect(within(week()).queryByRole('table')).toBeNull();
    fireEvent.change(within(week()).getByRole('spinbutton'), {
      target: { value: '4' },
    });
    fireEvent.click(within(week()).getByRole('button', { name: 'اعرض التقرير' }));
    const cells = within(within(week()).getByRole('table')).getAllByRole('cell');
    expect(cells.map((c) => c.textContent)).toEqual([
      '6', // 20, 21 and 22 December, two sets each
      '1 (التكرارات: 2)',
      '4',
      '80° (لا توجد جلسات كافية للمقارنة)',
    ]);
    expect(
      within(week()).getByText(/لم تسجل فيها الكاميرا تمرينًا: 1 من 2/),
    ).toBeTruthy();
    vi.setSystemTime(at(23));
    fireEvent(document, new Event('visibilitychange'));
    expect(within(week()).queryByRole('table')).toBeNull();
  });

  it('starts with last week when nobody has answered it, and accepts a skipped answer', () => {
    openWith();
    const week = screen.getByRole('region', { name: /12\/12–18\/12/ });
    fireEvent.click(within(week).getByRole('button', { name: 'اعرض التقرير' }));
    expect(within(week).getByText('لم يُجب')).toBeTruthy();
  });
});

describe('patient name and deletion', () => {
  it('locks the name once it has a plan, and does not lock half-way through another name', () => {
    openWith();
    const name = screen.getByLabelText(/^المريض/) as HTMLInputElement;
    expect(name.readOnly).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'غيّر المريض', hidden: true }));
    expect(name.readOnly).toBe(false);
    fireEvent.change(name, { target: { value: 'Mon' } });
    fireEvent.change(name, { target: { value: 'Mona' } });
    fireEvent.change(name, { target: { value: 'Monalisa' } });
    expect(name.readOnly).toBe(false);
    fireEvent.blur(name);
    expect(screen.queryByRole('region', { name: /جلسة اليوم/ })).toBeNull();
    expect(activePlans('Mona')).toHaveLength(1);
  });

  it('asks before deleting, then removes the plan and the check-ups too', () => {
    saveCheckup({
      id: 'c',
      patient: 'Mona',
      kind: 'sts5',
      dateIso: at(20).toISOString(),
      seconds: 14,
      engine: 'test',
    });
    openWith();
    const click = (name: string) =>
      fireEvent.click(screen.getByRole('button', { name, hidden: true }));
    click('امسح بيانات هذا المريض');
    expect(activePlans('Mona')).toHaveLength(1);
    click('نعم، متأكد');
    expect(activePlans('Mona')).toHaveLength(0);
    expect(checkupsFor('Mona')).toHaveLength(0);
    expect(screen.queryByRole('region', { name: /جلسة اليوم/ })).toBeNull();
    expect((screen.getByLabelText(/^المريض/) as HTMLInputElement).value).not.toBe(
      'Mona',
    );
  });
});
