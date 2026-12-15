# Study A: the check-up tests on a real phone against two stopwatches

One question: **does the app on a phone time the tests as well as two people with stopwatches?** The public datasets
(Stanford, KINECAL) test the timing logic on body points recorded by other systems. Only this study tests the whole app:
the phone camera, MediaPipe, the spoken "go" and the timing together.

Design: `docs/superpowers/specs/2026-11-26-checkup-test-mode-design.md` ("Later", study A). The rule below was written on
2026-11-28, before any trial. Do not change it after the first trial.

**Safety:** healthy team members only, nobody with pain, dizziness or a recent injury. Use a sturdy chair without wheels,
with its back against a wall. Stop at once if anything hurts. Nothing is recorded: the app keeps no video. Ask your
supervisor whether this needs the MSA ethics approval before you start (we are not sure it does for team members timing
each other).

| File | Use |
| --- | --- |
| `stopwatch-log.csv` | Copy it to `data/derived/checkup/stopwatch-log.csv` (git-ignored) and fill in one line per trial. |
| `ml/eval/checkup_eval.py stopwatch` | Scores all trials once, after the last one. |

## Who
Three team members, codes **P1, P2, P3** (never names). For each trial, one person does the test and the other two time it,
each with their own phone stopwatch, **without looking at each other's time or at the app's result** until they have written
theirs down. Rater A and rater B are whoever times; write their times in the matching columns.

## Setup (as the app asks)
Phone on a stand, landscape, side-on to the chair, the whole body in view. Timed Up and Go: a line on the floor 3 m from the
chair, and the phone far enough back to see the whole path.

Use the app version from 2026-12-15 or later (results show `checkup-2026-12-15` in the FHIR export): from then on the
app says only «ابدأ» at the start, so nobody waits for a sentence before moving.

## Trials
Each person does **each test 6 times**, in this pace order: normal, slow, fast, normal, slow, fast. The different paces
spread the times out (all our times would otherwise be close together, which makes agreement look worse than it is). Rest at
least a minute between trials. That is 18 trials per test, 54 in total.

## When to start and stop the stopwatch
- **Start:** when the app says "go" (ابدأ) for all three tests.
- **Five-times sit-to-stand:** stop when the person's bottom touches the chair after the 5th stand-up.
- **Timed Up and Go:** stop when the person's bottom touches the chair after walking back.
- **30-second sit-to-stand:** no stopwatch time; each rater counts the full stand-ups finished by 30 s (a stand-up counts if
  the person was fully up before 30 s).

## Filling in the log
One line per trial, straight after it. `app` is the app's result (seconds with one decimal, or the count). If the app gave
no result, leave `app` empty and write its message in `notes`: that trial still counts, as a missing result.
`pace` is `normal`, `slow` or `fast`; `test` is `sts5`, `tug` or `sts30`.

## Pass rule (fixed 2026-11-28)
Reference = the mean of the two stopwatch times (30-second test: the raters' count, on trials where both counted the same).
A test is judged only with at least **15 trials timed by both raters, from all 3 people**.

| Test | Pass, all of these |
| --- | --- |
| Five-times sit-to-stand | ICC(2,1) >= 0.90, mean absolute error <= 0.5 s, a result on >= 80% of trials |
| Timed Up and Go | ICC(2,1) >= 0.85, mean absolute error <= 1.0 s, a result on >= 80% of trials |
| 30-second sit-to-stand | count exactly right on >= 90% of the trials where the raters agree, a result on >= 80% of trials |

Also reported: the 95% interval of the ICC, the bias and Bland-Altman limits, agreement between the two raters, and how many
30-second trials the raters disagreed on.

## What happens
- A test can be marked validated in the app (`VALIDATED` in `web/src/checkup/CheckupPanel.tsx`) only if it passes here
  **and** its other check passes: Stanford and KINECAL for five-times sit-to-stand, KINECAL for Timed Up and Go, and study B
  (older adults, a physiotherapist timing) for the 30-second test. Passing here alone shows it works on young, healthy
  people, not on patients.
- **Fail:** the test stays "not validated", the numbers are reported in `docs/experiments.md`, and there is no second
  attempt on the same trials.

## Running the score
After **all** trials, once:

```
py -3.14 ml\eval\checkup_eval.py stopwatch
```

Write the output into `docs/experiments.md` whatever it says.
