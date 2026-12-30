// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkupsFor, saveCheckup } from '../checkup/checkupStore';
import { SQUAT_PACK } from './exercisePack';
import {
  activePlans,
  answersFor,
  dayOf,
  deletePatientData,
  endPlan,
  hasPatientData,
  painDaysFor,
  plansFor,
  planUsable,
  saveAnswers,
  savePain,
  savePlan,
} from './planStore';
import {
  DEFAULT_PATIENT,
  readPatient,
  saveSession,
  sessionsFor,
  writePatient,
} from './sessionStore';
import { testPlan, testSession } from './testPlans';

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

function fillStorage() {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('full', 'QuotaExceededError');
  });
}

describe('plan store', () => {
  it('keeps the plan and its reference exactly as saved', () => {
    const plan = testPlan();
    expect(savePlan(plan)).toBe(true);
    expect(activePlans('Mona')).toEqual([plan]);
    expect(activePlans('Omar')).toEqual([]);
  });

  it('ends the old plan when the exercise gets a new one, and keeps it', () => {
    savePlan(testPlan({ id: 'old', createdAt: '2026-12-01T10:00:00.000Z' }));
    savePlan(testPlan({ id: 'arm', packId: 'upper-limb.shoulder-flexion' }));
    savePlan(testPlan({ id: 'new', createdAt: '2026-12-20T10:00:00.000Z' }));
    expect(activePlans('Mona').map((p) => p.id)).toEqual(['new', 'arm']);
    expect(plansFor('Mona').find((p) => p.id === 'old')).toMatchObject({
      status: 'ended',
      endedAt: '2026-12-20T10:00:00.000Z',
    });
    expect(endPlan('new')).toBe(true);
    expect(activePlans('Mona').map((p) => p.id)).toEqual(['arm']);
  });

  it('reports a full or blocked phone and leaves the old plan in place', () => {
    savePlan(testPlan({ id: 'old' }));
    fillStorage();
    expect(savePlan(testPlan({ id: 'new' }))).toBe(false);
    expect(savePain('Mona', '2026-12-20', { before: 3 })).toBe(false);
    expect(saveSession(testSession())).toBe(false);
    expect(activePlans('Mona').map((p) => p.id)).toEqual(['old']);
  });

  it('refuses a reference from another engine or exercise version', () => {
    expect(planUsable(testPlan(), SQUAT_PACK)).toBe(true);
    expect(planUsable(testPlan({ engineVersion: 'coach-old' }), SQUAT_PACK)).toBe(
      false,
    );
    expect(planUsable(testPlan({ packVersion: 999 }), SQUAT_PACK)).toBe(false);
  });

  it('keeps both pain scores of a day, and replaces a weekly answer', () => {
    savePain('Mona', '2026-12-20', { before: 0 });
    savePain('Mona', '2026-12-20', { after: 4 });
    expect(painDaysFor('Mona')).toEqual([
      { patient: 'Mona', date: '2026-12-20', before: 0, after: 4 },
    ]);
    const answer = {
      patient: 'Mona',
      week: '2026-12-19',
      packId: SQUAT_PACK.packId,
      sets: 3,
      answeredOn: '2026-12-22',
    };
    saveAnswers([answer]);
    saveAnswers([{ ...answer, sets: null }]);
    expect(answersFor('Mona', '2026-12-19')).toEqual([{ ...answer, sets: null }]);
  });

  it('uses the local day, not the UTC one', () => {
    expect(dayOf(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(dayOf(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05');
  });

  it('deletes everything about one patient and nothing about another', () => {
    for (const patient of ['Mona', 'Omar']) {
      savePlan(testPlan({ id: patient, patient }));
      savePain(patient, '2026-12-20', { before: 2 });
      saveSession(testSession({ id: patient, patient }));
      saveCheckup({
        id: patient,
        patient,
        kind: 'sts5',
        dateIso: '2026-12-20T10:00:00.000Z',
        seconds: 14,
        engine: 'test',
      });
      saveAnswers([
        {
          patient,
          week: '2026-12-19',
          packId: SQUAT_PACK.packId,
          sets: 1,
          answeredOn: '2026-12-22',
        },
      ]);
    }
    writePatient('Mona');
    expect(deletePatientData('Mona')).toBe(true);
    expect(JSON.stringify({ ...localStorage })).not.toContain('Mona');
    expect(readPatient()).toBe(DEFAULT_PATIENT);
    expect(hasPatientData('Omar')).toBe(true);
    expect(sessionsFor('Omar')).toHaveLength(1);
    expect(checkupsFor('Omar')).toHaveLength(1);
    expect(activePlans('Omar')).toHaveLength(1);
  });
});
