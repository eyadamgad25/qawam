/**
 * Session history for the progress report, kept in this browser only.
 *
 * Prototype storage: localStorage on the device that ran the session. A real
 * deployment moves this to the clinic's server with patient consent. Every
 * read and write is wrapped so the page still works when storage is blocked.
 */
import { tr } from '../i18n';
import { packById, packCopy } from './exercisePack';
import type { LiveRepFeedback } from './liveCoach';
import type { RepFeedback } from './session';

export interface StoredRep {
  index: number;
  assessed: boolean;
  cue: string | null;
  /** range of motion from the session's resting angle (deg) */
  rangeDeg: number | null;
  /** measured angle at the top of the rep, 2D camera angle (deg) */
  peakAngleDeg: number | null;
  depthDiffDeg: number | null;
  pathDiffDeg: number | null;
  posture: string | null;
  startSeconds: number | null;
  endSeconds: number | null;
}

/**
 * Version of the coaching logic (rep detection, gates, comparison). Bump it
 * whenever a change could alter a session's numbers, so old reports stay
 * interpretable next to new ones.
 */
export const COACH_ENGINE_VERSION = 'coach-2026-11-02';

export interface StoredSession {
  /** unique per session on any device; a future sync uses it to ignore duplicates */
  id: string;
  patient: string;
  packId: string;
  /** pack version and engine version that produced the numbers (absent in sessions saved before 2026-11-02) */
  packVersion?: number;
  engineVersion?: string;
  dateIso: string;
  mode: 'live' | 'file';
  side: string;
  toleranceDeg: number;
  referenceRangeDeg: number;
  goniometerDeg: number | null;
  /** home plan this set was done for; absent = tried outside a plan */
  planId?: string;
  reps: StoredRep[];
}

export interface SessionStats {
  reps: number;
  assessed: number;
  matches: number;
  postureIssues: number;
  meanRangeDeg: number | null;
  maxRangeDeg: number | null;
}

const PATIENT_KEY = 'qawam.patient';
export const DEFAULT_PATIENT = 'مريض تجريبي'; // stored key, not shown translated

/** The patient this phone is set to, as typed. */
export function readPatient(): string {
  try {
    return globalThis.localStorage?.getItem(PATIENT_KEY) || DEFAULT_PATIENT;
  } catch {
    return DEFAULT_PATIENT;
  }
}

export function writePatient(value: string): void {
  try {
    globalThis.localStorage?.setItem(PATIENT_KEY, value);
  } catch {
    // optional convenience
  }
}

const KEY = 'qawam.sessions.v1';
let memory: StoredSession[] = [];

function storage(): Storage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function loadSessions(): StoredSession[] {
  try {
    const raw = storage()?.getItem(KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as StoredSession[];
      }
    }
  } catch {
    // fall back to memory
  }
  return [...memory];
}

/** false = kept in memory for this page only */
function writeSessions(sessions: StoredSession[]): boolean {
  memory = [...sessions];
  try {
    const store = storage();
    store?.setItem(KEY, JSON.stringify(sessions));
    return store !== null;
  } catch {
    return false;
  }
}

/** false when the phone did not store it, so the screen can say so. */
export function saveSession(session: StoredSession): boolean {
  return writeSessions([...loadSessions().filter((s) => s.id !== session.id), session]);
}

/** Exercise sessions only; deletePatientData (planStore) removes everything. */
export function deletePatient(patient: string): void {
  writeSessions(loadSessions().filter((s) => s.patient !== patient));
}

export function sessionsFor(patient: string, packId?: string): StoredSession[] {
  return loadSessions()
    .filter(
      (s) => s.patient === patient && (packId === undefined || s.packId === packId),
    )
    .sort((a, b) => a.dateIso.localeCompare(b.dateIso));
}

