# Home plan and weekly report: implementation plan

> **For agentic workers:** use superpowers:executing-plans, task by task.

**Goal:** a plan saved in the clinic guides the patient at home and produces one honest weekly page for the physio.
**Architecture:** storage (`planStore.ts`) and rules (`weeklyRules.ts`) are plain functions with tests; three small screens use them. The live coach and its gates are not changed.
**Tech stack:** React, TypeScript, localStorage, Vitest. No new dependency.
**Spec:** `docs/superpowers/specs/2026-12-30-home-plan-weekly-report-design.md`

## Global constraints
- Text through `tr(ar, en)`; "not seen", never "missed"; no advice; no suggested pain limit.
- No video, image or body points stored. Nothing sent automatically.
- Commit only when the project owner asks.

## Review focus
1. Phone left open overnight: "today" must move to the new day.
2. Name typed letter by letter through another patient's name: the box must not lock mid-word.
3. Storage full or blocked: plan, set and pain saves all report failure.
4. Plan changed mid-week: old sets and old planned days still count once.
5. Page printed: the weekly page and the single-exercise page must not overlap.

## Task 1: storage and full deletion
Files: `web/src/exercise/planStore.ts` (+ test), `sessionStore.ts`, `CheckupPanel.tsx`.
- [x] Tests: save and reload; replacing ends the old plan; blocked storage returns `false`; old engine or pack is not usable; pain and weekly answers round-trip; `deletePatientData` leaves nothing for that patient and keeps others.
- [x] `savePlan(plan): boolean`, `endPlan(id): boolean`, `plansFor(patient)`, `activePlans(patient)`, `planUsable(plan)`, `savePain(patient, date, patch): boolean`, `painFor(patient)`, `saveAnswers(items): boolean`, `answersFor(patient, week)`, `deletePatientData(patient): boolean`.
- [x] `saveSession` returns `boolean`; `StoredSession.planId?`; one shared `readPatient`.

## Task 2: weekly rules
Files: `web/src/exercise/weeklyRules.ts` (+ test).
- [x] Tests: Saturday week start; each problem line on and off its limit; clinic day and today; plan change; two-day minimum; side and version mismatch; count-only exercise; text never says "missed".
- [x] `weekStart(day)`, `addDays(day, n)`, `buildWeeklyReport(input): WeeklyReportData`, `problemText(p)`, `weeklyText(patient, report)`.

## Task 3: screens
Files: `SavePlan.tsx`, `TodaySession.tsx`, `WeeklyReport.tsx` (+ one screen test file), `ExerciseCoach.tsx`, `ProgressReport.tsx`, `App.tsx`, `App.css`.
- [x] Tests: plan appears after remount; failed save shows an error; pain at the limit stops the day; the week asks before it shows counts; name is locked once a plan exists; delete needs confirmation.

## Task 4: checks
- [x] typecheck, lint, format, all JS tests, production build, phone-size run in the browser in Arabic and English, print layout, self-review.
- [ ] By hand, by the team: real Android phone and iPhone, offline, the next day.
