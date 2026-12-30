import { afterEach, describe, expect, it } from 'vitest';
import { setLang } from '../i18n';
import type { HomePlan, PainDay } from './planStore';
import type { StoredSession } from './sessionStore';
import { testPlan, testReps, testSession } from './testPlans';
import {
  addDays,
  buildWeeklyReport,
  weekStart,
  weeklyText,
  type WeeklyReportInput,
} from './weeklyRules';

afterEach(() => setLang('ar'));

// Saturday 19 to Friday 25 December 2026; the week before starts on the 12th
const WEEK = '2026-12-19';
const at = (day: number, hour = 10) => new Date(2026, 11, day, hour).toISOString();
const set = (day: number, change: Partial<StoredSession> = {}) =>
  testSession({ id: `${day}-${Math.random()}`, dateIso: at(day), ...change });
const pain = (day: number, after: number | null, before: number | null = null) =>
  ({ patient: 'Mona', date: `2026-12-${day}`, before, after }) satisfies PainDay;

function report(change: Partial<WeeklyReportInput> = {}) {
  return buildWeeklyReport({
    plans: [testPlan()],
    sessions: [],
    days: [],
    answers: [],
    checkups: [],
    week: WEEK,
    today: '2026-12-28',
    ...change,
  });
}
const find = (r: ReturnType<typeof report>, kind: string) =>
  r.problems.find((p) => p.kind === kind);

describe('weeks', () => {
  it('run from Saturday to Friday, across a year end', () => {
    expect(weekStart('2026-12-19')).toBe('2026-12-19');
    expect(weekStart('2026-12-25')).toBe('2026-12-19');
    expect(weekStart('2027-01-01')).toBe('2026-12-26');
    expect(addDays('2026-12-26', 7)).toBe('2027-01-02');
  });

  it('take a set late on Friday and leave out the one early on Saturday', () => {
    const r = report({
      sessions: [set(25, { dateIso: at(25, 23) }), set(26, { dateIso: at(26, 0) })],
    });
    expect(r.exercises[0]!.cameraSets).toBe(1);
  });
});

describe('planned, camera and reported counts', () => {
  it('stay apart, and leave out sets done outside the plan', () => {
    const outside = set(21);
    delete outside.planId;
    const r = report({
      sessions: [set(20), set(20), outside],
      answers: [
        {
          patient: 'Mona',
          week: WEEK,
          packId: testPlan().packId,
          sets: 9,
          answeredOn: '2026-12-26',
        },
      ],
    });
    expect(r.exercises).toHaveLength(1);
    expect(r.exercises[0]).toMatchObject({
      plannedSets: 14,
      cameraSets: 2,
      cameraReps: 4,
      reportedSets: 9,
    });
  });

  it('count today as planned but never as not seen', () => {
    const r = report({ today: '2026-12-21', sessions: [set(19)] });
    expect(r.exercises[0]!.plannedSets).toBe(6);
    expect(find(r, 'NOT_SEEN')).toEqual({ kind: 'NOT_SEEN', days: 1, planned: 2 });
  });

  it('count each home day once when the plan changes mid-week, without the clinic day', () => {
    const plans: HomePlan[] = [
      testPlan({ id: 'old', sets: 2, status: 'ended', endedAt: at(22) }),
      testPlan({ id: 'new', sets: 3, createdAt: at(22) }),
    ];
    const r = report({
      plans,
      sessions: [set(20, { planId: 'old' }), set(23, { planId: 'new' })],
    });
    // old: 19, 20, 21 (2 sets); new: 23, 24, 25 (3 sets)
    expect(r.exercises[0]).toMatchObject({ plannedSets: 15, cameraSets: 2 });
    expect(find(r, 'NOT_SEEN')).toEqual({ kind: 'NOT_SEEN', days: 4, planned: 6 });
  });

  it('respect the chosen weekdays and say nothing when every planned day was seen', () => {
    const r = report({
      plans: [testPlan({ weekdays: [0, 2] })],
      sessions: [set(20), set(22)],
    });
    expect(r.exercises[0]!.plannedSets).toBe(4);
    expect(find(r, 'NOT_SEEN')).toBeUndefined();
  });

  it('leave out an exercise whose plan had ended before the week', () => {
    const ended = testPlan({ status: 'ended', endedAt: at(15) });
    expect(report({ plans: [ended] }).exercises).toEqual([]);
  });
});

