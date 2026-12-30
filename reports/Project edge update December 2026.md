# Project edge update, December 2026

Updates `Similar projects gap scan.md`. A short search, not a systematic review. Each source says how much of it was read.

## Two claims we can no longer make
1. **"The personal reference rep is our idea."** A Czech team (Masaryk University and VisionCraft) published a phone app in
   June 2026 that learns from therapist-guided sessions and compares home reps with a personalised template
   ([ICMR 2026](https://doi.org/10.1145/3805622.3810429); abstract only, the full page refused automated reading).
2. **"There is no public Arabic camera physio project."** [Riayah](https://github.com/Norahaldakhil/Riayah-AI-Physiotherapy)
   appeared in September 2026 (README read). It takes an uploaded video, uses YOLOv8-Pose and gives Arabic feedback on
   9 exercises. The README describes no live coaching, personal reference, "cannot judge" answer or by-person testing.

## What still sets the project apart
| Strength | Our evidence | Why it matters outside |
| --- | --- | --- |
| Stays silent when it cannot judge | On Fit3D the knee rules were silent on all 608 diagonal-view units, with no false cues | A 2026 study of pose models found standard confidence scores stayed wrong while sure of themselves ([arXiv 2603.15574](https://arxiv.org/abs/2603.15574); abstract) |
| Tells the physio what it could not judge | Reps not judged are stored and counted | In a 2026 pilot of a similar product (34 patients), tracking failures were not reported to the physio's dashboard ([Bioengineering 13:1519](https://www.mdpi.com/2306-5354/13/12/1519); read partly through a summary) |
| Works offline, keeps video on the phone | Built | Offline use was among that pilot's lowest-rated items (4.32 of 7). Internet was a barrier for 58.2% of 299 Egyptian physiotherapists ([survey](https://pmc.ncbi.nlm.nih.gov/articles/PMC11804851/)) |
| Publishes its failures | Rules written before scoring; failed features stay off | An October 2026 audit shows how much results on REHAB24-6 depend on how they are scored ([arXiv 2610.01188](https://arxiv.org/abs/2610.01188); abstract) |

No single row is unique. The combination, with numbers behind it, is the claim: **a home physio coach that knows when not to
speak, and tells the physio so.**

## Why the weekly report strengthens it
- Patients over-report: diaries showed a median of 220 exercises where a hidden sensor counted 176, in 54 people with knee pain
  ([Nicolson 2018](https://doi.org/10.2519/jospt.2018.8275); abstract).
- Clinicians using such a platform reported extra workload and data of doubtful use, in interviews with 9 people
  ([Katz 2025](https://doi.org/10.2196/65216); abstract).

## The biggest weakness
Still no result on real patients in our own app. The Czech and Italian teams have clinical or industry partners. More features will not
close that gap; people will. In order:
1. Stopwatch study: 3 healthy people, 6 trials per test (kit in `docs/checkup-stopwatch-study/`).
2. One physiotherapist reviews the exercise limits and warning phrases (`docs/clinician-review.docx`).
3. After the home plan works: a small home trial with healthy volunteers, comparing camera, patient and observed counts.

All three start with the supervisor's answer on ethics approval.

## Corrected
`docs/presentation-guide.md` (slide 12) no longer says that nobody reports when a coach should stay silent, or that few use the
patient's own reference. It now cites the Czech team and claims the combination.
