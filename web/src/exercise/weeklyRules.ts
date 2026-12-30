/**
 * The weekly page for the physio: what was planned, what the camera counted and what the patient says, side by side,
 * with the facts worth reading first. Pure functions; no advice, and no change to the plan.
 * Rules: docs/superpowers/specs/2026-12-30-home-plan-weekly-report-design.md.
 */
import type { StoredCheckup } from '../checkup/checkupStore';
import { tr } from '../i18n';
import { EXERCISE_PACKS } from './exercisePack';
import { dayOf, type HomePlan, type PainDay, type WeeklyAnswer } from './planStore';
import type { StoredSession } from './sessionStore';

/** About 2 points was a meaningful improvement in chronic pain; using it for worsening is our assumption. */
export const PAIN_RISE_POINTS = 2;
export const PAIN_RISE_SOURCE = {
  citation: 'Farrar et al., Pain 2001;94:149-158',
  url: 'https://doi.org/10.1016/S0304-3959(01)00349-9',
};
/** Different days needed in each week before two weeks are compared. */
const MIN_DAYS = 2;

export type Problem =
  | { kind: 'PAIN_LIMIT'; score: number; limit: number; days: number }
  | { kind: 'PAIN_ROSE'; from: number; to: number }
  | { kind: 'RANGE_FELL'; packId: string; from: number; to: number }
  | { kind: 'NOT_SEEN'; days: number; planned: number }
  | { kind: 'NOT_JUDGED'; reps: number; total: number };

export interface ExerciseWeek {
  packId: string;
  /** sets planned up to and including today */
  plannedSets: number;
  cameraSets: number;
  cameraReps: number;
  /** null = the patient skipped the question */
  reportedSets: number | null;
  meanRangeDeg: number | null;
  /** last week's mean, only when both weeks have enough days to compare */
  previousRangeDeg: number | null;
  notJudgedReps: number;
  /** the app counts this exercise and never judges it */
  countOnly: boolean;
}

export interface WeeklyReportData {
  week: string;
  end: string;
  /** false while the week is still running */
  finished: boolean;
  exercises: ExerciseWeek[];
  problems: Problem[];
  painComparable: boolean;
  checkups: StoredCheckup[];
}

export interface WeeklyReportInput {
  plans: readonly HomePlan[];
  sessions: readonly StoredSession[];
  days: readonly PainDay[];
  answers: readonly WeeklyAnswer[];
  checkups: readonly StoredCheckup[];
  /** first day of the week, YYYY-MM-DD */
  week: string;
  today: string;
}

const asUtc = (day: string) => new Date(`${day}T00:00:00Z`);

export function addDays(day: string, n: number): string {
  const date = asUtc(day);
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}

export function weekdayOf(day: string): number {
  return asUtc(day).getUTCDay();
}

/** The Saturday that starts the day's week. */
export function weekStart(day: string): string {
  return addDays(day, -((weekdayOf(day) + 1) % 7));
}

const createdDay = (plan: HomePlan) => dayOf(new Date(plan.createdAt));
const endedDay = (plan: HomePlan) =>
  plan.endedAt ? dayOf(new Date(plan.endedAt)) : '9999-12-31';

/** The clinic day is not a home day, so neither the old nor the new plan counts it. */
function isPlanned(plan: HomePlan, day: string): boolean {
  return (
    createdDay(plan) < day &&
    day < endedDay(plan) &&
    plan.weekdays.includes(weekdayOf(day))
  );
}

/** The lowest pain limit the physio set among the plans of that day. */
export function painLimitOn(plans: readonly HomePlan[], day: string): number | null {
  const limits = plans
    .filter((p) => createdDay(p) <= day && day <= endedDay(p))
    .map((p) => p.painLimit)
    .filter((limit): limit is number => limit !== null);
  return limits.length ? Math.min(...limits) : null;
}

/** Highest pain score of the day; null when none was given. */
export function worstPain(day: PainDay | undefined): number | null {
  const scores = [day?.before ?? null, day?.after ?? null].filter(
    (s): s is number => s !== null,
  );
  return scores.length ? Math.max(...scores) : null;
}

const mean = (values: readonly number[]) =>
  values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;

/** Exercises the patient had a plan for in the week. */
export function weekPacks(
  plans: readonly HomePlan[],
  week: string,
  today: string,
): string[] {
  const end = addDays(week, 6);
  const last = end < today ? end : today;
  return EXERCISE_PACKS.map((pack) => pack.packId).filter((packId) =>
    plans.some(
      (p) => p.packId === packId && createdDay(p) <= last && endedDay(p) > week,
    ),
  );
}

