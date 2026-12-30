// @vitest-environment jsdom

import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { LiveRepFeedback } from './liveCoach';
import { deletePatientData, hasPatientData, savePlan } from './planStore';
import { deletePatient, sessionsFor } from './sessionStore';
import { testPlan } from './testPlans';
import TodaySession from './TodaySession';

let finishSet: (reps: LiveRepFeedback[]) => void = () => undefined;
vi.mock('./LiveCamera', () => ({
  default: (props: { onSessionComplete: typeof finishSet }) => {
    finishSet = props.onSessionComplete;
    return null;
  },
}));

const REP: LiveRepFeedback = {
  index: 0,
  assessed: false,
  reason: 'VIEW_MISMATCH',
  messageAr: '',
  spokenAr: '',
};

beforeEach(() => {
  deletePatient('Mona');
  localStorage.clear();
  savePlan(testPlan());
  render(
    <TodaySession patient="Mona" running="plan-1" onRun={vi.fn()} onSaved={vi.fn()} />,
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('saves a finished set under its plan', () => {
  act(() => finishSet([REP]));
  expect(sessionsFor('Mona')).toMatchObject([
    { planId: 'plan-1', referenceRangeDeg: 80, reps: [{ assessed: false }] },
  ]);
});

it('does not bring data back when the patient was deleted during a set', () => {
  deletePatientData('Mona');
  act(() => finishSet([REP]));
  expect(hasPatientData('Mona')).toBe(false);
});

it('says so when a finished set could not be stored', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('full', 'QuotaExceededError');
  });
  act(() => finishSet([REP]));
  expect(screen.getByRole('alert').textContent).toContain('لم تُحفظ');
});
