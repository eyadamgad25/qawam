/** Plan and session builders shared by the tests. */
import { SQUAT_PACK } from './exercisePack';
import type { HomePlan } from './planStore';
import {
  COACH_ENGINE_VERSION,
  type StoredRep,
  type StoredSession,
} from './sessionStore';

export function testPlan(change: Partial<HomePlan> = {}): HomePlan {
  return {
    id: 'plan-1',
    patient: 'Mona',
    packId: SQUAT_PACK.packId,
    packVersion: SQUAT_PACK.version,
    engineVersion: COACH_ENGINE_VERSION,
    side: 'left',
    sets: 2,
    reps: 8,
    weekdays: [0, 1, 2, 3, 4, 5, 6],
    toleranceDeg: 14,
    painLimit: null,
    goniometerDeg: null,
    status: 'active',
    createdAt: new Date(2026, 11, 1, 10).toISOString(),
    reference: {
      curve: [5, 40, 85, 40, 5],
      baseDeg: 5,
      rangeDeg: 80,
      durationSeconds: 3,
      side: 'left',
      posture: { trunk: [1, 2, 1], hip: null },
    },
    ...change,
  };
}

/** One rep per range; null = the camera could not judge it. */
export function testReps(
  ranges: readonly (number | null)[],
  reason = 'VIEW_MISMATCH',
): StoredRep[] {
  return ranges.map((rangeDeg, index) => ({
    index,
    assessed: rangeDeg !== null,
    cue: rangeDeg === null ? reason : 'MATCHES_REFERENCE',
    rangeDeg,
    peakAngleDeg: rangeDeg,
    depthDiffDeg: null,
    pathDiffDeg: null,
    posture: null,
    startSeconds: null,
    endSeconds: null,
  }));
}

export function testSession(change: Partial<StoredSession> = {}): StoredSession {
  return {
    id: 'set-1',
    patient: 'Mona',
    packId: SQUAT_PACK.packId,
    packVersion: SQUAT_PACK.version,
    engineVersion: COACH_ENGINE_VERSION,
    dateIso: new Date(2026, 11, 20, 10).toISOString(),
    mode: 'live',
    side: 'left',
    toleranceDeg: 14,
    referenceRangeDeg: 80,
    goniometerDeg: null,
    planId: 'plan-1',
    reps: testReps([80, 80]),
    ...change,
  };
}