describe('problems first', () => {
  it('shows the pain limit at the limit, not below it, and not when none was set', () => {
    const plans = [testPlan({ painLimit: 5 })];
    expect(
      find(report({ plans, days: [pain(20, 4, 4)] }), 'PAIN_LIMIT'),
    ).toBeUndefined();
    expect(
      find(report({ plans, days: [pain(20, 2, 5), pain(21, 7)] }), 'PAIN_LIMIT'),
    ).toEqual({ kind: 'PAIN_LIMIT', score: 7, limit: 5, days: 2 });
    expect(find(report({ days: [pain(20, 10)] }), 'PAIN_LIMIT')).toBeUndefined();
  });

  it('shows rising pain from 2 points, and only with two days in each week', () => {
    const before = [pain(13, 3), pain(14, 3)];
    const rose = (days: PainDay[]) => find(report({ days }), 'PAIN_ROSE');
    expect(rose([...before, pain(20, 5), pain(21, 5)])).toMatchObject({
      from: 3,
      to: 5,
    });
    expect(rose([...before, pain(20, 5), pain(21, 4)])).toBeUndefined();
    const single = report({ days: [...before, pain(20, 9)] });
    expect(find(single, 'PAIN_ROSE')).toBeUndefined();
    expect(single.painComparable).toBe(false);
  });

  it('shows a range drop only past the physio tolerance', () => {
    const fell = (deg: number, change: Partial<StoredSession> = {}) =>
      find(
        report({
          sessions: [
            set(13, { reps: testReps([80]) }),
            set(14, { reps: testReps([80]) }),
            set(20, { reps: testReps([deg]), ...change }),
            set(21, { reps: testReps([deg]), ...change }),
          ],
        }),
        'RANGE_FELL',
      );
    expect(fell(66)).toBeUndefined(); // exactly 14 degrees
    expect(fell(65)).toMatchObject({ from: 80, to: 65 });
    expect(fell(40, { side: 'right' })).toBeUndefined();
    expect(fell(40, { engineVersion: 'coach-old' })).toBeUndefined();
    expect(fell(40, { packVersion: 999 })).toBeUndefined();
  });

  it('does not compare two sets of one day', () => {
    const r = report({
      sessions: [13, 14, 20, 20].map((day) =>
        set(day, { reps: testReps([day < 19 ? 80 : 40]) }),
      ),
    });
    expect(find(r, 'RANGE_FELL')).toBeUndefined();
    expect(r.exercises[0]).toMatchObject({ meanRangeDeg: 40, previousRangeDeg: null });
  });

  it('counts reps it could not judge, but not exercises it only counts', () => {
    const packId = 'upper-limb.shoulder-abduction';
    const r = report({
      plans: [testPlan(), testPlan({ id: 'arm', packId })],
      sessions: [
        set(20, { reps: testReps([80, null, null]) }),
        set(20, {
          planId: 'arm',
          packId,
          reps: testReps([null, null], 'NOT_CERTIFIED'),
        }),
      ],
    });
    expect(find(r, 'NOT_JUDGED')).toMatchObject({ reps: 2, total: 3 });
    expect(r.exercises.find((e) => e.packId === packId)).toMatchObject({
      countOnly: true,
      cameraReps: 2,
      notJudgedReps: 0,
    });
  });

  it('keeps the agreed order and never says "missed"', () => {
    const r = report({
      plans: [testPlan({ painLimit: 5 })],
      days: [pain(13, 1), pain(14, 1), pain(20, 6), pain(21, 6)],
      sessions: [
        set(13),
        set(14),
        set(20, { reps: testReps([40, null]) }),
        set(21, { reps: testReps([40]) }),
      ],
    });
    expect(r.problems.map((p) => p.kind)).toEqual([
      'PAIN_LIMIT',
      'PAIN_ROSE',
      'RANGE_FELL',
      'NOT_SEEN',
      'NOT_JUDGED',
    ]);
    const arabic = weeklyText('Mona', r, () => '');
    expect(arabic).not.toMatch(/فات|فوّت|أهمل|لم يتمرن/);
    expect(arabic).toContain('ليس تشخيصًا');
    setLang('en');
    const english = weeklyText('Mona', r, () => '');
    expect(english).not.toMatch(/missed|skipped/i);
    expect(english).toContain('may have exercised without it');
  });
});