export function buildWeeklyReport(input: WeeklyReportInput): WeeklyReportData {
  const { plans, week, today } = input;
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(week, i));
  const end = weekDays[6]!;
  const soFar = weekDays.filter((day) => day <= today);
  const previous = addDays(week, -7);
  const planIds = new Set(plans.map((p) => p.id));
  const planned = input.sessions
    .filter((s) => s.planId !== undefined && planIds.has(s.planId))
    .map((s) => ({ ...s, day: dayOf(new Date(s.dateIso)) }));
  const inWeek = (start: string) => (item: { day: string }) =>
    item.day >= start && item.day <= addDays(start, 6);
  const sets = planned.filter(inWeek(week));

  const rangeFalls: Problem[] = [];
  const exercises = weekPacks(plans, week, today).map((packId): ExerciseWeek => {
    const pack = EXERCISE_PACKS.find((p) => p.packId === packId)!;
    const own = plans.filter((p) => p.packId === packId && createdDay(p) <= end);
    const plan = [...own]
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .at(-1)!;
    const ownSets = sets.filter((s) => s.packId === packId);
    const reps = ownSets.flatMap((s) => s.reps);

    // ranges are comparable only for the same limb measured by the same code
    const ranges = (start: string) => {
      const same = planned.filter(
        (s) =>
          inWeek(start)(s) &&
          s.packId === packId &&
          s.side === plan.side &&
          s.packVersion === plan.packVersion &&
          s.engineVersion === plan.engineVersion,
      );
      const judged = same.flatMap((s) =>
        s.reps.flatMap((r) =>
          r.assessed && r.rangeDeg !== null ? [{ day: s.day, deg: r.rangeDeg }] : [],
        ),
      );
      return {
        mean: mean(judged.map((r) => r.deg)),
        days: new Set(judged.map((r) => r.day)).size,
      };
    };
    const now = ranges(week);
    const before = ranges(previous);
    const comparable = now.days >= MIN_DAYS && before.days >= MIN_DAYS;
    if (comparable && before.mean! - now.mean! > plan.toleranceDeg) {
      rangeFalls.push({
        kind: 'RANGE_FELL',
        packId,
        from: before.mean!,
        to: now.mean!,
      });
    }
    return {
      packId,
      plannedSets: own.reduce(
        (sum, p) => sum + p.sets * soFar.filter((day) => isPlanned(p, day)).length,
        0,
      ),
      cameraSets: ownSets.length,
      cameraReps: reps.length,
      reportedSets: input.answers.find((a) => a.packId === packId)?.sets ?? null,
      meanRangeDeg: now.mean,
      previousRangeDeg: comparable ? before.mean : null,
      notJudgedReps: reps.filter((r) => !r.assessed && r.cue !== 'NOT_CERTIFIED')
        .length,
      countOnly: pack.correctionCues === false,
    };
  });

  const problems: Problem[] = [];

  const reached = weekDays.flatMap((date) => {
    const score = worstPain(input.days.find((d) => d.date === date));
    const limit = painLimitOn(plans, date);
    return score !== null && limit !== null && score >= limit ? [{ score, limit }] : [];
  });
  const worst = [...reached].sort((a, b) => b.score - a.score)[0];
  if (worst) {
    problems.push({ kind: 'PAIN_LIMIT', ...worst, days: reached.length });
  }

  const after = (start: string) =>
    input.days
      .filter((d) => d.date >= start && d.date <= addDays(start, 6))
      .map((d) => d.after)
      .filter((score): score is number => score !== null);
  const painNow = after(week);
  const painBefore = after(previous);
  const painComparable = painNow.length >= MIN_DAYS && painBefore.length >= MIN_DAYS;
  if (painComparable && mean(painNow)! - mean(painBefore)! >= PAIN_RISE_POINTS) {
    problems.push({ kind: 'PAIN_ROSE', from: mean(painBefore)!, to: mean(painNow)! });
  }

  problems.push(...rangeFalls);

  // today is not over, so it is never "not seen"
  const plannedDays = soFar.filter(
    (day) => day < today && plans.some((p) => isPlanned(p, day)),
  );
  const notSeen = plannedDays.filter((day) => !sets.some((s) => s.day === day));
  if (notSeen.length > 0) {
    problems.push({
      kind: 'NOT_SEEN',
      days: notSeen.length,
      planned: plannedDays.length,
    });
  }

  const notJudged = exercises.reduce((sum, e) => sum + e.notJudgedReps, 0);
  if (notJudged > 0) {
    problems.push({
      kind: 'NOT_JUDGED',
      reps: notJudged,
      total: exercises.reduce((sum, e) => sum + (e.countOnly ? 0 : e.cameraReps), 0),
    });
  }

  return {
    week,
    end,
    finished: end < today,
    exercises,
    problems,
    painComparable,
    checkups: input.checkups.filter((c) =>
      inWeek(week)({ day: dayOf(new Date(c.dateIso)) }),
    ),
  };
}

export function packName(packId: string): string {
  const pack = EXERCISE_PACKS.find((p) => p.packId === packId);
  return pack ? tr(pack.names.ar, pack.names.en) : packId;
}

/** 23/12 */
export function shortDate(day: string): string {
  const [, month, date] = day.split('-');
  return `${Number(date)}/${Number(month)}`;
}

const one = (value: number) => String(Math.round(value * 10) / 10);

