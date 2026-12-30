/** The weekly page: asks the patient first, then shows plan, camera and answer side by side. */
import { useState } from 'react';
import { TEST_COPY, VALIDATED } from '../checkup/CheckupPanel';
import { checkupsFor, type StoredCheckup } from '../checkup/checkupStore';
import { tr } from '../i18n';
import LiteratureNote from '../LiteratureNote';
import {
  answersFor,
  dayOf,
  painDaysFor,
  plansFor,
  saveAnswers,
  type WeeklyAnswer,
} from './planStore';
import { printReport, readPhone } from './ProgressReport';
import { sessionsFor, whatsappUrl } from './sessionStore';
import {
  addDays,
  buildWeeklyReport,
  cameraText,
  noProblemText,
  packName,
  painCompareText,
  PAIN_RISE_SOURCE,
  plannedLabel,
  problemText,
  rangeText,
  reportedText,
  shortDate,
  weekPacks,
  weekStart,
  weeklyText,
} from './weeklyRules';

function checkupLine(item: StoredCheckup): string {
  const copy = TEST_COPY[item.kind];
  const value =
    item.kind === 'sts30'
      ? `${item.count}`
      : `${item.seconds?.toFixed(1)} ${tr('ث', 's')}`;
  const note = VALIDATED[item.kind] ? '' : tr(' (غير متحقق منه)', ' (not validated)');
  return `${tr(copy.titleAr, copy.titleEn)}: ${value}${note}`;
}

/** Blank = skipped. Null when a field is not a whole number from 0 to 100. */
function parseAnswers(
  packs: readonly string[],
  text: Readonly<Record<string, string>>,
): Map<string, number | null> | null {
  const result = new Map<string, number | null>();
  for (const packId of packs) {
    const value = text[packId]?.trim() ?? '';
    const sets = Number(value);
    if (value && (!Number.isInteger(sets) || sets < 0 || sets > 100)) {
      return null;
    }
    result.set(packId, value ? sets : null);
  }
  return result;
}

function WeeklyQuestion({
  dates,
  packs,
  onAnswer,
}: {
  dates: string;
  packs: readonly string[];
  /** false when the phone did not store the answers */
  onAnswer: (sets: Map<string, number | null>) => boolean;
}) {
  const [text, setText] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="squat-settings"
      onSubmit={(event) => {
        event.preventDefault();
        const sets = parseAnswers(packs, text);
        if (!sets) {
          setError(
            tr(
              'أدخل عددًا صحيحًا من 0 إلى 100.',
              'Enter a whole number from 0 to 100.',
            ),
          );
        } else if (!onAnswer(sets)) {
          setError(
            tr(
              'لم تُحفظ الإجابة على هذا الموبايل.',
              'The answer was not saved on this phone.',
            ),
          );
        }
      }}
      noValidate
    >
      <p>
        {tr(
          `سؤال للمريض أولًا: كم مجموعة عملت في أسبوع ${dates}، بالكاميرا أو بدونها؟ اترك الخانة فارغة إذا كنت لا تريد الإجابة.`,
          `A question for the patient first: how many sets did you do in the week ${dates}, with or without the camera? Leave a box empty if you prefer not to answer.`,
        )}
      </p>
      {packs.map((packId) => (
        <div key={packId}>
          <label className="pain-demo-label" htmlFor={`week-${packId}`}>
            {packName(packId)}
          </label>
          <input
            id={`week-${packId}`}
            type="number"
            min="0"
            max="100"
            inputMode="numeric"
            value={text[packId] ?? ''}
            onChange={(event) => {
              const value = event.currentTarget.value;
              setText((old) => ({ ...old, [packId]: value }));
            }}
          />
        </div>
      ))}
      {error && (
        <p className="pose-error" role="alert">
          {error}
        </p>
      )}
      <div className="report-buttons">
        <button className="demo-run-button" type="submit">
          {tr('اعرض التقرير', 'Show the report')}
        </button>
      </div>
    </form>
  );
}

