/** Patient side: what the plan asks for today, pain before and after, and one camera run per set. */
import { useState } from 'react';
import { tr } from '../i18n';
import { packById } from './exercisePack';
import LiveCamera from './LiveCamera';
import {
  activePlans,
  dayOf,
  painDaysFor,
  plansFor,
  planUsable,
  savePain,
  type HomePlan,
} from './planStore';
import { weekdayName } from './SavePlan';
import { newSessionId, repsFromLive, saveSession, sessionsFor } from './sessionStore';
import { painLimitOn, worstPain } from './weeklyRules';

function PainScale({
  name,
  legend,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  value: number | null;
  onChange: (score: number) => void;
}) {
  return (
    <fieldset className="choice-field">
      <legend>{legend}</legend>
      <div className="choice-row pain-scale">
        {Array.from({ length: 11 }, (_, score) => (
          <label key={score} className="choice">
            <input
              type="radio"
              name={name}
              checked={value === score}
              onChange={() => onChange(score)}
            />
            <span>{score}</span>
          </label>
        ))}
      </div>
      <p className="field-help">
        {tr(
          '0 = لا ألم، 10 = أشد ألم تتخيله',
          '0 = no pain, 10 = worst pain imaginable',
        )}
      </p>
    </fieldset>
  );
}