export function problemText(problem: Problem): string {
  switch (problem.kind) {
    case 'PAIN_LIMIT':
      return tr(
        `الألم وصل إلى ${problem.score} من 10، والحد الذي وضعه الأخصائي ${problem.limit}. عدد الأيام: ${problem.days}`,
        `Pain reached ${problem.score} out of 10; the physio's limit is ${problem.limit}. Days: ${problem.days}`,
      );
    case 'PAIN_ROSE':
      return tr(
        `متوسط الألم بعد التمرين ارتفع من ${one(problem.from)} إلى ${one(problem.to)}`,
        `Mean pain after exercise rose from ${one(problem.from)} to ${one(problem.to)}`,
      );
    case 'RANGE_FELL':
      return tr(
        `${packName(problem.packId)}: متوسط المدى قلّ من ${Math.round(problem.from)}° إلى ${Math.round(problem.to)}°`,
        `${packName(problem.packId)}: mean range fell from ${Math.round(problem.from)}° to ${Math.round(problem.to)}°`,
      );
    case 'NOT_SEEN':
      return tr(
        `أيام في الخطة لم تسجل فيها الكاميرا تمرينًا: ${problem.days} من ${problem.planned}. ربما تمرن المريض بدونها`,
        `Planned days with no exercise seen by the camera: ${problem.days} of ${problem.planned}. The patient may have exercised without it`,
      );
    case 'NOT_JUDGED':
      return tr(
        `تكرارات لم تستطع الكاميرا تقييمها: ${problem.reps} من ${problem.total}`,
        `Reps the camera could not judge: ${problem.reps} of ${problem.total}`,
      );
  }
}

export function rangeText(exercise: ExerciseWeek): string {
  if (exercise.countOnly) {
    return tr('عدّ فقط، بدون تقييم', 'Counted only, not judged');
  }
  if (exercise.meanRangeDeg === null) {
    return '—';
  }
  const now = `${Math.round(exercise.meanRangeDeg)}°`;
  return exercise.previousRangeDeg === null
    ? tr(
        `${now} (لا توجد جلسات كافية للمقارنة)`,
        `${now} (not enough sessions to compare)`,
      )
    : tr(
        `${now} (الأسبوع السابق ${Math.round(exercise.previousRangeDeg)}°)`,
        `${now} (week before ${Math.round(exercise.previousRangeDeg)}°)`,
      );
}

export function plannedLabel(finished: boolean): string {
  return finished
    ? tr('مجموعات الخطة', 'Planned sets')
    : tr('مجموعات الخطة حتى اليوم', 'Planned sets so far');
}

export function cameraText(exercise: ExerciseWeek): string {
  return tr(
    `${exercise.cameraSets} (التكرارات: ${exercise.cameraReps})`,
    `${exercise.cameraSets} (reps: ${exercise.cameraReps})`,
  );
}

export function reportedText(exercise: ExerciseWeek): string {
  return exercise.reportedSets === null
    ? tr('لم يُجب', 'No answer')
    : String(exercise.reportedSets);
}

export function noProblemText(): string {
  return tr(
    'لم يظهر شيء من نقاط المتابعة هذا الأسبوع. هذا لا يعني أن كل شيء بخير.',
    'None of the follow-up points came up this week. That does not mean everything is fine.',
  );
}

export function painCompareText(): string {
  return tr(
    'الألم بعد التمرين: لا توجد جلسات كافية للمقارنة بالأسبوع السابق.',
    'Pain after exercise: not enough sessions to compare with the week before.',
  );
}

/** The same page as plain text, ready for WhatsApp. */
export function weeklyText(
  patient: string,
  report: WeeklyReportData,
  checkupLine: (item: StoredCheckup) => string,
): string {
  return [
    tr(
      `HomeRehab AI — تقرير الأسبوع ${shortDate(report.week)}–${shortDate(report.end)} للمريض: ${patient}`,
      `HomeRehab AI — week ${shortDate(report.week)}–${shortDate(report.end)} for: ${patient}`,
    ),
    ...(report.problems.length
      ? report.problems.map((p) => `! ${problemText(p)}`)
      : [noProblemText()]),
    ...(report.painComparable ? [] : [painCompareText()]),
    ...report.exercises.map((e) =>
      tr(
        `${packName(e.packId)}: ${plannedLabel(report.finished)} ${e.plannedSets}، الكاميرا ${cameraText(e)}، المريض يقول: ${reportedText(e)}. المدى: ${rangeText(e)}`,
        `${packName(e.packId)}: ${plannedLabel(report.finished)} ${e.plannedSets}, camera ${cameraText(e)}, patient says: ${reportedText(e)}. Range: ${rangeText(e)}`,
      ),
    ),
    ...report.checkups.map(checkupLine),
    tr(
      'قياس بالكاميرا من نموذج بحثي لم يراجعه أخصائي، وليس تشخيصًا.',
      'Camera measurement from a research prototype no physio has reviewed, not a diagnosis.',
    ),
  ].join('\n');
}