export function newSessionId(now = new Date()): string {
  const uuid = globalThis.crypto?.randomUUID?.();
  return (
    uuid ?? `${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  );
}

export function repsFromLive(
  reps: readonly LiveRepFeedback[],
  referenceRangeDeg: number,
): StoredRep[] {
  return reps.map((rep) =>
    rep.assessed
      ? {
          index: rep.index,
          assessed: true,
          cue: rep.cue,
          rangeDeg: referenceRangeDeg + rep.comparison.depthDiffDeg,
          peakAngleDeg: rep.curve.length ? Math.max(...rep.curve) : null,
          depthDiffDeg: rep.comparison.depthDiffDeg,
          pathDiffDeg: rep.comparison.dtwMeanAbsDeg,
          posture: rep.posture?.angle ?? null,
          startSeconds: null,
          endSeconds: null,
        }
      : {
          index: rep.index,
          assessed: false,
          cue: rep.reason,
          rangeDeg: null,
          peakAngleDeg: null,
          depthDiffDeg: null,
          pathDiffDeg: null,
          posture: null,
          startSeconds: null,
          endSeconds: null,
        },
  );
}

export function repsFromFile(
  reps: readonly RepFeedback[],
  peaks: readonly number[],
  referenceRangeDeg: number,
): StoredRep[] {
  return reps.map((rep) => ({
    index: rep.index,
    assessed: true,
    cue: rep.cue,
    rangeDeg: referenceRangeDeg + rep.comparison.depthDiffDeg,
    peakAngleDeg: peaks[rep.index] ?? null,
    depthDiffDeg: rep.comparison.depthDiffDeg,
    pathDiffDeg: rep.comparison.dtwMeanAbsDeg,
    posture: rep.posture?.angle ?? null,
    startSeconds: rep.startSeconds,
    endSeconds: rep.endSeconds,
  }));
}

export function sessionStats(session: StoredSession): SessionStats {
  const assessed = session.reps.filter((r) => r.assessed);
  const ranges = assessed
    .map((r) => r.rangeDeg)
    .filter((v): v is number => v !== null && Number.isFinite(v));
  return {
    reps: session.reps.length,
    assessed: assessed.length,
    matches: assessed.filter((r) => r.cue === 'MATCHES_REFERENCE').length,
    postureIssues: assessed.filter((r) => r.posture !== null).length,
    meanRangeDeg: ranges.length
      ? ranges.reduce((a, b) => a + b, 0) / ranges.length
      : null,
    maxRangeDeg: ranges.length ? Math.max(...ranges) : null,
  };
}

/** Sessions done in the last ``days`` days (adherence). */
export function sessionsInLastDays(
  sessions: readonly StoredSession[],
  days: number,
  now = new Date(),
): number {
  const since = now.getTime() - days * 24 * 3600 * 1000;
  return sessions.filter((s) => new Date(s.dateIso).getTime() >= since).length;
}

function dayLabel(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

/** Short Arabic summary for the physio, ready for WhatsApp. */
export function whatsappSummary(
  patient: string,
  sessions: readonly StoredSession[],
  now = new Date(),
): string {
  if (sessions.length === 0) {
    return tr(
      `HomeRehab AI: لا توجد جلسات مسجّلة للمريض ${patient} بعد.`,
      `HomeRehab AI: no sessions recorded for ${patient} yet.`,
    );
  }
  const last = sessions.at(-1)!;
  const pack = packById(last.packId);
  const stats = sessionStats(last);
  const first = sessionStats(sessions[0]!);
  const lines = [
    tr(
      `HomeRehab AI — ملخص ${pack.names.ar} للمريض: ${patient}`,
      `HomeRehab AI — ${pack.names.en} summary for: ${patient}`,
    ),
    tr(
      `الجلسات في آخر 7 أيام: ${sessionsInLastDays(sessions, 7, now)}`,
      `Sessions in the last 7 days: ${sessionsInLastDays(sessions, 7, now)}`,
    ),
    tr(
      `آخر جلسة (${dayLabel(last.dateIso)}): ${stats.reps} تكرارات، ${stats.matches} قريبة من المرجع`,
      `Last session (${dayLabel(last.dateIso)}): ${stats.reps} reps, ${stats.matches} close to the reference`,
    ),
  ];
  if (stats.meanRangeDeg !== null) {
    lines.push(
      tr(
        `متوسط مدى ${packCopy(pack).measureAr}: ${Math.round(stats.meanRangeDeg)}° (المرجع ${Math.round(last.referenceRangeDeg)}°)`,
        `Mean ${packCopy(pack).measureAr} range: ${Math.round(stats.meanRangeDeg)}° (reference ${Math.round(last.referenceRangeDeg)}°)`,
      ),
    );
  }
  if (
    sessions.length > 1 &&
    first.meanRangeDeg !== null &&
    stats.meanRangeDeg !== null
  ) {
    const change = Math.round(stats.meanRangeDeg - first.meanRangeDeg);
    lines.push(
      tr(
        `التغيّر منذ أول جلسة: ${change > 0 ? '+' : ''}${change}°`,
        `Change since the first session: ${change > 0 ? '+' : ''}${change}°`,
      ),
    );
  }
  if (stats.postureIssues > 0) {
    lines.push(
      tr(
        `ملاحظات وضعية الجسم: ${stats.postureIssues} تكرارات`,
        `Posture notes: ${stats.postureIssues} reps`,
      ),
    );
  }
  if (stats.assessed < stats.reps) {
    lines.push(
      tr(
        `تكرارات لم تُقيَّم بسبب التصوير: ${stats.reps - stats.assessed}`,
        `Reps not judged because of the camera: ${stats.reps - stats.assessed}`,
      ),
    );
  }
  lines.push(
    tr(
      'قياس بالكاميرا من نموذج بحثي، وليس تشخيصًا.',
      'Camera measurement from a research prototype, not a diagnosis.',
    ),
  );
  return lines.join('\n');
}

/** wa.me link; with no number WhatsApp asks whom to send to. */
export function whatsappUrl(text: string, phone = ''): string {
  const digits = phone.replace(/\D/g, '');
  const target = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  return `${target}?text=${encodeURIComponent(text)}`;
}

const CSV_HEADER = [
  'patient',
  'exercise',
  'date',
  'mode',
  'side',
  'rep',
  'assessed',
  'cue',
  'range_deg',
  'peak_angle_deg',
  'reference_range_deg',
  'depth_diff_deg',
  'path_diff_deg',
  'posture',
  'start_s',
  'end_s',
  'tolerance_deg',
  'goniometer_reference_deg',
  'session_id',
  'pack_version',
  'engine_version',
];

function csvCell(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  const text =
    typeof value === 'number' ? String(Math.round(value * 10) / 10) : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** One row per rep, for the goniometer study and the physio's records. */
export function sessionsCsv(sessions: readonly StoredSession[]): string {
  const rows = [CSV_HEADER.join(',')];
  for (const s of sessions) {
    for (const r of s.reps) {
      rows.push(
        [
          s.patient,
          s.packId,
          s.dateIso,
          s.mode,
          s.side,
          r.index + 1,
          r.assessed ? 1 : 0,
          r.cue,
          r.rangeDeg,
          r.peakAngleDeg,
          s.referenceRangeDeg,
          r.depthDiffDeg,
          r.pathDiffDeg,
          r.posture,
          r.startSeconds,
          r.endSeconds,
          s.toleranceDeg,
          s.goniometerDeg,
          s.id,
          s.packVersion,
          s.engineVersion,
        ]
          .map(csvCell)
          .join(','),
      );
    }
  }
  return rows.join('\n') + '\n';
}
