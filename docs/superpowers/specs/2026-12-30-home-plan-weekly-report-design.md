# Home plan and weekly report, on the patient's phone

Date 2026-12-30. Status: **approved 2026-12-30.** The project owner chose the patient's-phone approach. The exact rules settled while
building are at the end.

## Why
Today the physio's correct rep, tolerance and rep count exist only while the page is open. Close the app and the patient
cannot continue at home the next day. The physio also gets one exercise at a time, with no plan to compare it with.

## Goals
1. A plan and its reference rep survive closing the app, and work offline.
2. The patient sees what to do today, and records pain before and after.
3. The physio gets one page a week for all exercises, problems first.
4. What the camera counted and what the patient says they did are shown side by side, never mixed.

## Non-goals
No accounts, server, automatic sending, reminders, multi-patient view, new exercises or AI-written text. The app never
changes the plan.

## Anti-goals (a failure even if it works)
- Saying "missed" when the app only knows it did not see the exercise.
- Telling the physio "plan saved" when the phone did not save it.
- Comparing home reps with a reference recorded by a different version of the measuring code.

## What people see

**In the clinic (physio).** The current step 1, plus sets, weekdays and a "Save plan" button. One plan per exercise.
The physio may also set a pain score at which the patient should stop and call. It is empty by default: we suggest no number.

**At home (patient).**
```
جلسة اليوم · الثلاثاء
الألم الآن: ٠ … ١٠
○ سكوات             ٠ من ٢ مجموعات   [ابدأ]
● رفع الرجل للجنب    ٢ من ٢ مجموعات
الألم بعد التمرين: ٠ … ١٠
```
Each set is one camera run and is saved when it ends. On a rest day the card says so and still allows a session.
The existing pain check is linked beside the pain score.

**Once a week.** The app first asks "how many sets did you do this week, with or without the camera?" for each exercise,
**before** showing any count, so the count cannot influence the answer. Skipping is allowed. Then it builds the page:
```
تقرير الأسبوع · ٢٣–٢٩ ديسمبر
! متوسط الألم بعد التمرين: ٣ ← ٥
! الكاميرا لم تسجل تمرينًا في يومين من ٥
سكوات    الخطة ١٠ مجموعات · الكاميرا ٦ · المريض يقول ٩
         المدى ٧٨° ← ٨٤° · ٤ تكرارات لم نستطع تقييمها
الفحص الدوري: ٥ مرات قيام وجلوس ١٤٫٢ ث (غير متحقق منه)
```
(All figures invented.) It is sent with the WhatsApp and print/PDF buttons that already exist.

## Rules for "problems first"
Facts only, no advice. Shown in this order when true:

| Line | Rule |
| --- | --- |
| Pain reached the physio's limit | any score at or above the number the physio set; hidden if none was set |
| Pain rose | mean after-exercise pain is 2 or more points above the week before |
| Movement shrank | mean range fell by more than the physio's tolerance since the week before |
| Not seen by the camera | planned days so far with no camera set |
| Could not judge | reps the camera refused to judge, with the count |

The 2 points come from Farrar 2001 (2,724 people; about 2 points was a meaningful *improvement* in chronic pain). Using it
for worsening is our assumption, so it carries the usual "not reviewed by a physio" label. With fewer than two sessions in
either week, the pain and movement lines say "not enough sessions to compare".

## Data (this phone only)
- `qawam.plans.v1`: patient, pack id and version, engine version, side, sets, reps, weekdays, tolerance, pain limit,
  goniometer reading, status, dates, and the reference (curve, resting angle, range, duration, posture angles). Field names
  follow `Prescription` and `Reference` in `api/src/domain/model.ts`; weekdays, pain limit, duration and posture are new
  there and join the API in semester 2.
- `qawam.days.v1`: patient, date, pain before, pain after. Weekly answers: patient, week, exercise, sets reported.
- `StoredSession` gains an optional `planId`. Older sessions stay readable and are left out of plan counts.
- No video, image or body points. Changing a plan ends the old one and keeps it, so old weeks are read against the plan
  that was active then.

## When things go wrong
- **Storage blocked or full:** saving a plan reads it back; if it is not there, a clear error says it was not saved. The
  current store hides this failure.
- **iPhone deletes unused site data:** Safari clears it after 7 days of use without a visit; apps added to the home screen are not
  expected to be affected (WebKit). Saving a plan asks the browser to keep the data and shows how to add the app.
- **App update changes the measuring code or exercise pack:** the plan stays visible, but the coach asks for a new reference
  rep instead of comparing.
- **Patient renamed:** once a plan exists, the name is changed through a button, so a typing slip cannot hide the plan.
- **Delete this patient's data:** must also remove plans, pain, weekly answers and check-ups. Today it removes only exercise sessions.

## Approaches considered
1. **Patient's phone (chosen):** quickest, offline, private. The physio sees one patient at a time, and a lost phone loses the history.
2. **Phone plus a report file:** adds a multi-patient view, but also a health file to protect. Can be added on this data later.
3. **Clinic server now:** the full product, planned for semester 2.

## Where it goes in the code
- New: `web/src/exercise/planStore.ts` (storage), `weeklyRules.ts` (pure rules), `TodaySession.tsx`, `WeeklyReport.tsx`.
- Changed: `ExerciseCoach.tsx` (start from a saved plan), `sessionStore.ts` (`planId`), `ProgressReport.tsx` (full delete), `App.tsx`.
- Reused unchanged: the coach, its gates, WhatsApp and print.

## How we know it works
- Tests: a plan survives a reload; a failed save is reported; version mismatch blocks comparison; each problem line on and
  off its limit; week boundaries; "not seen" never becomes "missed"; delete leaves nothing.
- By hand: save a plan on a real Android phone and a real iPhone, close the app, go offline, and continue the next day.

## Later research use (needs the supervisor's ethics approval)
The camera and patient counts allow a small study: how far do they differ? The camera cannot be the only truth, so some
sessions must also be watched and counted by a person.

## Settled while building
- **iPhone order:** an app on the home screen has its own storage, separate from Safari ([WebKit bug 181849](https://bugs.webkit.org/show_bug.cgi?id=181849)).
  So the app asks for the home-screen step *before* the reference is recorded, not after saving.
- **Week:** Saturday to Friday. The physio can open this week or last week.
- **Planned days:** the clinic day itself is never counted, on either side of a plan change. Today counts as planned but is
  never listed as "not seen", because it is not over.
- **"Two sessions"** means two different days, so two sets on one day are not enough to compare.
- **Movement** is compared only between sets with the same side, exercise pack version and engine version as the plan.
- **Exercises the app only counts** (cues switched off) are labelled "counted only" and kept out of the "could not judge" line.
- **An answer given before the week ended** is asked again on a later day, so a Tuesday answer is never set against a Friday count.
- **Pain limit:** when a score reaches it, the app says stop and call, and closes that day's sets. With a limit set, the pain
  score comes before the first set.
- **Only sets started from "today's session" count for the plan.** Trying the exercise in the clinic does not.
- The physio can end a plan without replacing it. Deleting asks for confirmation, because it now removes everything.
