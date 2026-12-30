/** Clinic side: the physio turns the approved reference rep into the patient's home plan. */
import { useState } from 'react';
import { tr } from '../i18n';
import ConfirmButton from './ConfirmButton';
import { endPlan, savePlan, type HomePlan } from './planStore';
import { newSessionId } from './sessionStore';

/** Saturday first, as in Egypt; numbers are Date.getDay(). */
const WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5];

export function weekdayName(day: number): string {
  // 20 December 2026 is a Sunday
  return new Intl.DateTimeFormat(tr('ar-EG', 'en-GB'), { weekday: 'long' }).format(
    new Date(2026, 11, 20 + day),
  );
}

export function planLine(plan: HomePlan): string {
  const days = WEEK_ORDER.filter((d) => plan.weekdays.includes(d))
    .map(weekdayName)
    .join(tr('، ', ', '));
  return tr(
    `المجموعات: ${plan.sets} · التكرارات: ${plan.reps} · الأيام: ${days}`,
    `Sets: ${plan.sets} · Reps: ${plan.reps} · Days: ${days}`,
  );
}

function isInstalled(): boolean {
  return (
    globalThis.matchMedia?.('(display-mode: standalone)').matches === true ||
    (navigator as { standalone?: boolean }).standalone === true
  );
}

/**
 * Shown before recording, not after saving: on an iPhone the home-screen app has its own storage, so a plan saved in
 * Safari would not be there (WebKit bug 181849).
 */
export function InstallFirst() {
  if (isInstalled()) {
    return null;
  }
  return (
    <div className="cannot-assess-result" role="note">
      <strong>
        {tr(
          'على موبايل المريض: أضف التطبيق إلى الشاشة الرئيسية أولًا',
          'On the patient’s phone: add the app to the home screen first',
        )}
      </strong>
      <p>
        {tr(
          'ثم افتحه من هناك وسجّل المرجع. على الآيفون، الخطة المحفوظة داخل Safari لا تظهر في التطبيق المضاف، وقد يمسحها Safari إذا لم تُفتح الصفحة لفترة.',
          'Then open it from there and record the reference. On an iPhone, a plan saved inside Safari does not appear in the added app, and Safari may erase it if the page is not opened for a while.',
        )}
      </p>
      <p>
        {tr(
          'آيفون: زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية». أندرويد: قائمة المتصفح، ثم «تثبيت التطبيق».',
          'iPhone: Share, then “Add to Home Screen”. Android: browser menu, then “Install app”.',
        )}
      </p>
    </div>
  );
}

export function CurrentPlan({
  plan,
  onChanged,
}: {
  plan: HomePlan;
  onChanged: () => void;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="clip-status">
      <p>
        <strong>
          {tr('الخطة المحفوظة لهذا التمرين', 'Saved plan for this exercise')}
        </strong>
      </p>
      <p>{planLine(plan)}</p>
      <ConfirmButton
        label={tr('أنهِ هذه الخطة', 'End this plan')}
        question={tr(
          'سيختفي التمرين من جلسة اليوم، ويلزم تسجيل مرجع جديد لإعادته. الجلسات السابقة تبقى في التقرير.',
          'The exercise leaves today’s session, and bringing it back needs a new reference. Earlier sessions stay in the report.',
        )}
        onConfirm={() => {
          setFailed(!endPlan(plan.id));
          onChanged();
        }}
      />
      {failed && (
        <p className="pose-error" role="alert">
          {tr(
            'لم يحفظ الموبايل التغيير. الخطة ما زالت سارية.',
            'The phone did not save the change. The plan is still active.',
          )}
        </p>
      )}
    </div>
  );
}

export type PlanBase = Omit<
  HomePlan,
  'id' | 'patient' | 'sets' | 'weekdays' | 'painLimit' | 'status' | 'createdAt'
>;

export default function SavePlan({
  patient,
  base,
  onSaved,
}: {
  patient: string;
  base: PlanBase;
  onSaved: () => void;
}) {
  const [setsText, setSetsText] = useState('');
  const [weekdays, setWeekdays] = useState<number[]>([]);
  const [limitText, setLimitText] = useState('');
  const [error, setError] = useState<string | null>(null);

  function save() {
    const sets = Number(setsText);
    if (!setsText.trim() || !Number.isInteger(sets) || sets < 1 || sets > 50) {
      setError(
        tr('أدخل عدد مجموعات بين 1 و50.', 'Enter a number of sets between 1 and 50.'),
      );
      return;
    }
    if (weekdays.length === 0) {
      setError(tr('اختر يومًا واحدًا على الأقل.', 'Choose at least one day.'));
      return;
    }
    const painLimit = limitText.trim() ? Number(limitText) : null;
    if (
      painLimit !== null &&
      (!Number.isInteger(painLimit) || painLimit < 1 || painLimit > 10)
    ) {
      setError(
        tr(
          'أدخل حد ألم بين 1 و10 أو اتركه فارغًا.',
          'Enter a pain limit between 1 and 10, or leave it empty.',
        ),
      );
      return;
    }
    const saved = savePlan({
      ...base,
      id: newSessionId(),
      patient,
      sets,
      weekdays,
      painLimit,
      status: 'active',
      createdAt: new Date().toISOString(),
    });
    if (!saved) {
      setError(
        tr(
          'لم تُحفظ الخطة على هذا الموبايل. ربما الذاكرة ممتلئة أو التصفح خاص. لن يجدها المريض في البيت.',
          'The plan was not saved on this phone. Storage may be full, or this may be a private window. The patient will not find it at home.',
        ),
      );
      return;
    }
    setError(null);
    // best effort: asks the browser not to clear this data by itself
    void navigator.storage?.persist?.().catch(() => false);
    onSaved();
  }

  return (
    <div className="save-plan">
      <h4>{tr('خطة البيت (يحددها الأخصائي)', 'Home plan (set by the physio)')}</h4>
      <label className="pain-demo-label" htmlFor="plan-sets">
        {tr('عدد المجموعات في اليوم', 'Sets a day')}
      </label>
      <input
        id="plan-sets"
        type="number"
        min="1"
        max="50"
        inputMode="numeric"
        value={setsText}
        onChange={(event) => setSetsText(event.currentTarget.value)}
      />
      <fieldset className="choice-field">
        <legend>{tr('أيام التمرين', 'Exercise days')}</legend>
        <div className="choice-row">
          {WEEK_ORDER.map((day) => (
            <label key={day} className="choice">
              <input
                type="checkbox"
                checked={weekdays.includes(day)}
                onChange={(event) => {
                  const on = event.currentTarget.checked;
                  setWeekdays((days) =>
                    on ? [...days, day] : days.filter((d) => d !== day),
                  );
                }}
              />
              <span>{weekdayName(day)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="pain-demo-label" htmlFor="plan-pain-limit">
        {tr(
          'درجة الألم التي يتوقف عندها المريض ويتصل بك (اختياري، من 1 إلى 10)',
          'Pain score at which the patient stops and calls you (optional, 1 to 10)',
        )}
      </label>
      <input
        id="plan-pain-limit"
        type="number"
        min="1"
        max="10"
        inputMode="numeric"
        value={limitText}
        onChange={(event) => setLimitText(event.currentTarget.value)}
      />
      <p className="field-help">
        {tr('التطبيق لا يقترح رقمًا.', 'The app does not suggest a number.')}
      </p>
      {error && (
        <p className="pose-error" role="alert">
          {error}
        </p>
      )}
      <button className="demo-run-button" type="button" onClick={save}>
        {tr('احفظ الخطة', 'Save plan')}
      </button>
    </div>
  );
}