export default function TodaySession({
  patient,
  running,
  onRun,
  onSaved,
  onOpenPainCheck,
}: {
  patient: string;
  /** id of the plan whose set is open */
  running: string | null;
  onRun: (planId: string | null) => void;
  onSaved: () => void;
  onOpenPainCheck?: (() => void) | undefined;
}) {
  const [error, setError] = useState<string | null>(null);
  const plans = activePlans(patient);
  if (plans.length === 0) {
    return null;
  }
  const now = new Date();
  const today = dayOf(now);
  const pain = painDaysFor(patient).find((d) => d.date === today);
  const limit = painLimitOn(plans, today);
  const worst = worstPain(pain);
  const stop = limit !== null && worst !== null && worst >= limit;
  const scoreFirst = limit !== null && (pain?.before ?? null) === null;
  const restDay = !plans.some((p) => p.weekdays.includes(now.getDay()));
  const current = stop ? undefined : plans.find((p) => p.id === running);

  function score(change: { before?: number; after?: number }) {
    setError(
      savePain(patient, dayOf(new Date()), change)
        ? null
        : tr(
            'لم تُحفظ درجة الألم على هذا الموبايل.',
            'The pain score was not saved on this phone.',
          ),
    );
    onSaved();
  }

  const setsToday = (plan: HomePlan) =>
    sessionsFor(patient, plan.packId).filter(
      (s) => s.planId === plan.id && dayOf(new Date(s.dateIso)) === today,
    ).length;

  return (
    <section className="session-summary today-session" aria-labelledby="today-title">
      <div className="summary-heading">
        <div>
          <p className="summary-kicker">{patient}</p>
          <h2 id="today-title">
            {tr('جلسة اليوم', 'Today’s session')} · {weekdayName(now.getDay())}
          </h2>
        </div>
      </div>
      {restDay && (
        <p>
          {tr(
            'اليوم راحة في خطتك. التمارين متاحة إذا اتفقت مع أخصائيك على ذلك.',
            'Today is a rest day in your plan. The exercises stay open if you agreed on that with your physio.',
          )}
        </p>
      )}
      <PainScale
        name="pain-before"
        legend={tr('الألم الآن، قبل التمرين', 'Pain now, before exercise')}
        value={pain?.before ?? null}
        onChange={(before) => score({ before })}
      />
      {onOpenPainCheck && (
        <button className="secondary-button" type="button" onClick={onOpenPainCheck}>
          {tr(
            'عندي عرض يقلقني: افتح فحص الألم',
            'Something worries me: open the pain check',
          )}
        </button>
      )}
      {stop && (
        <p className="stop-prompt" role="alert">
          <strong>
            {tr(
              `توقف عن التمرين اليوم واتصل بأخصائيك: درجة الألم ${worst}، والحد الذي وضعه لك ${limit}.`,
              `Stop exercising today and call your physio: your pain score is ${worst}, and the limit they set is ${limit}.`,
            )}
          </strong>
        </p>
      )}
      <ul className="today-list">
        {plans.map((plan) => {
          const pack = packById(plan.packId);
          const done = setsToday(plan);
          const usable = planUsable(plan, pack);
          return (
            <li key={plan.id} data-done={done >= plan.sets}>
              <div>
                <strong>{tr(pack.names.ar, pack.names.en)}</strong>
                <p>
                  {tr(
                    `المجموعات بالكاميرا اليوم: ${done} من ${plan.sets} · التكرارات في كل مجموعة: ${plan.reps}`,
                    `Camera sets today: ${done} of ${plan.sets} · Reps in each set: ${plan.reps}`,
                  )}
                </p>
                {!restDay && !plan.weekdays.includes(now.getDay()) && (
                  <p className="field-help">
                    {tr('ليس من تمارين اليوم في الخطة', 'Not planned for today')}
                  </p>
                )}
                {!usable && (
                  <p className="pose-error">
                    {tr(
                      'تغيّرت طريقة القياس بعد تحديث التطبيق. سجّل تكرارًا مرجعيًا جديدًا مع أخصائيك قبل المقارنة.',
                      'The measuring method changed in an app update. Record a new reference rep with your physio before comparing.',
                    )}
                  </p>
                )}
              </div>
              {usable && !stop && plan.id !== running && (
                <button
                  className="demo-run-button"
                  type="button"
                  disabled={scoreFirst}
                  aria-label={tr(`ابدأ ${pack.names.ar}`, `Start ${pack.names.en}`)}
                  onClick={() => {
                    setError(null);
                    onRun(plan.id);
                  }}
                >
                  {tr('ابدأ', 'Start')}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {scoreFirst && !stop && (
        <p className="field-help">
          {tr('اختر درجة الألم أولًا.', 'Choose your pain score first.')}
        </p>
      )}
      {current && (
        <div className="squat-step">
          <h3>
            {tr(packById(current.packId).names.ar, packById(current.packId).names.en)}
          </h3>
          <LiveCamera
            key={current.id}
            pack={packById(current.packId)}
            mode="home"
            reference={current.reference}
            toleranceDeg={current.toleranceDeg}
            targetReps={current.reps}
            onSessionComplete={(reps) => {
              if (!plansFor(patient).some((p) => p.id === current.id)) {
                return; // the patient was deleted during the set: do not bring data back
              }
              const saved = saveSession({
                id: newSessionId(),
                patient,
                packId: current.packId,
                packVersion: current.packVersion,
                engineVersion: current.engineVersion,
                dateIso: new Date().toISOString(),
                mode: 'live',
                side: current.side,
                toleranceDeg: current.toleranceDeg,
                referenceRangeDeg: current.reference.rangeDeg,
                goniometerDeg: current.goniometerDeg,
                planId: current.id,
                reps: repsFromLive(reps, current.reference.rangeDeg),
              });
              setError(
                saved
                  ? null
                  : tr(
                      'انتهت المجموعة لكنها لم تُحفظ على هذا الموبايل. أخبر أخصائيك.',
                      'The set finished but was not saved on this phone. Tell your physio.',
                    ),
              );
              onSaved();
            }}
          />
          <button
            className="secondary-button"
            type="button"
            onClick={() => onRun(null)}
          >
            {tr('أغلق هذا التمرين', 'Close this exercise')}
          </button>
        </div>
      )}
      {error && (
        <p className="pose-error" role="alert">
          {error}
        </p>
      )}
      <PainScale
        name="pain-after"
        legend={tr('الألم بعد التمرين', 'Pain after exercise')}
        value={pain?.after ?? null}
        onChange={(after) => score({ after })}
      />
    </section>
  );
}
