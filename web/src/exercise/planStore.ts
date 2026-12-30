/**
 * The home plan, daily pain scores and weekly answers, on this phone only.
 * Spec: docs/superpowers/specs/2026-12-30-home-plan-weekly-report-design.md. Field names follow Prescription and
 * Reference in api/src/domain/model.ts. No video, image or body points are kept.
 *
 * Unlike the session store there is no in-memory fallback: a plan that would vanish when the app closes must be
 * reported as not saved.
 */
import { deleteCheckups, checkupsFor } from '../checkup/checkupStore';
import { EXERCISE_PACKS, type ExercisePack, type Side } from './exercisePack';
import type { LiveReference } from './liveCoach';
import {
  COACH_ENGINE_VERSION,
  deletePatient,
  readPatient,
  sessionsFor,
  writePatient,
} from './sessionStore';

export interface PlanReference extends LiveReference {
  /** range of the reference rep from its resting angle (deg) */
  rangeDeg: number;
}

export interface HomePlan {
  id: string;
  patient: string;
  packId: string;
  packVersion: number;
  engineVersion: string;
  side: Side;
  sets: number;
  reps: number;
  /** Date.getDay() numbers, 0 = Sunday */
  weekdays: number[];
  toleranceDeg: number;
  /** pain score (1-10) at which the patient stops and calls; null = the physio set none */
  painLimit: number | null;
  goniometerDeg: number | null;
  status: 'active' | 'ended';
  createdAt: string;
  endedAt?: string;
  reference: PlanReference;
}

export interface PainDay {
  patient: string;
  /** local calendar day, YYYY-MM-DD */
  date: string;
  before: number | null;
  after: number | null;
}

export interface WeeklyAnswer {
  patient: string;
  /** first day of the week, YYYY-MM-DD */
  week: string;
  packId: string;
  /** sets the patient says they did, with or without the camera; null = skipped */
  sets: number | null;
  /** day the answer was given */
  answeredOn: string;
}

const PLANS = 'qawam.plans.v1';
const DAYS = 'qawam.days.v1';
const WEEKS = 'qawam.weeks.v1';

function load<T>(key: string): T[] {
  try {
    const parsed: unknown = JSON.parse(globalThis.localStorage?.getItem(key) ?? '[]');
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/** Writes, then reads back: true only when the phone really holds the data. */
function write(key: string, items: readonly unknown[]): boolean {
  try {
    const text = JSON.stringify(items);
    globalThis.localStorage.setItem(key, text);
    return globalThis.localStorage.getItem(key) === text;
  } catch {
    return false;
  }
}

/** Local calendar day, so a late-evening set is not counted on the next (UTC) day. */
export function dayOf(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function plansFor(patient: string): HomePlan[] {
  return load<HomePlan>(PLANS)
    .filter((p) => p.patient === patient)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/** Plans in use, in the order the exercises are listed. */
export function activePlans(patient: string): HomePlan[] {
  const plans = plansFor(patient).filter((p) => p.status === 'active');
  return EXERCISE_PACKS.flatMap((pack) =>
    plans.filter((p) => p.packId === pack.packId),
  );
}

/** Saves the plan; the earlier plan for the same exercise is ended, not deleted. */
export function savePlan(plan: HomePlan): boolean {
  const others = load<HomePlan>(PLANS).map((p) =>
    p.patient === plan.patient && p.packId === plan.packId && p.status === 'active'
      ? { ...p, status: 'ended' as const, endedAt: plan.createdAt }
      : p,
  );
  return write(PLANS, [...others, plan]);
}

export function endPlan(id: string, now = new Date()): boolean {
  return write(
    PLANS,
    load<HomePlan>(PLANS).map((p) =>
      p.id === id && p.status === 'active'
        ? { ...p, status: 'ended' as const, endedAt: now.toISOString() }
        : p,
    ),
  );
}

/** False when the measuring code or the exercise changed since the reference was recorded. */
export function planUsable(plan: HomePlan, pack: ExercisePack): boolean {
  return (
    plan.engineVersion === COACH_ENGINE_VERSION && plan.packVersion === pack.version
  );
}

export function painDaysFor(patient: string): PainDay[] {
  return load<PainDay>(DAYS).filter((d) => d.patient === patient);
}

export function savePain(
  patient: string,
  date: string,
  score: Partial<Pick<PainDay, 'before' | 'after'>>,
): boolean {
  const days = load<PainDay>(DAYS);
  const same = (d: PainDay) => d.patient === patient && d.date === date;
  const old = days.find(same) ?? { patient, date, before: null, after: null };
  return write(DAYS, [...days.filter((d) => !same(d)), { ...old, ...score }]);
}

export function answersFor(patient: string, week: string): WeeklyAnswer[] {
  return load<WeeklyAnswer>(WEEKS).filter(
    (a) => a.patient === patient && a.week === week,
  );
}

export function saveAnswers(answers: readonly WeeklyAnswer[]): boolean {
  const replaced = (old: WeeklyAnswer) =>
    answers.some(
      (a) =>
        a.patient === old.patient && a.week === old.week && a.packId === old.packId,
    );
  return write(WEEKS, [
    ...load<WeeklyAnswer>(WEEKS).filter((a) => !replaced(a)),
    ...answers,
  ]);
}

export function hasPatientData(patient: string): boolean {
  return (
    sessionsFor(patient).length > 0 ||
    checkupsFor(patient).length > 0 ||
    [PLANS, DAYS, WEEKS].some((key) =>
      load<{ patient: string }>(key).some((item) => item.patient === patient),
    )
  );
}

/** Removes everything this phone holds about the patient, name included. False if anything is left. */
export function deletePatientData(patient: string): boolean {
  deletePatient(patient);
  deleteCheckups(patient);
  for (const key of [PLANS, DAYS, WEEKS]) {
    write(
      key,
      load<{ patient: string }>(key).filter((item) => item.patient !== patient),
    );
  }
  if (readPatient().trim() === patient) {
    writePatient('');
  }
  return !hasPatientData(patient);
}