export default function WeeklyReport({
  patient,
  onChanged,
}: {
  patient: string;
  onChanged: () => void;
}) {
  const [chosen, setChosen] = useState<'this' | 'last' | null>(null);
  const plans = plansFor(patient);
  if (plans.length === 0) {
    return null;
  }
  const today = dayOf(new Date());
  const thisWeek = weekStart(today);
  const lastWeek = addDays(thisWeek, -7);
  /** An answer from before the week ended is only good on the day it was given. */
  const validAnswers = (week: string): WeeklyAnswer[] =>
    answersFor(patient, week).filter(
      (a) => a.answeredOn === today || a.answeredOn > addDays(week, 6),
    );
  const answered = (week: string) => {
    const answers = validAnswers(week);
    return weekPacks(plans, week, today).every((packId) =>
      answers.some((a) => a.packId === packId),
    );
  };
  // a finished week nobody has answered yet comes first
  const pick = chosen ?? (answered(lastWeek) ? 'this' : 'last');
  const week = pick === 'this' ? thisWeek : lastWeek;
  const packs = weekPacks(plans, week, today);
  const dates = `${shortDate(week)}–${shortDate(addDays(week, 6))}`;
  const report =
    packs.length > 0 && answered(week)
      ? buildWeeklyReport({
          plans,
          sessions: sessionsFor(patient),
          days: painDaysFor(patient),
          answers: validAnswers(week),
          checkups: checkupsFor(patient),
          week,
          today,
        })
      : null;
  const text = report ? weeklyText(patient, report, checkupLine) : '';

  return (
    <section
      className="session-summary physio-report weekly-report"
      aria-labelledby="weekly-title"
    >
      <div className="summary-heading">
        <div>
          <p className="summary-kicker">{patient}</p>
          <h2 id="weekly-title">
            {tr('تقرير الأسبوع', 'Weekly report')} <bdi>{dates}</bdi>
          </h2>
        </div>
        <span className="simulation-badge">
          {tr('محفوظ على هذا الجهاز فقط', 'Saved on this device only')}
        </span>
      </div>
      <div
        className="scenario-picker no-print"
        role="group"
        aria-label={tr('اختر الأسبوع', 'Choose the week')}
      >
        <button
          type="button"
          aria-pressed={pick === 'this'}
          onClick={() => setChosen('this')}
        >
          {tr('هذا الأسبوع', 'This week')}
        </button>
        <button
          type="button"
          aria-pressed={pick === 'last'}
          onClick={() => setChosen('last')}
        >
          {tr('الأسبوع الماضي', 'Last week')}
        </button>
      </div>
      {packs.length === 0 && (
        <p>
          {tr('لم تكن هناك خطة في هذا الأسبوع.', 'There was no plan in this week.')}
        </p>
      )}
      {packs.length > 0 && !report && (
        <WeeklyQuestion
          key={week}
          dates={dates}
          packs={packs}
          onAnswer={(sets) => {
            const saved = saveAnswers(
              packs.map((packId) => ({
                patient,
                week,
                packId,
                sets: sets.get(packId) ?? null,
                answeredOn: today,
              })),
            );
            setChosen(pick);
            onChanged();
            return saved;
          }}
        />
      )}
      {report && (
        <>
          <h3 className="report-subtitle">
            {tr('نقاط تحتاج متابعة أولًا', 'Points to look at first')}
          </h3>
          {report.problems.length > 0 ? (
            <ul className="problem-list">
              {report.problems.map((problem) => (
                <li key={problemText(problem)}>
                  {problemText(problem)}
                  {problem.kind === 'PAIN_ROSE' && (
                    <>
                      {'. '}
                      {tr(
                        'حد النقطتين (افتراضنا أنه يصلح للزيادة أيضًا):',
                        'The 2-point threshold (we assume it also holds for worsening):',
                      )}{' '}
                      <LiteratureNote source={PAIN_RISE_SOURCE} />
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>{noProblemText()}</p>
          )}
          {!report.painComparable && <p className="field-help">{painCompareText()}</p>}
          <div className="table-scroll">
            <table className="report-table">
              <thead>
                <tr>
                  <th scope="col">{tr('التمرين', 'Exercise')}</th>
                  <th scope="col">{plannedLabel(report.finished)}</th>
                  <th scope="col">{tr('الكاميرا سجلت', 'Camera saw')}</th>
                  <th scope="col">{tr('المريض يقول', 'Patient says')}</th>
                  <th scope="col">{tr('متوسط المدى', 'Mean range')}</th>
                </tr>
              </thead>
              <tbody>
                {report.exercises.map((e) => (
                  <tr key={e.packId}>
                    <th scope="row">{packName(e.packId)}</th>
                    <td>{e.plannedSets}</td>
                    <td>{cameraText(e)}</td>
                    <td>{reportedText(e)}</td>
                    <td>{rangeText(e)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {report.checkups.length > 0 && (
            <>
              <h3 className="report-subtitle">{tr('الفحص الدوري', 'Check-ups')}</h3>
              <ul>
                {report.checkups.map((item) => (
                  <li key={item.id}>{checkupLine(item)}</li>
                ))}
              </ul>
            </>
          )}
          <p className="field-help report-note">
            {tr(
              'يوم حفظ الخطة لا يُحسب. قياس بالكاميرا من نموذج بحثي لم يراجعه أخصائي، وليس تشخيصًا.',
              'The day a plan is saved is not counted. Camera measurement from a research prototype no physio has reviewed, not a diagnosis.',
            )}
          </p>
          <div className="report-buttons no-print">
            <a
              className="demo-run-button whatsapp-button"
              href={whatsappUrl(text)}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => {
                // the number can be typed in the other report after this one was drawn
                event.currentTarget.href = whatsappUrl(text, readPhone());
              }}
            >
              {tr(
                'أرسل تقرير الأسبوع على واتساب',
                'Send the weekly report on WhatsApp',
              )}
            </a>
            <button
              className="secondary-button"
              type="button"
              onClick={() => printReport('weekly')}
            >
              {tr('اطبع تقرير الأسبوع / PDF', 'Print the weekly report / PDF')}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
