# Experiments log

Append-only. Newest entry at the top. Record what was run, on what data, and the outcome. No clinical claims.

---

## 2026-12-15 — Arm-shortening gate on MoVi: fails its rule, and adds nothing over the facing-the-camera rule

- **Run:** `notebooks/movi_full_kaggle.ipynb`, private Kaggle version 1, scored once with the rule in the entry below. 171 videos, no technical failures. 83 people scored, 620 units. Left out: person 1 (trial), 7 and 14 (no video), 44 (a joint missing in 6% of frames), 4, 12 and 60 (fewer than 2 repetitions). Trunk joints sit 8 px (front) and 16 px (side) from the true ones (median), no video over 50 px.

| Check (620 units, 322 wrong) | Speaks on | Wrong when it speaks | Exact 95% upper | By-person upper | Rule |
| --- | --- | --- | --- | --- | --- |
| Always speak | 100% | 322 / 620 (52%) | 0.553 | 0.540 | fail |
| **Arm shortening** (the one under test) | 52% | 23 / 321 (7.2%) | 0.09999 | **0.116** | **fail** |
| Facing the camera, cut-off already in the app (REHAB24-6) | 48% | 9 / 298 (3.0%) | 0.052 | 0.071 | meets it |
| Facing the camera, cut-off chosen on the other people | 52% | 22 / 320 (6.9%) | 0.097 | 0.119 | fail |

- **By camera:** front view wrong on 9 / 307 (2.9%, 95% upper 0.051); side view wrong on 313 / 313. Arm shortening let 14 side-view units through, all wrong.
- **AUROC:** arm shortening 0.981, facing the camera 0.988. Both tell front from side almost perfectly.
- **Why it fails anyway:** the cut-off is chosen to speak as often as the 10% limit allows, so it loosens until some side views get in. The same procedure fails the facing-the-camera signal too. This explains the result; it is not a reason to choose another cut-off on these units.
- **Decision:** arm shortening is not added to the app and shoulder cues stay off. The existing view rule did better on the same units.
- **What else it shows:** the app's view rule, not refitted, held on 83 new people when the choice is straight front or straight side. It is a comparison row, not the pre-registered test, and it does not bring cues back: at Fit3D's in-between angles the same rule let through 34% wrong cues, and MoVi has no such angles.
- **Limits:** healthy people, fast jumping jacks, two camera positions, 10 deg tolerance after a one-rep calibration.
- **For the parked Fit3D plan:** it uses the same cut-off procedure, so it can fail the same way. Any change to it has to be written down before that data is opened.

## 2026-12-15 — MoVi trial on one person, and the rule for scoring everyone else

- **Trial:** `notebooks/movi_trial_kaggle.ipynb`, private Kaggle notebook, person 1, round F, jumping jacks (105 video frames, 3 repetitions). MoVi (doi 10.5683/SP2/JRHDRN) is non-commercial and may not be shared; files went to Kaggle's temporary disk only. One person: this checks the files and the method, it is not an accuracy result.
- **Alignment:** joint centres from motion capture, projected into the video, sit 8-13 px (median per joint) from MediaPipe's in the front camera (PG1). In the side camera (PG2) the arm nearer the camera is 7-14 px away and the hidden one 20-50 px. Left and right agree. MediaPipe runs 1 frame (33 ms) late in both cameras, most likely its own smoothing; the app has the same delay, so it is not corrected.
- **Arm angle, before calibration:** true range about 10 to 120 deg. Median error front 6.1 (left) and 7.4 deg (right); side 51.3 and 42.4 deg. So the side camera gives plenty of wrong angles for a gate to refuse.
- **Mistake found and fixed:** the first run read `jointsTranslation_v3d`, which is relative to the parent joint (joints landed 200-400 px off, true angle only 2-38 deg). `virtualMarkerLocation` holds room coordinates. The first run is discarded.

**Rule for the full run, written before any other person's data was opened:**

- **Data:** everyone with round-F motion capture and at least one of PG1/PG2, except person 1. Jumping jacks only. People with fewer than 2 repetitions, or missing joints, are left out and counted.
- **Units and signal:** as fixed for Fit3D below: rep x camera x side, first rep is calibration and not scored; wrong = mean error > 10 deg after calibration, or person not detected; signal = arm shortening as defined on 2026-11-03. Cut-off chosen leave-one-person-out on the other people.
- **Pass (all three):** on held-out spoken units the exact 95% upper bound of the false-cue rate is <= 0.10; the 95% upper bound resampling whole people is also <= 0.10 (reps of one person are not independent); at least 20% of units are spoken.
- **Details settled before the run:** "missing joints" = any of the six joints used (hips, shoulders, elbows) absent in more than 5% of the jumping-jack frames. Cut-off = the one that speaks most while its exact 95% upper bound on the other people is <= 0.10, as on 2026-11-03. The by-person bound is the upper end of the 95% interval from resampling people. Undetected units are never spoken and stay in the 20% denominator. If more than 10 people fail for technical reasons (download, unreadable file), nothing is scored until that is fixed. Code: `ml/eval/movi_gate_eval.py`; on the old Fit3D units it gives back the 2026-11-03 numbers (212 units, 63 wrong, AUROC 0.748, 4 / 42 and 9 / 85).
- **Always reported:** each camera on its own, and the simple facing-the-camera rule (frontalness) on the same units. If that rule does as well, arm shortening has added nothing here.
- **What a pass means:** arm shortening separates front from side views on many new people. It does **not** switch shoulder cues back on: the failures that switched them off were at Fit3D's in-between angles, which MoVi's two cameras do not cover, and jumping jacks are faster than physiotherapy raises. Cues return only if the Fit3D plan below (or another in-between-angle test) passes too.
- **Fail:** cues stay off, result reported, no second attempt on these units.

## 2026-12-15 — Plan, fixed before extraction: certify the arm-shortening gate on Fit3D's other arm exercises

- **Why:** the 2026-11-03 arm-shortening result (AUROC 0.75) was found on the 212 side-lateral-raise units, the same units used to pick the signal, and was too small to certify (95% upper bound 0.18). This is the independent test it needs.
- **Status, 2026-12-15:** parked, not run. The archive download kept failing, so none of this data has been seen and the rules below still stand. MoVi (jumping jacks, motion capture, front and side cameras) is the proposed replacement; it needs its own rules written here before any of it is scored.
- **Data (not yet looked at):** Fit3D training set, 8 people (s03-s11), 4 cameras, exercises whose main motion is arm elevation: `dumbbell_scaptions`, `w_raise`, `overhead_trap_raises`, `dumbbell_overhead_shoulder_press`, `neutral_overhead_shoulder_press`, scored with the shoulder-abduction pack's angle (trunk to upper arm). Side lateral raises are **not** used here. Curls, rows and band pull-aparts are left out: the shoulder barely moves or moves out of this angle's plane.
- **Fixed now:** units = rep x camera x side as in `fit3d_gate_eval.py`; wrong = mean error > 10 deg after one-rep calibration; signal = arm shortening exactly as defined on 2026-11-03; cut-off chosen leave-one-person-out as before.
- **Pass:** false-cue rate on the spoken units with an exact 95% upper bound <= 0.10, and at least 20% of units spoken. **Pass** → shoulder-abduction cues may come back, gated by arm shortening, still labelled not reviewed by a physiotherapist. **Fail** → cues stay off, result reported, no second attempt on these units.

## 2026-11-26 — An open LLM as labeller for the pain check: fails its gate, stopped before training

- **Rules, written before any LLM output:** `docs/superpowers/specs/2026-11-26-llm-pain-labels-design.md`. **Commands:** `notebooks/pain_llm_labels_kaggle.ipynb` run 1 on Kaggle (GPU T4 x2), then `py -3.14 ml\pain\llm_gate.py <llm scores>` (run once).
- **Labeller:** Qwen2.5-7B-Instruct (Apache 2.0), half precision over two T4s, a fixed English prompt with the codebook's nine signs and the title in Arabic; P(yes) from the yes/no answer tokens. Scored blind sets 1-3 and the 8,884 training titles; no text left Kaggle.
- **Threshold, chosen on blind set 1:** 0.00002 (the LLM puts 81% of titles below 0.01 and 10% above 0.99, so only a tiny threshold catches enough).
- **Gate on blind set 2 (300 titles, 105 signs, the assistant's labels):** kappa **0.518**, category labels 0.469. **Fails** (needs >= 0.60). LLM: caught 64 / 105, false alarms 22 / 195 (macro-F1 0.758); category labels: 78 / 105 and 49 / 195 (0.733); today's phone check on the same titles: 92 / 105 and 43 / 195 (0.806). Ranking quality AUC 0.79 (blind set 2), 0.81 (blind set 1). At a plain 0.5 cut it catches only 28 / 105.
- **Decision by the rule:** stopped; run 2 (teacher on LLM labels) and the test on blind set 3 are not run, and no second model or prompt is tried. Blind set 3 stays unused (its LLM scores exist but were not looked at).
- **What it means:** a general 7B model reading titles cold agrees with the codebook only a little better than the category does, and it is very conservative: most titles that state dizziness or chest pain in a question form get a near-certain "no". The app's own small model, trained on real titles, agrees better with the codebook than this LLM. Better labels need a stronger or Arabic-medical labeller, or clinicians.
- **Caveats:** one model, one prompt written in English, labels by one non-clinician (the LLM may disagree with the assistant where a clinician would side with the LLM; the doctor's 60 labels will show this).

## 2026-11-26 — Arabic language models teach the phone pain model: no gain, today's model stays

- **Rules, written before any score:** `docs/superpowers/specs/2026-11-26-arabic-pain-model-design.md` (only the CAMeLBERT-DA student can ship). **Commands:** `notebooks/pain_teacher_kaggle.ipynb` on Kaggle (GPU T4, 4 minutes for both teachers), then `py -3.14 ml\pain\distill_student.py data\derived\shifaa\teacher_scores.csv` (run once).
- **Data:** a second blind set of 300 odd-numbered Shifaa titles, none from the first 250 (180 bone/muscle/sports, 120 from symptom categories), labelled by the AI assistant with the same codebook before any training: 105 state a warning sign (SHA-256 of the labels in the spec). Teachers: MARBERTv2 and CAMeLBERT-DA, fine-tuned 3 epochs on the same 9,730 texts as today's model. Students: the same 63 KB character n-gram model, trained on the teachers' scores for 48,118 titles (held-out and both blind sets removed) and 846 training notes. Thresholds matched to today's model's 14.95% flag rate on 455 held-out ordinary titles.
- **Today's check:** caught 92 / 105, false alarms 43 / 195 (macro-F1 0.806); bone/muscle/sports 21 / 31 caught, 13 / 149 false alarms.
- **CAMeLBERT student (the one that could ship):** caught 90 / 105, false alarms 40 / 195 (macro-F1 0.808); bone/muscle/sports 22 / 31 and 10 / 149. Recall gain -0.019, 95% interval [-0.059, 0.017]. **Fails rule 1** (interval not above 0); passes rule 2 (9 misses vs 10). Synthetic test 39 / 40 caught, 8 / 19 false alarms (today 37 / 40, 3 / 19).
- **MARBERT student (report only):** 88 / 105, 36 / 195 (macro-F1 0.813); gain interval [-0.080, -0.009], 11 vs 10 misses: fails both.
- **Teachers as the ceiling** (with the word list and temperature rule): CAMeLBERT 95 / 105, 46 / 195 (macro-F1 0.807); MARBERT 94 / 105, 42 / 195 (0.816). **Even the 650 MB models catch at most 3 more of 105 at the same false-alarm rate.**
- **Decision by the rule:** not shipped; the app keeps today's model and its note is unchanged.
- **What it means:** the limit is the training labels, not the model. Every model learns "which diagnosis category is this title from", and a category says little about whether the title states a symptom now. More capacity cannot fix that; symptom-level labels (a clinician labelling a few thousand titles or notes) could. The student keeps nearly all of the teacher's score at 1/10,000 of the size, so distillation itself works.
- **Caveats:** labels by one non-clinician, agreement with a clinician not yet measured; titles, not Egyptian pain notes after exercise; one run, fixed settings, no tuning. This blind set is now used up.

## 2026-11-25 — Pain check on real Arabic text: the shipped model fails, a model retrained on real titles is much better

- **Rules, written before any score:** `docs/superpowers/specs/2026-11-25-pain-check-real-text.md`. **Commands:** `py -3.14 ml\pain\shifaa_eval.py sample`, label, `py -3.14 ml\pain\shifaa_eval.py score`, `py -3.14 ml\pain\train_shifaa_model.py` (scikit-learn). The app's own TypeScript does the checking (`ml/pain/pain_batch.ts`).
- **Data:** Shifaa (Kaggle, Apache 2.0): 84,422 rows, 55,184 distinct consultation numbers. Question titles (about 8 words). Texts stay in `data/`; only counts are written. 250 titles (150 bone/muscle/sports, 100 from symptom categories, odd numbers) labelled blind by the AI assistant, not by a clinician: 94 state one of the nine symptoms.
- **Shipped check on blind titles:** caught 82 / 94, false alarms 102 / 156 (accuracy 0.544, macro-F1 0.538). On the people the app is for (150 titles): caught 24 / 26, **false alarms 77 / 124 (62%)**. The word list alone: 36 of 94 caught, 1 of 156 false alarms. The whole collection of 4,474 bone, muscle and sports titles: 70% flagged by the check, 5% by the word list. **The "useful" rule (recall >= 0.80, at most 20% false alarms) is not met.** The model learned our own synthetic wording; the 39 / 40 on synthetic notes did not transfer.
- **Retrained** (same features and size, 63 KB; even-numbered consultations + the synthetic notes; threshold fixed on held-out even titles): blind titles caught **86 / 94, false alarms 29 / 156** (accuracy 0.852, F1 0.823, macro-F1 0.848); target titles 20 / 26 and 10 / 124. Synthetic test: 37 / 40 caught (shipped 39 / 40), false alarms 3 / 19 (7 / 19). No blind title appears in the training half.
- **Decision by the rule:** not shipped (the project owner later chose to use it in the demo behind a note, `docs/decisions.md` 2026-11-25). The rule asked for "not worse on the synthetic test" and it misses two more red flags there (and catches 20 / 26 instead of 24 / 26 on target titles). On balance it is far more usable, so this is a choice between missed signs and alarm fatigue that a clinician has to make.
- **Caveats:** titles to a web clinic, mostly formal Arabic and several dialects, not Egyptian pain notes after exercise; labels by one non-clinician; training labels are diagnosis categories, not symptoms; one run, no tuning on the blind half. That half is now used up.

## 2026-11-25 — Confirmation of the three-rep reference: three of four rules pass, so not in the app yet

- **Rules, written before any score:** `docs/superpowers/specs/2026-11-25-three-rep-confirmation.md`. **Commands:** `py -3.14 ml\eval\confirm_reference.py --freeze`, then `py -3.14 ml\eval\confirm_reference.py` (run once). Frozen cut-offs: plain 0.203, per-patient 1.051 (4,477 reps of the three older datasets), `ml/eval/confirm_cuts.json`.
- **Data:** PhysioLens (Kaggle, CC BY 4.0; 5 healthy people, side leg raise, webcam + MediaPipe; 50 correct and 215 wrong reps scored) and KERAAL 1A (5 of 6 patients have three agreed-correct recordings; 51 correct and 25 wrong recordings scored).
- **Rule 1, PhysioLens macro-F1 >= 0.70 and better than plain: pass.** 0.892 [0.80, 0.97] vs 0.647, gain 0.245 [0.10, 0.41]; accuracy 0.925 (majority 0.811); wrong reps caught 195 / 215 vs 130 / 215. With 16:9 instead of 4:3: 0.874 vs 0.667.
- **Rule 2, correct reps called wrong <= 20%: pass,** 0 / 50. They are from the same recording as the references, so this says nothing about another day.
- **Rule 3, starting posture removed, macro-F1 >= 0.70: pass,** 0.786 [0.68, 0.89] (plain 0.56).
- **Warning from control 1:** the starting posture alone separates correct from wrong recordings with AUC 0.992 (the method: 0.998). Either the fault is already visible at the first frame of a rep or the recordings simply differ; the data cannot tell, because nobody has a second correct session. The 0.892 is therefore an upper estimate; 0.786 is the safer number.
- **Rule 4, KERAAL patients, AUC within exercise with the interval above 0.5: fail, narrowly.** 0.744 [0.489, 0.886] (plain 0.553 [0.30, 0.82]). At the frozen cut-off: macro-F1 0.756 [0.58, 0.87], accuracy 0.789 (majority 0.671), F1 0.667, correct called wrong 7 / 51, wrong caught 16 / 25; the plain cut-off calls all 76 wrong (macro-F1 0.248).
- **Decision (as the rule says):** no change to the app. The per-patient cut-off beats the plain one on every test so far, including patients, but 5 patients and 25 wrong recordings are too few to rely on. Nothing is tuned and this data is not tried again.
- **What would settle it:** people recorded correctly on two days. The false-alarm rate on a second correct day is still unmeasured.

## 2026-11-25 — Three reference reps and a per-patient cut-off; trained quality model; sensor fusion

- **Design and fixed settings:** `docs/superpowers/specs/2026-11-25-quality-model-and-fusion-design.md`. **Commands:** `py -3.14 ml\eval\quality_model.py`, `py -3.14 ml\evalusion_model.py`, `py -3.14 ml\eval\keraal_compare.py`. Sealed people 7 and 9 not read.
- **Question A:** Can a trained model on phone-style 2D points, compared with the person's own reps, judge a rep correct or not on people, and datasets, it never saw?
- **Data:** IntelliRehabDS (29 people, 15 patients, Kinect x and y only), REHAB24-6 (7 people, mocap 2D), REHAB26-ViewAngles (5 people, MediaPipe; each rep counted once per camera). K = 1 or 3 reference reps, left out of scoring for every method.
- **Within one dataset, leave one person out (macro-F1, K = 1, model vs personal DTW):** REHAB26 squat 0.90 vs 0.79, arm abduction 0.84 vs 0.71; REHAB24-6 arm 0.89 vs 0.71, leg abduction 0.84 vs 0.70, lunge 0.91 vs 0.81, squat 0.81 vs 0.66 (the lunge and squat intervals include no gain); IntelliRehabDS patients 0.79 vs 0.82 (no gain).
- **Transfer, train REHAB24-6, test REHAB26:** the model is **worse** than DTW: squat 0.74 vs 0.80 (K = 1), arm abduction 0.54 vs 0.72. It learned the dataset as well as the movement.
- **Per-patient cut-off (K = 3: distance divided by how much the person's own three reps vary), leave one dataset out, macro-F1:** IntelliRehabDS 0.83 vs 0.72 for plain DTW (gain 0.11 [0.07, 0.15]), REHAB24-6 0.77 vs 0.64 (0.13 [0.09, 0.17]), REHAB26 0.76 vs 0.67 (0.09 [0.06, 0.12]). The trained model gives 0.88, 0.74, 0.73. Squat alone on a new dataset: no clear gain (REHAB26 0.80 vs 0.78, REHAB24-6 0.71 vs 0.70). **Added after the transfer failure above was seen, so exploratory.**
- **Not sure:** inside REHAB26 the model answers 73-96% with 9% wrong, 95% upper 10.3-11.0%, just above the 10% target.
- **Decision:** the app does not change. The written ship rule (beat DTW on REHAB26 with an interval that excludes a tie) is met by the trained model, but the transfer failure shows that rule was too weak, so it is not shipped. Per-patient cut-off from three reference reps is the candidate to confirm.
- **Caveats:** references and scored reps come from the same session; which reps are correct is known from labels; 5-7 healthy people in two of three datasets; REHAB26 and REHAB24-6 are non-commercial.
- **Earlier IntelliRehabDS benchmark (throwaway script, 30 ids including 217, no personal reference, 3D Kinect):** SVM, patients only: accuracy 0.793 (majority 0.553), macro-F1 0.79 [0.73, 0.84], the same without depth. A random split gives a random forest macro-F1 0.91; leave one person out gives 0.68.
- **Question B:** On knee patients, do motion and muscle sensors together beat either alone? **Data:** KneE-PAD (Zenodo 12112951, CC BY 4.0): 31 knee patients, 2,084 reps, 8 sensors; no video in the release, so this is not camera + sensor fusion. Leave one patient out.
- **Result (macro-F1, motion / muscle / averaged):** leg extension 0.80 / 0.76 / **0.85** (gain over motion 0.05 [0.02, 0.08]); walking 0.85 / 0.71 / 0.85 (no gain; 95 reps); squat 0.63 / 0.64 / 0.65 (no clear gain). One thigh motion sensor, as a phone in a pocket: 0.66, 0.80, 0.61. "Not sure" fails on squat (13 of 15 answered are wrong); leg extension answers 608 / 914 with 10.2% wrong (upper 12.4%).
- **KERAAL, train on simulated errors (group 3), test on clinician-labelled people (4 classes, macro-F1 inside group 3 -> test):** CNN 0.66 -> 0.26, linear 0.63 -> 0.31, kNN-DTW 0.54 -> 0.37, GRU 0.52 -> 0.23. With a threshold from group 3, the linear model answers 70 / 186 patient recordings and 30 are wrong. Simulated errors, and confidence learned on them, do not transfer.
- **Fixes:** `reference_eval.py` crashed on packs without a REHAB24-6 id. Three `keraal_compare` tests used toy data that a linear model cannot separate and too few training steps; the models were fine.
- **Next:** a second-session test of the three-rep reference (our own volunteers), because every result here uses one session.

## 2026-11-04 — First trained movement model on KERAAL, and a correction to the KERAAL AUCs

- **Correction:** the 2026-11-03 KERAAL entry below reports pooled AUCs. The share of errors differs a lot by exercise, so pooling misleads. Mean AUC within exercise, where both clinicians agree: personal 0.29 [0.20, 0.56], other patients 0.54 [0.39, 0.86], healthy 0.55 [0.44, 0.88] (it reported 0.28, 0.55, 0.65). The healthy reference works on hiding face (0.84) but not on flank stretch (0.38) or torso rotation (0.42), so "a healthy reference carries signal" holds for one exercise only. `ml/eval/keraal_eval.py` now reports both, within exercise first.
- **Question:** Can a small model trained on real patients say whether a recording needs the physio's attention, on patients it never saw, and can it abstain safely?
- **Why not error types:** where clinicians agree, each exercise has about one error type (hiding face Error1 17, Error3 6 all from one patient; flank stretch Error2 40; torso rotation Error2 6), so error types cannot be trained on groups 1A + 2A. Group 3 (540 recordings with simulated errors, not downloaded) would be needed; that is also the setup of the published results (Marusic et al. 2025: 73.17 / 64.10 / 74.28%).
- **Data:** KERAAL 1A: 6 patients, 244 usable recordings (6 of 250 have too few frames with all joints), 186 where both clinicians agree on correct vs not. Healthy group 2A trains only. BlazePose 2D joints + the app's angles, 23 channels, 64 frames.
- **Command:** `py -3.14 ml\eval\keraal_model.py` (needs PyTorch; tests: `tests/python/test_keraal_model.py`).
- **Method:** depthwise separable 1D CNN, 4,355 parameters, leave one patient out, 5 seeds averaged, classes balanced within exercise. Settings fixed before the first run; this is the only run, nothing tuned. Scored within exercise, so knowing the exercise is not enough to score well.
- **Result (where clinicians agree, mean AUC within exercise):** trained model **0.55** [0.37, 0.75] (hiding face 0.77, flank stretch 0.54, torso rotation 0.35); linear model on summary numbers **0.72** [0.46, 0.91] (0.72, 0.85, 0.61); DTW to healthy 0.55 [0.48, 0.77]. Wrong answers at full coverage: model 73 / 186, linear 75 / 186, always the commonest answer per exercise 63 / 186. Agreement with clinicians over all 244: model 0.55 (A) and 0.61 (B); the clinicians with each other 0.76.
- **Abstention:** no threshold reached a 95% upper bound of 0.10 on wrong answers, so it answers on 0 / 186. Its most confident 20% are still wrong 9 / 37 (0.24, upper 0.39).
- **Interpretation:** The trained model failed: it does not beat simple baselines and is not clear of chance. The linear model looks better but its interval also includes chance, and it was one of three methods compared, so it needs testing on new patients before any claim. With 6 patients, labels the clinicians themselves disagree on, and errors tied to individual patients, this data cannot support a deep model. Silence is the correct behaviour here, and the abstention rule produced it.
- **Caveats:** 6 patients; recordings hold several reps; front 2D cannot see forward trunk bending; different task and split from the published 4-class results, so no direct comparison.
- **Next:** download group 3 and train on it, testing on the patients (the published setup); test the linear model on those same patients.

## 2026-11-03 — Gate 2.0: a signal for wrong arm angles (Fit3D shoulder abduction)

- **Question:** Frontalness does not predict arm-angle error (entry below). Is there a signal the phone can see that does, well enough to bring shoulder-abduction cues back?
- **Data:** the 212 Fit3D shoulder-abduction units (7 people with units, 4 cameras); wrong = mean error > 10 deg after one-rep calibration (63 wrong). Same units as `ml/eval/fit3d_gate_eval.py`.
- **Candidates:** the gate's existing features (`qawam_ml.quality.rep_features`) and two new ones: **arm shortening** = shortest 2D upper arm (shoulder to elbow, divided by torso length) during the rep, relative to the longest in the calibration rep; and the same at the peak of the rep.
- **Result (AUROC, high value = trustworthy):** arm shortening **0.75**, at peak 0.71; visibility 0.59; out-of-plane depth 0.37, frontalness 0.35, jitter 0.34, bone-length variation 0.31 (these point the other way: more of them, more error). Speaking only on the reps with the least shortening: top 20% wrong 4 / 42 (0.10), top 40% 9 / 85 (0.11), all 63 / 212 (0.30).
- **Certification:** leave-one-person-out, choosing on 7 people the cut-off whose exact 95% upper bound is <= 0.10: no cut-off qualifies for any signal (coverage 0%). With 85 spoken reps at 11% wrong the bound is 0.18; about three times more arm reps (e.g. Fit3D's other arm exercises, which need the archive downloaded again) are needed before the bound can reach 0.10.
- **Decision:** shoulder-abduction cues stay off (`correctionCues: false`). Arm shortening is the signal to certify next; it matches the physics (an arm moving towards the camera looks shorter, and its 2D angle is wrong).
- **Caveats:** exploratory (several features tried on the same units); a first call to the bound function used the wrong confidence argument and was discarded.

## 2026-11-03 — KERAAL patients: personal reference vs healthy reference (first patient result)

- **Question:** On real low-back-pain patients, does distance to the patient's own correct recording flag the recordings clinicians called wrong, better than distance to other people?
- **Data:** KERAAL group 1A (6 patients R1-R6, 3 exercises CTK / ELK / RTK, 250 recordings) and 2A (healthy, 51), BlazePose 2D, front camera; verdicts from two clinicians. 177 patient recordings scored (references and recordings without a reference left out); errors 64 (A), 93 (B), 53 of 126 where both agree.
- **Command:** `py -3.14 ml\eval\keraal_eval.py` (default `--features angles`; `--features positions` for the joint-position version). Tests: `tests/python/test_keraal_eval.py`.
- **Method:** multivariate DTW over every 5th frame. Personal = distance to the patient's first recording of that exercise that both clinicians call Correct (by take number); patients = median distance to other patients' both-Correct recordings; healthy = median distance to healthy both-Correct recordings. AUC for flagging non-Correct recordings, 95% CI resampling patients.
- **Result, angles (trunk tilt, shoulder abduction, elbow, both sides):** where both clinicians agree: personal **0.28** [0.15, 0.55], patients 0.55 [0.34, 0.84], healthy **0.65** [0.53, 0.81]. Clinician A: 0.36 / 0.57 / 0.70 [0.59, 0.82]; clinician B: 0.33 / 0.51 / 0.50. Positions instead of angles: personal 0.34, healthy 0.56 (agreed).
- **Checks before believing it:** personal distance mostly tracks how much the patient moves (r = 0.73 with movement size); dividing by movement, or using the median over all the patient's correct recordings instead of the first, still gives 0.44-0.45. Errors fall over the programme (48% of early recordings, 21% of late ones), so patients are still learning.
- **Interpretation:** A negative result for the personal reference on this data, and an informative one: KERAAL's "reference" is the patient's own early recording, made while they were still learning (their compensations included); later correct recordings move towards the healthy pattern, so they look *further* from it. The app's design assumes a reference recorded by the physio when the patient does the exercise well; KERAAL cannot test that. A healthy reference does carry signal on real patients for the angle the app measures (0.65-0.70), mostly in CTK. Claim to keep: "the personal reference catches deliberate errors (REHAB24-6, REHAB26)"; claim to drop: "it works for any reference the patient recorded".
- **Caveats:** 6 patients, so wide intervals; several analyses were run (positions, angles, two reference choices), so treat the best number as exploratory; whole recordings with several reps, not single reps; front 2D cannot see forward trunk bending.

## 2026-11-03 — Pain check: stated-temperature rule and safe negation

- **Question:** Can two small rules fix the known misses (a stated temperature such as "٣٩") and the main false alarms (negated mentions such as "مفيش دوخة") without losing red flags?
- **Change (`web/src/painTriage.ts`):**
  - **Temperature:** a clause with a temperature word (حرار, سخون, سخن, حمى, درجة, temp, fever) and a number from the threshold up to 43 adds `TEMPERATURE_FLAG` / `NHS-FEVER-TEMP`. Threshold 38 C, from NHS ("38C or above", `rules/literature/demo-defaults.json` `feverTempC`).
  - **Negation:** `assertedText` drops clauses whose first or second word is a "there is no" word (مفيش, مش, مبقاش, بدون, ولا ...), splitting clauses at punctuation, بس / لكن, and "و" + negator. Never dropped, because these are red flags themselves: inability (مش قادر), lost feeling (مش حاسس, مفيش إحساس, مفيش نفس), not getting better (مش بيخف), abnormal (مش طبيعي). The word list matches only asserted clauses; the model flags only if both the whole note and the asserted clauses score as red flags (dropping "مش أكتر" alone could otherwise make a mild note look worse, seen on dev).
- **Tests:** `web/src/painTriage.test.ts` covers the dangerous cases above, mixed notes ("مفيش دوخة بس عندي تنميل" keeps the numbness flag) and number edge cases (37.5, "40 تكرار", "385").
- **Result (all 121 notes):** word list OR model OR temperature: red flags 78 / 81 (was 77), fever 10 / 10 (was 9), false alarms 9 / 40 (was 13; negated 3 / 9, was 7). Word list alone: same 28 / 81 caught, false alarms 4 / 40 (was 8). Test split: 39 / 40 caught, 7 / 19 false alarms (unchanged); dev false alarms 2 / 21 (was 6).
- **Note on method:** the test split was read twice in this round (once before the "both must flag" model rule, which was motivated by a dev note); the change did not alter test recall.
- **Still open:** wound discharge in other words ("بيطلع منه سايل", "إفرازات"), idioms ("صدري مفتوح", "قلبي فرحان"); and the negation word list needs a physio and native-speaker review.

## 2026-11-03 — On-device pain red-flag model (word list OR model)

- **Question:** Can a model small enough to ship offline catch the red-flag notes the word list misses, without hiding any word-list flag?
- **Data:** Training: `ml/pain/training-notes.jsonl`, 846 synthetic notes (579 red flags) from `ml/pain/make_training_notes.py`, phrase x frame combinations written after the test set; 2 notes equal to a test note were dropped. Evaluation: the dev/test notes of the baseline entry below (unchanged).
- **Model:** logistic regression on distinct character 2-4-grams of the normalised note (`ml/pain/pain_text.py`, same normalisation as the app), balanced class weights, L2, numpy only (`ml/pain/train_flag_model.py`). Exported to `web/src/painModel.json` (58 KB, 3,715 weights) and run in the browser by `web/src/painModel.ts`; a web test checks the browser scores equal the Python scores. Threshold fixed at probability 0.5, not tuned. The app escalates if the word list OR the model flags (`evaluatePainTriage` `modelFlag`), so the model can only add alerts.
- **Tuning:** one round on dev: the first model flagged 9 / 28 benign notes (mild, familiar pain), so 18 mild-pain and 12 idiom / resolved-symptom training notes were added. Test was read once, after that.
- **Result (test, 40 red flags / 19 non-flags):** word list 14 / 40 caught, 3 / 19 false alarms; word list OR model **39 / 40 caught, 7 / 19 false alarms**. All 121: 77 / 81 caught (paraphrase 27 / 30, Franco-Arabic 9 / 9, formal Arabic 8 / 9, typo 9 / 9), false alarms 13 / 40 (benign 4 / 28, negated 7 / 9, idiom 2 / 3). Still missed in dev: "قست الحرارة طلعت ٣٩", "مكان العملية بيطلع منه سايل", "توجد إفرازات من مكان الغرز".
- **Interpretation:** Recall on unseen notes goes from 35% to 98% for 58 KB and no network. The extra false alarms are mostly negation ("مفيش دوخة"), which the word list already flags; for an "escalate for review" message that is the safe direction, but alarm fatigue must be checked with real users. Numbers about temperature ("٣٩") are not understood: a rule for a stated temperature is a cheap next step.
- **Caveats:** Training and test notes have one author (Claude) and share vocabulary, so these numbers are an upper bound on what real patients' notes will give; no physio has reviewed any label; 40 test red flags give a wide interval (exact 95% lower bound for 39 / 40 is 0.87). Next: physio-reviewed labels and consented real notes, and compare against an Arabic BERT (EgyBERT / MARBERT) offline as a ceiling.

## 2026-11-03 — Pain red-flag word list on synthetic Egyptian-Arabic notes (baseline for C5)

- **Question:** How many red-flag notes does the app's word list (23 phrases, `rules/literature/demo-defaults.json`) catch when patients do not use its exact wording?
- **Data:** `ml/pain/synthetic-notes.jsonl`, 121 notes written by Claude (`ml/pain/make_synthetic_notes.py`): 81 red flags over 9 symptoms (chest pain, breathing, calf, fever, wound, knee swelling, numbness, dizziness, sharp pain) in 6 styles (lexicon wording, paraphrase, typo, Franco-Arabic, formal Arabic, English) and 40 non-flags (28 benign, 9 negated, 3 idioms such as "صدري مفتوح"). Every second note per group is test; dev is for changing the list. **Synthetic, not patient text, not reviewed by a physiotherapist.**
- **Command:** `cd web; npx vitest run src/painTriage.eval.test.ts --silent=false` (uses the app's own `evaluatePainTriage`, so it scores exactly what ships).
- **Result:** Red flags caught 28 / 81 (35%; dev 14 / 41, test 14 / 40). By style: lexicon wording 23 / 23, typo 3 / 9, paraphrase 2 / 30, Franco-Arabic 0 / 9, formal Arabic 0 / 9, English 0 / 1. False alarms 8 / 40: benign 0 / 28, negated 7 / 9, idiom 1 / 3.
- **Interpretation:** The list only works when the patient happens to use its words. Misses include "الدنيا بتلف بيا", "أغمى عليا", "بنهج جامد", "قلبي بيوجعني" and any Franco-Arabic. False alarms come only from negation ("مفيش دوخة"), which is the safe direction. This is the measured case for contribution C5 (a model for Egyptian-Arabic pain notes); success = red-flag recall well above 35% on test with no fewer catches than the list (model OR list, so the list's catches are kept).
- **Caveats:** One author wrote all notes after seeing the list, so the list's own wording is over-represented and real notes may differ; 121 notes is small; physio review of the labels and real (consented) patient notes are needed before any claim.

## 2026-11-03 — KERAAL downloaded: how often do two clinicians agree?

- **Question:** What does KERAAL give us, and how consistent are its clinician labels (the ceiling for any model trained on them)?
- **Data:** KERAAL groups 1A (patients, 250 recordings: CTK 84, ELK 84, RTK 82) and 2A (healthy, 51), CC BY-NC-SA, in gitignored `data/raw/keraal/`. Each recording: anonymised video, Kinect, BlazePose and OpenPose skeletons, and one label file per clinician (annotatorA, annotatorB). The label files claim UTF-16 but many are UTF-8, so a loader must try both.
- **Method:** Global verdict per recording (Correct / Incorrect / Incomplete / Motionless) from each clinician; percent agreement and Cohen's kappa, 4-way and correct-vs-not.
- **Result:** Patients: agreement 0.77, kappa 0.54 (correct-vs-not); 0.76 / 0.59 4-way. Annotator A called 135 / 250 correct, B 101 / 250. Healthy: 0.92, kappa 0.81. Errors are mostly at the spine (A 46, B 86) or both arms (35, 39).
- **Interpretation:** On real patients two clinicians agree only moderately, so a model cannot be expected to beat about 77% agreement with either one, and "the clinician's label" is not one truth. This supports the project's design: compare with the patient's own physio-approved reference instead of a universal "correct", and abstain when unsure. A KERAAL classifier should be scored against both clinicians and against where they agree.
- **Caveats:** 12 patients only; label meaning of Error1-3 per exercise is in the dataset readme, not yet mapped.

## 2026-11-03 — Gate 2.0 on Fit3D: shipped view rule on new people and new cameras

- **Question:** Does the view rule (cut-offs fitted on REHAB24-6, not refitted) stay "silent rather than wrong" on other people, other cameras and other recording conditions? Can a learned gate speak on more reps and still certify?
- **Data:** Fit3D training set (fit3d.imar.ro, non-commercial, single-user licence; archive and outputs local only). 8 people (s03-s11), 4 RGB cameras at 900 x 900, Vicon joints. Actions our packs cover: squat, dumbbell_reverse_lunge, side_lateral_raise; 96 videos, every 3rd frame (16.7 fps). 820 units (rep x camera x side, first rep of each video is the calibration rep and is not scored).
- **Command:** `py -3.14 ml\eval\fit3d_extract.py --archive <fit3d_train.tar.gz>` then `py -3.14 ml\eval\fit3d_gate_eval.py` (tests: `tests/python/test_fit3d_extract.py`, `tests/python/test_fit3d_gate_eval.py`).
- **Method:** MediaPipe Pose Lite (same setup as `angle_eval.py`). Truth = the pack's angle from the 3D Vicon joints, so it is the same for every camera; a rep is wrong if the mean |phone angle - truth - calibration offset| > 10 deg. Shipped rule: side packs speak only at frontalness <= 0.178, front packs at >= 0.601. Learned gate: leave-one-person-out, Learn-then-Test at alpha 0.10.
- **Bug found and fixed first:** Fit3D's leg joints are 1-3 left, 4-6 right (the reverse of the usual Human3.6M naming); arms are as expected. Found because projected truth sat 57-79 px from MediaPipe's hips, knees and ankles; with the fix, knees and ankles are 8-12 px and arms 6-12 px away (hips about 25 px: mocap hip centres sit inside the pelvis). The first run (wrong legs) is discarded.
- **Result, knee packs (squat, lunge):** no Fit3D camera is side-on (frontalness 0.57-0.85). The rule stayed silent on all 608 knee units; speaking would have been wrong on 424 / 608 (70%). Zero false cues.
- **Result, shoulder abduction (front pack):** the rule spoke on 157 / 212 units (74%) and 53 were wrong: false-cue rate 0.34 (exact 95% upper 0.41), above the 0.10 target. Always speaking: 63 / 212 wrong (0.30). MediaPipe error vs 3D truth: median 8.8 deg, 70% within 10 deg, 94% within 15 deg. Frontalness does not predict the error here (wrong rate 19% below 0.60, 13% at 0.62-0.64, 46-60% above 0.64).
- **Result, learned gate:** certifies nothing (coverage 0%) for both the view score and the combined score: with 8 people and these error rates no subset is clean enough to pass the bound. It falls back to silence, which is safe but adds nothing.
- **Interpretation:** The knee result is the safety claim working on unseen people and cameras: the rule refused every diagonal view, where a knee cue would usually have been wrong. The shoulder result is a real weakness: frontalness is the wrong signal for arm-raise accuracy, because a near-frontal 2D view still loses the out-of-plane part of a dumbbell raise (Fit3D's raise is partly forward). Until another signal is found and certified on held-out people, shoulder-abduction cues must not be presented as certified; the pack should stay at "shows the angle, no correction cue" or use a wider tolerance that is itself tested.
- **Caveats:** Gym exercises by healthy adults, not patients; truth is the 3D angle, so part of the "error" is the 2D projection the phone cannot see (that is the point of the gate, but it is not pure pose-model error); 10 deg tolerance is the research threshold, not the app's 14 deg literature cue tolerance.

## 2026-11-03 — UCOPhyRehab++: personal reference vs physio scores, and rep counting

- **Question:** (A) Does distance to the person's own reference rep track a physiotherapist's 1-5 quality score better than universal methods? (B) How well does the app's rep rule count physio-annotated reps?
- **Data:** UCOPhyRehab++ (Zenodo 17935737, CC BY 4.0; Sci. Data 2026), `dataset_3d_with_angles.json` + `ucophyrehab2_data.jsonl` in gitignored `data/raw/ucophyrehab-pp/`. 27 people, 16 exercise ids (8 exercises x side), 393 recordings with joints, 1,837 scored reps. The release has **one** score per rep (the paper describes several raters) and only the moving limb's 3 joints plus their 3D angle. Scores: 1 at 2, 119 at 3, 924 at 4, 793 at 5.
- **Command:** `.\.venv\Scripts\python.exe ml\eval\ucophyrehab_eval.py --root data\raw\ucophyrehab-pp` (tests: `tests/python/test_ucophyrehab_eval.py`).
- **Method:** Motion-capture angles (upper bound before pose-model noise). Personal reference = best-scored rep, or first rep; both are left out of scoring. Universal template = mean curve of other people's score-5 reps; universal range = range-of-motion z-score against them. Nothing is fitted on the scored person. rho = Spearman(-distance, score); AUC flags reps scored <= 3; 95% CIs resample people. "Angle moves" = recording's p10-p95 range >= 10 deg, the same guard the rep rule uses.
- **Result A:** No method tracks the score well. Where the angle moves (694 reps, 42 low): rho personal-best 0.14 [0.05, 0.22], personal-first 0.18 [0.07, 0.27], universal template 0.20 [0.12, 0.27], universal range 0.22 [0.13, 0.30]; AUC 0.62-0.68 with overlapping CIs. On all reps: rho 0.02-0.13. About half the score variance is within a person's own exercise set (0.52).
- **Result B:** The rule abstained (counted 0) on 124 recordings where the measured angle hardly moves (exercises 03, 07, 09-12, 14-16: the motion is at the hip or shoulder, not the released knee/elbow angle). On the 269 it counted: MAE 0.56 reps, exact 76%, within one rep 86%, mean signed -0.38. For context only: Sci. Rep. 2025 (live RGB counter, MediaPipe) reports MAE 1.45 on KIMORE and 3.27 on UI-PRMD, on other data.
- **Interpretation:** The personal-reference gain seen on REHAB24-6 and REHAB26 comes from deliberate, labelled errors. Graded quality within the "acceptable" range (mostly 4 vs 5) is not visible in one joint angle, for any method. So the claim stays "catches deliberate errors", not "grades quality like a physio". Counting works when the pack measures the joint that moves; when it does not, abstaining is the right behaviour.
- **Caveats:** One rater, ceiling-heavy scores, 3 joints only (no trunk or posture), mocap not phone video. No view analysis is possible without torso joints.

## 2026-11-02 — Public HTTPS demo on GitHub Pages; hidden-joint guard checked on cropped video

- **Question:** Can physios try the coach on their own phones during interviews? Phones only allow the camera on HTTPS, and the demo only ran on localhost.
- **Change:** `.github/workflows/pages.yml` builds the web app with `QAWAM_BASE=/qawam/` (new `base` in `vite.config.ts`; the model and WASM loaders already use `import.meta.env.BASE_URL`), checks the bundle holds the model and WASM runtime, and deploys to https://eyadamgad25.github.io/qawam/ on every push to `main`.
- **Check:** the Pages build served locally under `/qawam/`, phone-sized viewport (390 x 844, touch), all outside requests blocked: reference recorded, live round counted 3 / 3 reps, summary shown.
- **Finding, hidden-joint guard:** in that run rep 1 was skipped with "لم أرَ قدميك" on some runs. Logging inside the browser showed why: Chromium's fake camera crops the 360 x 640 portrait clip to 360 x 480, so the ankle sits at 96-102% of the frame height, at or past the bottom edge, and MediaPipe extrapolates it. The guard refuses exactly that (the setup check's own edge rule); replaying the uncropped clip through the coach at 8 different start points never triggers it. Behaviour is correct; it does mean a patient whose feet touch the bottom edge will hear "move back" more often, which the setup wizard already asks for.

---

## 2026-11-02 — API core: data model, access policy, idempotent sync (no database yet)

- **Question:** Can the GP2 backend's rules be pinned down and tested before Express and MongoDB exist, so the review's architecture points (tenant isolation, prescription vs pack, references with approval, duplicate-free offline sync, consent, audit) are code, not slides?
- **Change:** `api/src` replaces the placeholder: `domain/model.ts` (types), `domain/access.ts` (clinic-first role rules), `domain/validate.ts` (field-by-field upload validation that refuses unknown fields, canonical content hash), `store/ports.ts` + `store/memory.ts`, `app/sync.ts` (batch upload: accepted, duplicate, rejected per item; review flags), `app/clinical.ts` (approve reference with retirement, prescribe, consent, history, review queue; every write and read audited). Design: `docs/architecture.md`.
- **Result:** 23 tests pass: physios of another clinic or unassigned physios are refused; other clinics' patients read as not found; system admin sees no clinical data; a resend is a duplicate and stores nothing; an id reused with different content is refused and the stored session unchanged; withdrawn consent stops uploads; an older pack version or retired reference is accepted with a review flag; landmarks in an upload are refused; the audit log ignores mutation of read copies. Typecheck and lint clean.
- **Not done:** HTTP layer, authentication, MongoDB adapter, the phone-side outbox (GP2 build order in `docs/architecture.md`).

---

## 2026-11-02 — Review response: person-level interval, hidden-joint guard, session provenance

- **Question:** An outside review of the project brief raised three technical points: (1) the 4.2% false-cue bound treats 166 reps from 5 people as independent; (2) a correct camera view does not prove the measured joints were seen; (3) saved sessions do not say which rules produced them.
- **Change 1, statistics:** `gate_eval.py` now adds `person_rate_interval()`: a 95% interval from resampling people (pooled rate per resample, 5000 rounds) and the worst single person's rate, printed next to the exact binomial bound. Re-run on the same calibrated Lite landmarks, identical inputs.
- **Result 1:** false-cue rate 4.2% (7 / 166, coverage 26.5%, unchanged). Exact binomial upper bound 7.8% (reps independent, optimistic). **Person-resampled 95% interval 0.7% to 7.9%.** Per held-out person: 0 / 26, 2 / 40, 0 / 36, 1 / 27, **4 / 37 (10.8%)**. So the pooled rate meets the 10% target but one of five people did not; with 5 people the person-level interval is itself rough. The sealed test people (7, 9) are still untouched and are the clean final check once the rules are frozen.
- **Change 2, hidden-joint guard (live coach):** after the detection check and before the view check, a rep is not judged when any joint of the measured angle was "seen" (setup rule: visibility >= 0.35 and not cut off at the image edge) in fewer than half the rep's frames (`MIN_DETECTION_RATE`). New reason `JOINTS_HIDDEN`, spoken "<n>، لم أرَ <part>". No new threshold. File-mode analysis keeps its clip-level gate (unchanged). Why a guard and not a score: visibility predicts angle error only weakly on REHAB24-6 (AUROC 0.67, earlier entry), so it is not used to rank reps; it is only used to refuse reps where the joint was effectively absent, a case REHAB24-6 barely contains.
- **Check 2:** unit test with both ankles hidden while view and detection pass (both reps abstain; the same reps with ankles visible are judged as before). Offline end-to-end run on REHAB24-6 squat video through real MediaPipe: 3 / 3 reps still judged, no spurious `JOINTS_HIDDEN`.
- **Change 3, provenance:** each saved session stores `packVersion` and `engineVersion` (`COACH_ENGINE_VERSION`, bumped when coaching logic changes) and gets a UUID id; the CSV adds `session_id`, `pack_version`, `engine_version`. Older sessions load and export with empty cells.
- **Tests:** web 84 passed (3 new), Python gate tests pass (1 new), typecheck and lint clean.
- **Not changed, with reason:** coverage was already reported (26.5%); every pack already had a `version` and a schema; the goniometer plan already reports mean error, Bland-Altman limits and ICC.

---

## 2026-11-01 — Demo works without internet

- **Question:** Can the coach run in a clinic interview with no Wi-Fi? It downloaded the WASM runtime from jsdelivr and the model from Google Storage on every start.
- **Change:** `web/scripts/prepare-offline.mjs` runs before `dev` and `build`: copies `@mediapipe/tasks-vision/wasm` into `web/public/mediapipe/wasm` and the Lite model into `web/public/models` (from `data/derived/models`, else one download). `resolvePoseAssets()` in `videoPose.ts` uses those copies when the dev server really serves them (rejects its HTML fallback and files under 1 MB) and falls back to the CDN otherwise. The diagnostics panel shows which one was used.
- **Data:** Headless Chromium, fake camera playing REHAB24-6 squat clips, **every request outside 127.0.0.1 blocked**.
- **Result:** Reference recorded from file (2 reps), live home round counted 3/3 reps with cues and spoken Arabic, summary shown. The only outside request attempted was MediaPipe's own usage log (`odml.pa.googleapis.com`), which failed without effect. 3 new unit tests; all web tests pass.
- **Caveats:** The first `npm run dev` still needs the model once (or the copy in `data/derived/models`). Browser fonts and speech voices come from the operating system.

---

## 2026-10-31 — Shoulder flexion (forward arm raise) pack

- **Question:** KIMORE's arm lift is shoulder flexion, best seen from the side, and Qawam had only a front-view arm abduction. Can the app coach it?
- **Change:** `rules/packs/upper-limb.shoulder-flexion.json` (side view, hip–shoulder–elbow angle, elbow straightness as the posture check), Arabic wording and evidence line in `exercisePack.ts`, picker now lists five exercises.
- **Data:** Synthetic side-view skeletons only (`forwardRaiseClip`); evidence line quotes the KIMORE geometry study, not a video test.
- **Result:** Unit tests: reps at 120°/80°/160° against a 120° reference give matches/less/more; facing the camera, the view gate stops the cues. 78 web tests and all Python tests pass.
- **Caveats / UNVERIFIED:** No real-video end-to-end run yet (no RGB forward-raise clip in REHAB24-6). Thresholds stay physio-owned.

---

## 2026-10-31 — KIMORE: one phone camera on real patients (external validation)

- **Question:** KIMORE work so far scores patients from a 3D Kinect. Qawam uses one 2D phone camera. On real patients: how wrong is a phone angle at each placement, do Qawam's self-referenced cues survive that error, does the view gate fitted on healthy REHAB24-6 volunteers still catch bad placements, and does phone range of motion track the clinicians' score?
- **Setup:** `ml/qawam_ml/kimore.py` (loader, Kinect v2 joint map, body-yaw removal, pinhole virtual camera, goniometer-style in-plane ground truth), `ml/eval/kimore_eval.py`. Ground truth = body-aligned skeleton projected orthographically onto the sagittal plane (what a goniometer measures). Virtual phone 2.5 m away at chest height, yaw 0–90° in 15° steps, pitch 0° and 20°. Reps segmented on the ground truth; cue = rep range vs the patient's first rep at 10°. Gate thresholds unchanged from `rules/gate/view-rule.json`.
- **Command:** `python ml/eval/kimore_eval.py --root data/raw/kimore --out docs/kimore-study.md`
- **Data:** KIMORE GPP (34 patients; 33 squat and 34 arm-lift recordings with ≥2 reps, 314 and 352 rep-sides: 16 Parkinson's, 10 stroke, 8 low-back pain), Kinect JointPosition + clinical scores only; healthy control group CG (17 experts, 27 non-experts; the local copy has 31 squat and 32 arm-lift skeletons, the rest are missing from the download). Depth videos not used (KIMORE has no colour video). Es5 squat (knee flexion), Es1 arm lift (measured: elbow travels mostly forward, so shoulder flexion, a side-view movement). Kept local; only aggregates in the repo.
- **Result (pitch 0°, full table in `docs/kimore-study.md`):**
  - Squat, side-on: range error median 1.7° (p90 4.8°), cue agreement 97.6%. Facing the camera: 36.2° error, 65.6% agreement.
  - Arm lift, side-on: 0.7° (p90 2.6°), 99.3%. Facing: 25.6°, 85.9%.
  - Self-referencing absorbs much of the error: the arm lift at 45° has 19° absolute error yet still 89.1% cue agreement, because the bias is the same on every rep of a recording.
  - **The view gate transfers without refitting.** Squat: accepted placements give 3.3% wrong cues (95% upper bound 5.0%) vs 24.0% rejected. Arm lift: 2.6% (upper 4.2%) vs 11.3%. It accepts 100% of side-on and 74–84% of 75° placements and 0% at 60° or less.
  - **Healthy controls (KIMORE CG, 31 squat / 32 arm-lift recordings) replicate it:** side-on squat 3.1° error, 95.3% cue agreement; arm lift 0.5°, 98.4%. Gate: accepted 6.1% wrong cues (upper 8.1%) vs 25.7% rejected for the squat; 3.4% (upper 4.9%) vs 11.2% for the arm lift.
  - **Known-groups check:** mean squat range tells healthy people from patients with AUC 0.75 [0.62, 0.86] for the side-on phone, the same as the Kinect (0.75). Facing the camera it drops to 0.62 [0.47, 0.76]. Arm lift: side-on 0.70 vs Kinect 0.71, facing 0.57.
  - Clinical signal: arm-lift range vs clinicians' TS1, phone side-on ρ = 0.52 [0.22, 0.72], same as the Kinect (0.50–0.51); facing 0.45. Squat range vs TS5 is weak for every sensor (ρ ≈ 0.2, CI spans 0): the squat score is about more than depth.
- **Contribution:** First evaluation, to our knowledge, of single-phone-camera placement and a view-quality gate on KIMORE's clinical population; evidence that a gate trained on healthy people transfers to patients; evidence that patient-relative cues tolerate placement bias.
- **Caveats / UNVERIFIED:** Geometry only, from Kinect skeletons (Kinect itself is noisy on knees, ~2–22% of joints "inferred"). No MediaPipe on KIMORE: it only ships depth video, so detector error stays measured on REHAB24-6. Rep-1 is the reference, not a physio-recorded one. Squat arms-forward posture in KIMORE differs from Qawam's squat. Not a clinical claim.
- **Next:** Add a shoulder-flexion side-view pack (KIMORE's arm lift is flexion). Detector + geometry together needs RGB patient video: our own goniometer study.

## 2026-10-31 — Physio progress report, WhatsApp summary and CSV export

- **Question:** Can the demo show a physio what a clinic would buy (progress without watching videos), and export the data the goniometer study needs?
- **Change:** `web/src/exercise/sessionStore.ts` saves every finished home session (live or video) in the browser per patient: reps, cue, range of motion from the session's resting angle, measured peak angle, posture flags. `ProgressReport.tsx` shows sessions, adherence (sessions in the last 7 days), a chart of mean range per session against the reference range, a table, a WhatsApp link with an Arabic summary (wa.me, optional physio number), a print/PDF view that prints only the report, a per-rep CSV download, and a delete button. Storage is per device (localStorage, guarded); a server comes later with consent.
- **Data:** Headless Chromium, fake camera playing REHAB24-6 PM_043 (side view), reference from file, two live rounds of 3 reps.
- **Result:** Both rounds saved; the report showed 2 sessions, 2 chart points, the WhatsApp text named the patient and sessions in the last 7 days; the CSV had one row per rep with range, peak angle and reference range; the print PDF contained only the report. 76 web tests pass.
- **Caveats:** Data lives in one browser; range is a 2D camera angle, not a clinical measurement, until the goniometer study.
- **Next:** Run the interviews with this demo; then the goniometer study using the CSV export.

## 2026-10-29 — Live coach v2: hands-free, all four exercises, posture cues

- **Question:** The first laptop test of live mode gave no rep feedback and only one spoken word ("start"); the only messages were about distance. Why, and can the live coach work for every pack and coach more?
- **Diagnosis:** Re-running the old live coach on synthetic squats with home angles shifted 3-10 deg still counted 3 of 3 reps, so rep thresholds were not the cause. The likely cause is the old setup check: it needed shoulder, hip, knee and ankle visibility >= 0.5 on one side in 60% of frames and only ever said "step back", so with a laptop camera on a table the start button never unlocked in step 2. Not confirmed on the user's machine; the new diagnostics panel will show it.
- **Change:** `web/src/exercise/` (renamed from `squat/`). Exercise menu with all four packs (squat, lunge, leg abduction, shoulder abduction) and Arabic wording per pack; one-sided packs measure the limb that moves most (or the one chosen). Setup check names the missing parts ("I can't see your feet: step back or lower the camera") at visibility >= 0.35, and speaks. Hands-free: 1.5 s of "ready" starts a spoken 3-2-1; the reference stops itself after 2 reps and the exercise after the planned rep count, then a written and spoken summary. Per rep: spoken count + cue, live bar against the reference range, warning when the person leaves the view. Counting and range of motion are measured from each session's own resting angle (a camera offset between clinic and home cancels); a rep starts at 30% of the reference range (was 50%: small reps were never counted). New posture cue from each pack's second angle (trunk for squat and lunge, trunk lean for leg abduction, elbow for arm abduction): the slope of that angle per degree of the main movement, rep vs reference, so a deeper squat is not called a posture fault. GPU pose model with CPU fallback, 640x480 camera, frame-rate diagnostics.
- **Data:** Chromium fake camera (clips loop) playing REHAB24-6 recordings of training/validation subjects, reference from file, home live, speech captured: squat PM_043 (side; 3 correct then 3 incorrect), lunge PM_042 (side; 1 correct, 5 incorrect), leg abduction PM_018 (front; 5 incorrect), arm abduction PM_012 (front; 5 incorrect).
- **Result:** All four reached "ready" in the right view, counted reps hands-free and spoke a cue per rep. Squat: the correct rep at reference depth -> "excellent"; deeper reps -> "do not go deeper" (+12 to +37 deg), trunk cue on the deepest. Leg abduction: 7 of 7 counted reps -> "lift your leg higher" (-21 to -39 deg). Lunge: 7 of 7 flagged (depth on 3, trunk on all); against its own correct reps 1 of 1 full rep -> "close" (the other was cut by the camera loop). Arm abduction: 2 of 6 incorrect reps flagged, 4 "close": these errors are probably the arm drifting forward, which REHAB26 showed needs a 60-90 deg view; the front view cannot see them. First-version posture check (raw trunk curve) flagged every squat including the correct one; the per-degree slope fixed that.
- **Caveats:** One person per exercise, fake camera with looping clips (the first counted rep can be partial), tolerances and rep counts are test values, posture cues are not yet validated against labels; voice depends on an Arabic voice in the browser.
- **Next:** User test on the laptop with the diagnostics panel; evaluate the posture cue on REHAB24-6 labels per error type; offer a second camera angle for arm abduction.

## 2026-10-29 — Live camera mode: setup check and per-rep feedback while exercising

- **Question:** Can the coach check the camera position before the patient starts and judge each squat as it happens, with the same rules as the recorded-video flow?
- **Change:** `web/src/squat/liveCoach.ts` (setup check: person present, full body visible on the near side, view matches the pack; `LiveSquatCoach`: rep thresholds from the reference rep, each rep judged when it ends, a rep is not judged if the person was missing on most of its frames or it was not filmed side-on) and `LiveCamera.tsx` (camera, skeleton overlay, setup banner, start button enabled only when ready, optional Arabic voice cue per rep). Both steps of the squat screen can now use the camera or a file; recording the reference with the camera produces the same reference as a file.
- **Data:** Chromium fake camera playing the REHAB24-6 PM_043 clips from the previous entry (downscaled to 360x640, 15 fps), headless, WASM and model served locally.
- **Result:** Reference recorded with the camera: 2 reps, 70 and 73 deg, same as the file. Live home exercise: setup reached "ready", each rep's feedback appeared when the rep ended; depth differences +21, +16, +38, +51, +51, -1 deg vs +21, +17, +40, +51, +52, -1 from the file analysis of the same reps (the camera loop started mid-clip). Front view: setup banner "change the phone angle", start button stayed disabled.
- **Caveats:** Fake camera, one person; the camera must be opened from `localhost` or `https` (browser rule), so a phone on the same Wi-Fi needs an https setup; voice depends on the browser having an Arabic voice.
- **Next:** Try on the laptop webcam and a phone; add lunge and leg abduction to the app with the same code.

## 2026-10-29 — Squat with a clinic reference, end to end in the browser

- **Question:** Does the research pipeline (squat pack, view gate, personal reference) work as an app feature on real video?
- **Change:** `web/src/squat/`: reads `rules/packs/lower-limb.squat.json` and `rules/gate/view-rule.json`, runs MediaPipe Lite on each frame of a local video in the browser (15 frames per second of video), measures knee flexion of the leg nearer the camera, refuses clips that are not side-on, finds reps from the clip's own range, compares each home rep with the chosen reference rep (DTW identical to `ml/qawam_ml/reference.py`, checked to 10 decimals) and shows an Arabic cue per rep. The tolerance is physio-set (default 10 deg labelled as a test value); an optional goniometer reading on the reference rep turns depth into real degrees.
- **Data:** REHAB24-6 PM_043 (subject 5, training split), trimmed locally, not committed: reference = reps 1-2 from camera 18 (side); home = reps 3-8 (3-5 correct, 6-8 incorrect) from camera 18 (side) and camera 17 (front). Headless Chromium, WASM and model served from local copies.
- **Result:** Side view accepted (frontalness 0.09 and 0.06); all 6 home reps found at the right times. Depth difference vs reference rep 1, app vs motion capture (left knee): rep 3 -1 / 0, rep 4 +21 / +19, rep 5 +17 / +12, rep 6 +40 / +33, rep 7 +51 / +42, rep 8 +52 / +42 deg. The incorrect reps were the deepest; reps 4-5, labelled correct, really were 12-19 deg deeper than the reference, so at a 10 deg tolerance they are flagged and at 20 deg they are not. Front view of the same reps refused (frontalness 0.64) with "I can't see you well: put the phone at your side". Analysis took 55 s for a 9 s clip and 225 s for a 39 s clip on 2 CPU cores.
- **Caveats:** One person; the reference comes from the same session; the tolerance is not clinical; analysis is slower than real time on this machine.
- **Next:** Live camera mode with the setup wizard (check the view before recording); faster processing (play the video instead of seeking); try it on our own phone recordings.

## 2026-10-29 — Lite vs Full pose model, same frames and gate

- **Question:** Does MediaPipe Pose Landmarker Full measure better than Lite, and does the view rule + one-rep calibration still hold with it?
- **Setup:** Same as the gate entry below: `angle_eval.py --save-landmarks` on Ex4-6, both cameras, train + validation subjects, then `gate_eval.py` with both labels. Same 2-core cloud workspace.
- **Result, angle error in the pack's view (frame MAE, train / validation, deg):** squat side 8.6 / 4.7 (Lite) vs **6.4 / 3.2** (Full); lunge side **5.8 / 6.0** (Lite) vs 9.6 / 3.1 (Full); leg abduction front **3.7 / 9.0** vs 3.8 / 8.8. Median inference 16.2 vs 19.3 ms per frame.
- **Result, view rule + one-rep calibration (false cues among spoken reps):** Lite 7 / 166 = **4.2%** (upper bound 7.8%); Full 19 / 163 = 11.7% (16.6%). Squat is identical (3 / 88 for both). The difference is side-view lunge: Lite 3 / 52, Full 14 / 51, spread over three people (3, 5, 8), so Full's lunge error there is not a steady offset the calibration can remove. Not yet checked: whether Full swaps the front and back leg when they overlap in profile.
- **Decision:** Keep Lite as the default model: faster, and the gate's guarantee holds with it. Full is not worth the cost for these packs.
- **Next:** Plot side-view lunge curves for persons 3, 5, 8 under Full to confirm or rule out leg swapping before any model change.

## 2026-10-29 — Richer confidence gate: view match plus one-rep calibration

- **Question:** Can the coach speak on some reps with a false-cue rate at or below 10%, where visibility alone abstained on everything?
- **Setup:** `ml/eval/angle_eval.py --save-landmarks` (Lite, Ex4-6, both cameras, every frame, train + validation subjects 3, 4, 5, 6, 8; test 7, 9 untouched), then `ml/eval/gate_eval.py`. New per-rep features from the phone's own landmarks (`ml/qawam_ml/quality.py`): visibility, detection rate, frontalness (shoulder width / torso length), out-of-plane ratio, angle jitter, bone-length variation, left/right leg-length ratio, measured range. Everything leave-one-person-out. "Wrong" = rep mean angle error > 10 deg (evaluation tolerance only). Two labels: **absolute** (raw error) and **calibrated** (error after subtracting the offset measured on the first rep of the same recording, camera and side; that rep is then dropped), which simulates the clinic reference recording.
- **Finding 1, the error is mostly a steady offset:** for squat and lunge, MediaPipe reads knee flexion 4-10 deg lower than motion capture on every rep of a person and view. After the one-rep calibration, side-view squat goes from 24% to 3% wrong reps (median error 7.1 to 3.1 deg) and side-view lunge from 8% to 6%. Half-profile squat does not improve (27%): there the error changes with the movement. Leg abduction from the side or half-profile stays unmeasurable.
- **Finding 2, learned scores rank better but do not certify:** out-of-fold AUROC for telling right from wrong measurements, absolute label: visibility 0.67, new geometry features 0.79, combined 0.80 (gain +0.13, 95% CI 0.07 to 0.19, resampling people). Almost all of that gain is in leg abduction (view); within squat and lunge every score is near chance (0.50-0.60). With 5 people, Learn-then-Test thresholds on the learned scores were unstable (Bonferroni over 50 thresholds certifies nothing; fixed-sequence testing, added to `selective.py`, stops early when the most confident reps include errors).
- **Finding 3, a fixed rule works:** "speak only when the estimated view matches the pack's view" (side packs: frontalness <= cut; front packs: frontalness >= cut; cut-offs set leave-one-person-out from the dataset's **view labels only**, never from error labels), together with the one-rep calibration:

| Gate | Coverage (all reps, all views) | False-cue rate | Exact 95% upper bound |
| --- | --- | --- | --- |
| Visibility only, Learn-then-Test alpha 0.10 (previous entry) | 0% | — | — |
| View rule, no calibration | 27.6% | 14.7% (27 / 184) | 19.7% |
| **View rule + one-rep calibration** | **26.5%** | **4.2% (7 / 166)** | **7.8%** |

  By pack (calibrated): squat 3 / 88 wrong (upper 8.6%), lunge 3 / 52 (14.2%), leg abduction 1 / 26 (17.0%). By held-out person: 0-10.8% false cues. Coverage is low only because the dataset films every exercise from every view on purpose; the rule accepts essentially all reps filmed in the pack's view, so in the product the setup wizard decides coverage. Frontalness separates profile from other views perfectly (<= 0.15 vs >= 0.16). Exported cut-offs: side packs frontalness <= 0.178, front packs >= 0.601 (`view_rule.json`).
- **Caveats:** 5 healthy people performing deliberate errors; reps from one person are not independent, so the bounds are indicative; the calibration rep comes from the same session (the clinic-to-home gap is untested); the 10 deg tolerance is an evaluation choice, not a clinical one.
- **Decision taken:** see `docs/decisions.md` (2026-10-29, gate design).
- **Next:** Repeat on REHAB26-ViewAngles (3 cameras, 11 orientations) to place the view cut-offs more finely and check the oblique 20-35 deg view the reference study favoured; record a second-session reference in our own volunteer study.

## 2026-10-29 — Full-frame MediaPipe angle baseline and visibility gate, REHAB24-6 lower limb

- **Question:** How far are MediaPipe Pose Landmarker Lite angles from the REHAB24-6 2D ground truth on every frame, by camera view, and can landmark visibility alone certify a false-cue rate?
- **Setup:** `ml/eval/angle_eval.py --exercises 6 5 4`, Lite model (float16 v1), VIDEO mode, every frame of every `gt_quality` repetition, train and validation subjects only (test 7, 9 untouched). Pack primary angles: squat and lunge knee flexion, leg abduction hip abduction. Gate unit = repetition x camera x side; "wrong" = rep mean error > 10 deg (evaluation tolerance, not clinical) or pose missing on half the frames. Run in the cloud workspace on the Zenodo copy, 2 CPU cores, median 20.3 ms per frame.
- **Result, angle error (frame MAE in degrees, train / validation):**

| Exercise | Declared view in pack | Declared view | Other views |
| --- | --- | --- | --- |
| Squat (Ex6) | side | 8.6 / 4.7 (cam18 profile) | front 6.0 / 2.4; half-profile 9.1-9.5 / 5.4-6.3 |
| Lunge (Ex5) | side | 5.8 / 6.0 (cam18 profile) | front 5.6 / 3.0; half-profile 4.7-9.8 / 4.5-5.9 |
| Leg abduction (Ex4) | front | 3.7 / 9.0 (cam17 front) | profile 43.2 / 48.0; half-profile 5.8-14.0 / 2.1-21.8 |

  Pose was detected on 100% of frames. Per-subject rep MAE ranged 4.6-10.5 deg for squat and lunge and 15-21 deg for leg abduction pooled over views (the profile view dominates that number).
- **Result, gate:** mean landmark visibility predicts a wrong measurement only weakly (AUC 0.66). At alpha = 0.10 (delta 0.10) no threshold can be certified, so the gate abstains on every rep (train wrong rate 29%, validation 14%). Restricting to the declared view lowers the wrong rate (squat 24%, lunge 7%, abduction 0%) but still certifies nothing at 0.10; at alpha = 0.20 it certifies 6-7% coverage.
- **Interpretation:** (1) Camera view matters more than the model: leg abduction filmed from the side is unusable (43-48 deg), filmed from the front it is 4-9 deg. The setup wizard must enforce the pack's view. (2) Visibility alone is not a safe confidence signal, matching Khanal and Zhou (2026). The gate behaves safely (it refuses rather than guesses) but is not yet useful.
- **Next:** Build a richer confidence score (view match from shoulder/hip width ratio, landmark jitter, bone-length consistency, left/right agreement, DTW residual), fit it on train subjects, calibrate with `selective.py`, and report the risk-coverage curve against visibility alone. Compare the Full model on the same frames.

## 2026-10-29 — Personal vs universal reference on REHAB26-ViewAngles (MediaPipe output)

- **Question:** Does the REHAB24-6 mocap result hold on a second dataset, on real pose-estimator output, and at which camera angles?
- **Setup:** `ml/eval/rehab26_eval.py` on REHAB26-ViewAngles (Zenodo 23018128, CC BY-NC 4.0): 5 people, 3 synchronised cameras, person orientations 0-90 deg, so viewing angles from frontal to profile; MediaPipe 2D landmarks shipped with the dataset, scaled to an assumed 1920x1080. Squat (`lower-limb.squat`) and arm abduction (new `upper-limb.shoulder-abduction` pack). Leave-one-person-out: universal templates and thresholds come from the other four people. Personal reference = first correct rep of the same person, orientation and camera.
- **Result (ROC AUC, all views):** squat 1,497 rep views: personal DTW **0.925**, universal template 0.588, universal depth threshold 0.526; gain +0.34 (95% CI 0.27 to 0.41) and +0.40 (0.28 to 0.52). Shoulder abduction 1,503 rep views: **0.756** vs 0.538 vs 0.477; gain +0.22 (0.15 to 0.30) and +0.28 (0.20 to 0.38). Every one of the 5 people and every viewing-angle bucket favours the personal reference.
- **Camera angle by error (squat, personal DTW AUC):** knees inside 1.00 frontal vs 0.72 profile; torso to side 0.95 frontal vs 0.69 profile; knees forward 0.84 frontal vs 0.97 oblique; lifted heels 0.89 frontal vs 0.97 oblique; shallow squat 0.94 frontal vs 0.99-1.00 oblique/half-profile. Best single bucket overall: oblique 20-35 deg (0.963). Shoulder: arm-forward errors need 60-90 deg (0.94-0.96 vs 0.69 frontal).
- **Caveats:** 5 healthy people with deliberate errors; same-session reference; frame size assumed, not read from the videos; reps appear once per camera.
- **Next:** Setup wizard default for squat = oblique 20-35 deg, frontal when the physio is watching for knee valgus; add the calibrated gate on these scores; repeat on IntelliRehabDS (30 people, Kinect) and UCOPhyRehab++ (physio scores) for the cross-dataset claim.

## 2026-10-28 — Personal reference vs universal reference on REHAB24-6 ground truth

- **Question:** Does comparing a rep with the subject's own correct rep flag physio-labelled incorrect reps better than a universal template or a universal depth threshold?
- **Setup:** `ml/eval/reference_eval.py`, mocap 2D ground truth only (no video, no pose model), lower-limb packs Ex4 leg abduction, Ex5 lunge, Ex6 squat, both cameras. Reps with `mocap_erroneous == 0` (mocap does not depend on lights or bystanders). Personal reference = the subject's first correct rep in the same recording and orientation, excluded from scoring. Universal template = mean correct rep of training subjects (leave-one-subject-out for training subjects). Score = mean DTW absolute deviation over the pack's angles. Metric = ROC AUC (0.5 = chance). Test subjects 7 and 9 not accessed.
- **Result (all 7 non-test subjects, all views pooled):**

| Pack | Reps (incorrect) | Personal DTW | Universal template DTW | Universal depth threshold |
| --- | --- | --- | --- | --- |
| Squat (Ex6) | 268 (92) | 0.789 | 0.584 | 0.567 |
| Lunge (Ex5) | 200 (108) | 0.847 | 0.645 | 0.688 |
| Leg abduction (Ex4) | 306 (158) | 0.675 | 0.537 | 0.510 |

  AUC gain of personal DTW, 95% CI from resampling subjects: vs depth threshold +0.22 (0.04 to 0.38) squat, +0.16 (0.02 to 0.34) lunge, +0.17 (0.09 to 0.24) leg abduction; vs universal template +0.21 (-0.01 to 0.43) squat, +0.20 (-0.01 to 0.44) lunge, +0.14 (0.09 to 0.19) leg abduction. Validation-only squat (2 subjects, 18 incorrect): personal 0.81 vs template 0.83 vs threshold 0.52.
- **Caveats:** Mocap ground truth, so this is the method's upper bound before pose-estimation noise. Each rep appears once per camera, so reps are not independent; CIs resample subjects. The reference comes from the same session, which is easier than a clinic-to-home gap. Errors were performed deliberately by healthy adults. In the declared view alone the gain is smaller (squat side view 0.77 vs 0.65 vs 0.61) and for lunge the depth threshold wins in side view (0.82 vs 0.70); half-profile views separate errors best, which echoes REHAB26-ViewAngles.
- **Next:** Repeat with MediaPipe angles once `angle_eval.py` has run locally; add a multi-view or half-profile option to the setup wizard; record the reference in a separate session in our own volunteer study.

## 2026-10-28 — Pack, reference, gate and full-frame angle harness (synthetic tests)

- **Question:** Can the lower-limb packs, DTW reference comparison and calibrated gate be measured end to end on REHAB24-6?
- **Change:** Added `rules/packs/` (schema + squat, lunge, leg-abduction packs, all provisional with placeholders), `ml/qawam_ml/packs.py`, `reference.py` (DTW), `selective.py` (risk-coverage + Learn-then-Test calibration), and `ml/eval/angle_eval.py`, which runs MediaPipe in VIDEO mode on **every frame** of every `gt_quality` rep (earlier spikes sampled five frames per rep) and writes `frames.csv`, `reps.csv`, `summary.md` and `summary.json` under ignored `data/derived/angle-eval/`.
- **Data:** Synthetic only: a generated squat skeleton, generated videos and a fake landmarker. 50 Python tests pass, including a check that the calibrated gate keeps the false-cue rate <= alpha on fresh synthetic data in at least 90% of 200 trials, and that the harness refuses the sealed test split.
- **Command (to run on the laptop):** `py -3.14 ml\eval\angle_eval.py --exercises 6 --dataset-root C:\Users\eyada\Grad_1\data\raw\rehab24-6 --model C:\Users\eyada\Grad_1\data\derived\models\pose_landmarker_lite.task`
- **Caveat:** No REHAB24-6 number is reported in this entry; results land in the next entry after the local run. Ground truth is the dataset's 2D projection, so results are 2D angle agreement, not clinical accuracy.
- **Next:** Run Ex6 with the Lite model, then Ex4–Ex6, then the Full model for comparison; freeze the baseline in `docs/metrics.md`.

## 2026-10-25 — Manual count comparison for local video tests

- **Question:** Can a user quantify the experimental counter's difference from their own observed count on a short clip?
- **Change:** Added an optional non-negative whole-number reference count. At clip end, the unsaved local summary shows detector count, user-entered count, absolute difference, and clip duration. Invalid fractional/negative counts are rejected; leaving the field blank omits the comparison. No data is saved or transmitted.
- **How to test:** Before playing a clip, enter the number of complete arm-raise-and-return cycles you observe. Choose auto or one arm, start analysis, and let the clip end. Compare the two counts, then repeat with a front-facing and side-facing clip. Replay clears the summary.
- **Data:** Synthetic input validation tests only; no user or dataset video was accessed.
- **Caveat / UNVERIFIED:** The user-entered count is an informal reference, not expert annotation. This comparison does not prove accuracy or suitability and must not guide treatment.
- **Next:** Use the error difference to spot which view is less reliable; if repeated results disagree, keep the side-view limitation explicit and seek labeled, authorized clips before tuning thresholds.

## 2026-10-25 — Selectable arm for the experimental counter

- **Question:** Can the user select the arm that is most visible when the automatic side choice is unreliable?
- **Change:** Added automatic, person-left, and person-right selections. A manually selected side is not replaced by the opposite side when it becomes unclear; the counter abstains instead. Changing the selection resets the count and current cycle so counts from different sides are not mixed.
- **How to test:** Select a video, choose the clearer arm before starting playback, then compare against automatic. Changing sides should reset the visible count to zero.
- **Data:** Synthetic unit tests only; no user or dataset video was accessed.
- **Caveat / UNVERIFIED:** Selection cannot recover an arm hidden by the torso or correct a poor 2D angle. The anatomical interpretation of MediaPipe's left/right labels may also depend on view/mirroring.
- **Next:** Use the side selection and live diagnostics on your next front/side comparison, and report whether a selected side improves or worsens the observed count.

## 2026-10-24 — On-device end-of-clip summary

- **Question:** Can a user review what the experimental counter detected after a full clip without introducing server storage or presenting it as a clinical session record?
- **Change:** At natural video end, show the actually detected complete-repetition count and clip duration. The summary remains only in page memory and is labeled experimental, unsaved, and not a medical record. A replay button restarts the clip and clears the summary when playback resumes.
- **How to test:** Load a short clip, start analysis, let it finish, review the count/duration, then choose **إعادة الفيديو** and confirm the summary clears while the counter restarts.
- **Data:** No user or dataset video was processed during implementation. A generated browser clip exercised the `ended` handler and displayed an in-page 0-count/duration summary; duration formatting and invalid-input handling are covered by unit tests.
- **Caveat / UNVERIFIED:** This is only a local UI summary. It does not verify the repetition count, save a session, or establish exercise validity.
- **Next:** Compare summary count with manually observed repetitions on user-selected non-sensitive clips; keep the result explicitly experimental.

## 2026-10-24 — Live counter diagnostics for camera-view comparison

- **Question:** Can a user identify why the experimental arm counter behaves differently between frontal and side-facing recordings?
- **Change:** Added live display of selected MediaPipe side, estimated 2D arm angle, minimum visibility among the shoulder/wrist/hip points, and counter phase. The counter now keeps tracking the selected side while its three landmarks remain usable, rather than switching sides whenever the other side's visibility briefly rises.
- **How to test:** Select the same short clip or comparable clips of one arm raise, run once facing the camera and once side-on, and compare angle, visibility, phase, skeleton alignment, and final count. Begin with arm down, raise overhead, then return down.
- **Data:** No video was accessed or processed during this change. A synthetic unit test verifies the side lock, diagnostic values, and cycle logic.
- **Caveat / UNVERIFIED:** The readouts expose the algorithm's inputs; they do not establish that the estimated angle, visibility, side label, or rep count is correct. A side view can compress the relevant movement in 2D and produce a plausible-looking but misleading value.
- **Next:** Use the comparison to localize the failure (landmark drift/visibility, side selection, or angle thresholds) before deciding whether to adjust the heuristic or limit supported views.

## 2026-10-24 — Portrait-video pose-overlay alignment

- **Question:** Does the skeleton overlay align with the visible video when a portrait recording is displayed in a wide page?
- **Evidence:** User screenshots showed pose lines extending into the side margins while the recorded person remained centered in a portrait frame. The previous overlay canvas covered the full-width player, stretching normalized landmark x-coordinates across the letterboxed area.
- **Change:** The video and canvas now share a fit-content frame centered inside the player, preserving the recording's intrinsic aspect ratio. Added visible disclosure that side views/occlusion can lower landmark and count reliability.
- **Data:** No user video was accessed or copied. Browser geometry will be checked using a generated portrait clip.
- **Caveat / UNVERIFIED:** Fixing render alignment does not improve MediaPipe's pose estimate or establish counter accuracy for side-facing movement.
- **Next:** Re-test the same clip and confirm the skeleton stays on the person. If points are aligned but jump or move to the wrong limbs, investigate pose visibility/orientation and compare frame-by-frame counts before adjusting thresholds.

## 2026-10-24 — Local video pose-landmark overlay

- **Question:** Can a real browser feature accept user-selected video and display pose landmarks without transmitting the clip?
- **Setup:** Added MediaPipe Tasks Vision 1.1.1 to the web app. The user selects a local video no longer than two minutes; after explicit start, the browser loads the Lite model and WASM runtime from the documented public endpoints, runs video-mode inference locally on playback frames, and draws the 33-point pose skeleton over the preview. Model/network failures appear as errors; the video object URL is revoked when replaced/unmounted.
- **Command:** `npm run dev:demo`; select a short video; click **بدء تحليل الوضعية**; play it.
- **Data:** No repository/dataset videos were processed during implementation. A generated 1-second stick-figure clip was used only to smoke-test browser model initialization and inference.
- **Result:** Production build and type/test checks pass. In-browser MediaPipe initialization and inference completed; the synthetic drawing correctly followed the no-pose result path. Tracking on an actual person/exercise clip still needs user verification because no authorized exercise video was available for this feature.
- **Caveats / UNVERIFIED at this initial overlay step:** Browser camera is not used. Video stays in browser memory, but public MediaPipe WASM/model files are downloaded from jsDelivr/Google when analysis starts. At this point it was a visualization only; the later experimental counter is separately documented below. Model inference accuracy is unmeasured here.
- **Next:** User can test with a non-sensitive short clip; inspect whether landmarks track the body. Then establish dataset joint semantics and frame alignment before connecting pose joints to exercise analysis.

## 2026-10-24 — Experimental browser arm-raise counter

- **Question:** Can the real browser pose stream drive a visible, testable repetition-count flow before the exercise mapping and thresholds are validated?
- **Setup:** Connected MediaPipe Pose Landmarker Lite's standard left/right shoulder, wrist, and hip indices to a 2D arm-elevation estimate. The clearer side is used when all three landmarks have visibility ≥0.5. The counter recognizes lowered (≤45°) → raised (≥120°) → lowered as one completed cycle. Rewind resets the current cycle; unclear landmarks break a partial cycle. A displayed target of 8 is only a test target and is never substituted for the measured count.
- **Command:** `npm run dev:demo`; select a non-sensitive video, click **بدء تحليل الوضعية**, and play it. For a manual counter check, use a clip with a clearly visible person completing arm raises from lowered to overhead and back.
- **Data:** No new dataset or raw files used. Synthetic coordinates test angle geometry, full-cycle counting, visibility abstention, and avoiding counts when a recording begins raised.
- **Result:** The UI exposes the current count and the mapping, angle bounds, visibility cutoff, and 8-repetition test target. It prominently states that they are unreviewed/unvalidated, the count may be wrong, and it is not a treatment target or form assessment.
- **Caveats / UNVERIFIED:** The simple 2D angle depends on camera orientation and occlusion. MediaPipe's generic joint indices are not a verified REHAB24-6 joint correspondence. The cutoff and angle bounds are engineering assumptions; no rep-count accuracy, clinical validity, or exercise suitability is claimed.
- **Next:** Compare the counter with manually labeled complete cycles in authorized non-test recordings across views; adjust or reject the heuristic based on measured errors. Keep validation and sealed test governance intact.

## 2026-10-24 — Interactive Arabic text-normalization test

- **Question:** Can a user verify the Arabic text-normalization and lexicon/model OR behavior without entering health information or using medical terms?
- **Setup:** Added a UI-only text box with a harmless test phrase (`كلمة اختبار`), a synthetic lexicon term, and an optional simulated positive model checkbox. Results are computed in page memory and are not persisted or transmitted.
- **Command:** `npm run dev:demo`; enter `كلمة اختبَار` then choose **اختبر العبارة المصطنعة**. Optionally enter an unrelated phrase, enable the simulated model flag, and rerun.
- **Data:** Test phrase and synthetic term only. No actual health notes or red-flag vocabulary.
- **Result:** Matching phrase shows `ESCALATE_FOR_REVIEW` / `LEXICON_FLAG`; model toggle adds `MODEL_FLAG`. Non-match explicitly warns that it is not evidence of safety.
- **Caveats / UNVERIFIED:** This does not validate Arabic clinical vocabulary, red-flag recall, or patient safety. Do not enter personal or health data.
- **Next:** Use only reviewed terms and a qualifiedly reviewed escalation flow before building a real pain check-in.

## 2026-10-24 — Interactive synthetic pipeline demonstration

- **Question:** Can a user verify the browser angle pipeline behavior without uploading a video or using a model?
- **Setup:** Added a button that runs a deterministic fabricated 2D sequence through the actual TypeScript angle/repetition pipeline. It includes a low-visibility frame; the UI shows per-frame status, angle, count, and reason code.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`; `npm -w web run build`.
- **Data:** Generated synthetic coordinates and visibility only; all temporary state remains in the browser component memory.
- **Result:** UI test asserts that the low-visibility frame returns `CANNOT_ASSESS`, reports its reason code, and the final count remains two complete synthetic cycles.
- **Browser smoke check:** Opened the page, clicked **شغّل المثال المصطنع**, and confirmed the rendered output shows two cycles, frame 5 as `CANNOT_ASSESS` with `LOW_REQUIRED_LANDMARK_VISIBILITY`, and no count increase at the gap. The first live check found the Vite 7 / Vite 8 plugin mismatch; aligning web Vite to the workspace's Vite 8 toolchain restored the dev server and page rendering.
- **Run-path check:** `localhost:5173` was occupied by a different checkout, and `localhost:5174` by this worktree's already-running preview. The attached VS Code recording shows the command entered as `run npm run dev:demo`, which PowerShell rejects because `run` is not a command; it also shows the generic dev command. Updated `dev:demo` to let Vite automatically select the next free port and clarified that users should open the URL printed in the terminal.
- **Caveats / UNVERIFIED:** This verifies software behavior only. Synthetic thresholds are test parameters, not exercise or clinical values; no camera or user data is read, uploaded, or stored.
- **Next:** Replace the demonstration only after authoritative mapping/alignment evidence and model integration are available.

## 2026-10-24 — Configurable pain-text escalation primitive

- **Question:** Can the core lexicon-OR-model safety invariant be tested without inventing or deploying a medical vocabulary?
- **Setup:** Added Arabic normalization for diacritics, tatweel, alef/ya variants, and Arabic/Persian digits. The pure evaluator accepts only caller-configured terms, escalates any exact whole-phrase lexicon hit, and lets an optional model flag add escalation but never suppress a lexicon result. Empty text and missing lexicon configuration abstain.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`.
- **Data:** Synthetic phrases and a test-only flag term; no clinical lexicon, patient text, or dataset used.
- **Result:** Tests cover normalization, lexicon and model OR semantics, Arabic clitic matching, whole-token boundaries, abstention, and malformed lexicon entries.
- **Caveats / UNVERIFIED:** No reviewed Egyptian-dialect lexicon, clinician-reviewed red-flag term set, user input, model, escalation notification, or care pathway is implemented. A non-match is not evidence of safety.
- **Next:** Have a qualified reviewer define/verify the language and escalation protocol before configuring production-like terms or exposing this to users.

## 2026-10-24 — Browser angle-to-repetition pipeline

- **Question:** Can the UI runtime compose capture gating, in-plane angle calculation, causal smoothing, and repetition-state logic without relying on an unverified model mapping?
- **Setup:** Added a pure TypeScript pipeline requiring caller-supplied landmark names, visibility cutoff, smoothing window, and low/high repetition bounds. It returns per-frame angles/status and a cumulative count, abstains when required observations or angle geometry are unusable, and clears smoothing/partial cycles on gaps.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`; `npm -w web run build`.
- **Data:** Synthetic 2D points and visibility scores only; no dataset or raw data used.
- **Result:** Tests cover angle geometry, low-high-low cycle counting, causal smoothing, missing visibility, undefined angles, reset, and invalid configuration.
- **Caveats / UNVERIFIED:** This is generic technical behavior, not a validated exercise detector; no MediaPipe connection, anatomical mapping, thresholds, coaching rules, or UI integration were added.
- **Next:** Obtain authoritative joint semantics and frame alignment before configuring a real exercise or camera pipeline.

## 2026-10-24 — Browser capture gate connected to rule evaluation

- **Question:** Can the browser rule evaluator consume the same explicit fail-closed visibility decision used by the Python analysis primitives?
- **Setup:** Added a TypeScript required-landmark visibility gate with caller-supplied names and cutoff, missing/low-visibility reason codes, and input validation. Rule evaluation now receives the gate result directly and refuses cues when capture is not ready.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`; `npm -w web run build`.
- **Data:** Synthetic landmark visibility and rule metrics only; no dataset or raw data used.
- **Result:** Tests cover passing/missing/low-visibility inputs, invalid configuration, and the gate-to-rule abstention path.
- **Caveats / UNVERIFIED:** The threshold and required landmarks must be supplied by a future caller; no MediaPipe output, exercise mapping, UI state, or clinical rule is connected.
- **Next:** Obtain authoritative landmark correspondence and frame alignment before integrating browser pose output.

## 2026-10-24 — Configurable deterministic rule evaluator

- **Question:** Can exercise rule evaluation be implemented without inventing exercise thresholds or claiming clinician approval?
- **Setup:** Added a pure TypeScript evaluator that requires caller-provided rules and metrics, stops on `CANNOT_ASSESS` or missing metrics, reports matching rule IDs/versions/provenance, and flags provisional matches for the prototype warning. It rejects duplicate active rule IDs and approved rules without clinician provenance, a non-placeholder approver, and a timestamp.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`.
- **Data:** Synthetic test metrics and rules only; no dataset or raw data used.
- **Result:** Tests cover matching/provenance, capture refusal, missing metric refusal, no configured rule, fake approval rejection, and duplicate active versions.
- **Caveats / UNVERIFIED:** No exercise-specific rule exists, no clinical threshold was selected, and the evaluator is not wired to pose inference or the UI. A non-placeholder approver string is not proof of a real clinician's identity or approval.
- **Next:** Obtain authoritative landmark correspondence and resolve frame alignment before configuring exercise rules or exposing evaluator output.

## 2026-10-24 — Interactive simulated session outcomes

- **Question:** Can the UI demonstrate both a completed-session summary and safe abstention while the real pose pipeline remains unverified?
- **Setup:** Added a two-scenario selector. The default is simulated `CANNOT_ASSESS`; it shows a missing-landmark reason code and no rep count. A separate explicit button reveals the synthetic completed-session summary. Both states say no video was analyzed and remain visibly simulated.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`; `npm -w web run build`.
- **Data:** Static synthetic UI cases only; no video or dataset data.
- **Result:** Component tests exercise switching in both directions and assert no repetition count appears in the abstention state.
- **Caveats / UNVERIFIED:** This is a UI mock, not model inference or a validated confidence gate. The example reason code is illustrative and is not triggered by camera output.
- **Next:** Replace scenarios with actual session results only after resolving landmark mapping/alignment and integrating pose inference with the technical `cannot_assess` pipeline.

## 2026-10-24 — Simulated session-summary UI and REHAB24-6 model comparison

- **Question:** Can the patient-facing rep/session summary be prototyped safely while the real pose pipeline is blocked, and can Qawam accuracy be compared with the REHAB24-6 study?
- **Setup:** Added a static mock summary with simulated rep count/duration, synthetic movement description, and explicit no-video/no-form-assessment copy. Reviewed Zenodo 13305826 and the associated 2024 paper metadata/abstract access.
- **Command:** `npm test`; `npm run typecheck`; `npm run lint`; `npm run format:check`; `npm -w web run build`.
- **Data:** Static synthetic UI values only; Zenodo record and publication metadata. No dataset files downloaded or processed.
- **Result:** UI test asserts that summary values are marked simulated and that no video was analyzed. Zenodo describes ground-truth data, not one model or aggregate accuracy score. The associated paper's accessible excerpt says MediaPipe Pose had the lowest 3D position error in general, but exact tested variant/numeric comparisons were not verifiable from the full text. Qawam reports normalized 2D pixel error with Lite on a limited sample; no direct winner/comparable accuracy claim is supported.
- **Caveats / UNVERIFIED:** Current browser Lite wiring is not independently verified in this checkout. Qawam's 26-joint-to-MediaPipe mapping remains unresolved; metrics differ in dimension/definition. The session card is not inference output.
- **Next:** Resolve landmark semantics, integrate real capture/inference for one scoped exercise, and evaluate rep-count accuracy on permitted training data before replacing the mock.

## 2026-10-24 — Synthetic angle-to-repetition pipeline

- **Question:** Can the generic capture gate, angle, smoothing, and repetition logic be composed and tested together without relying on an unverified anatomical mapping?
- **Setup:** Added `AngleRepPipeline`, requiring callers to supply required landmark names, a 3-point angle tuple, visibility cutoff, smoothing window, and low/high repetition bounds. A missing/low-visibility landmark or undefined angle returns `CANNOT_ASSESS`; such gaps clear smoothing history and break partial rep cycles.
- **Command:** `py -3.14 -m pytest tests/python/test_angle_pipeline.py`.
- **Data:** Synthetic coordinates/angles and visibility values only; no raw, validation, or test data used.
- **Result:** Synthetic integration tests cover computed angles and completed cycles, smoothing, low-visibility and missing-coordinate refusal, undefined geometry, cycle interruption, reset, and invalid mapping configuration.
- **Caveats / UNVERIFIED:** This proves component wiring only. It does not validate MediaPipe inference, landmark correspondence, threshold values, rep accuracy, clinical safety, or user experience. No app behavior or exercise-specific config was changed.
- **Next:** Obtain authoritative joint semantics or expert confirmation, then wire this pipeline to an explicitly scoped pose source and evaluate on authorized training data before any separate validation.

## 2026-10-24 — Configurable capture-visibility gate

- **Question:** Can Qawam explicitly refuse analysis when configured required landmarks are missing or below a supplied visibility cutoff, without guessing which joints or cutoff are appropriate?
- **Setup:** Added `assess_capture_quality`, a pure helper that requires a non-empty unique landmark list and an explicit [0, 1] visibility cutoff. It returns `CANNOT_ASSESS` with stable reason codes for missing/low-visibility required landmarks, or `READY_FOR_ANALYSIS` when all pass. Invalid inputs raise `ValueError`.
- **Command:** `py -3.14 -m pytest tests/python/test_capture_quality.py`.
- **Data:** Synthetic visibility dictionaries only; no raw data, validation rows, split manifest, or test data read.
- **Result:** Tests cover passing values, equality at the caller cutoff, missing and `None` values, low visibility, multiple reason codes, and invalid configuration/input. No default cutoff or anatomical landmark mapping was added.
- **Caveats / UNVERIFIED:** This helper does not inspect images or model output, is not wired into the app, and does not establish a clinically meaningful threshold or safe capture. `READY_FOR_ANALYSIS` is a technical capture gate only, not approval to provide exercise advice.
- **Next:** Obtain authoritative joint semantics or expert confirmation, then select and validate required landmarks/cutoff with documented provenance before integrating capture gating into the browser.

## 2026-10-24 — Arabic-first first-screen prototype disclaimer

- **Question:** Can the project clearly communicate its educational/non-clinical status before any future demo results are shown?
- **Setup:** Replaced the web placeholder with a minimal React/Vite entry page. Added a prominent accessible alert in Arabic and English stating that the prototype is not clinically approved and any demo decisions/results are simulated, not clinician-provided or approved. Updated safety documentation and the decision log.
- **Command:** `npm run test:web`; `npm run typecheck`; `npm -w web run build`.
- **Data:** Static copy only; no clinical rules, medical decisions, external data, or patient data.
- **Result:** First render carries `lang="ar"` and `dir="rtl"`; notice is visible in both languages and marked with `role="alert"`. No fabricated clinician judgments or approval were created.
- **Caveats / UNVERIFIED:** This static disclaimer is not a substitute for a per-rule provisional banner, `cannot_assess`, clinician governance, or real clinical review. A demo UI using synthetic cases must label each result individually as simulated.
- **Next:** After obtaining source-authored joint semantics or expert confirmation, build one bounded exercise flow; until then, do not display guessed form advice as a doctor's decision.

## 2026-10-24 — Configurable repetition-counter primitive

- **Question:** Can repetition-cycle logic be implemented without selecting an unverified joint mapping or clinical threshold?
- **Setup:** Added a stateful low/high hysteresis counter whose two thresholds must be supplied by the caller. It requires observing the low phase, then the high phase, then a return to low before incrementing; missing (`None`) observations leave state unchanged.
- **Command:** `py -3.14 -m pytest tests/python/test_repetitions.py`.
- **Data:** Synthetic angle values only; no raw data, validation rows, split manifest, or test data read.
- **Result:** Counter and tests cover complete cycles, hysteresis/repeated samples, missing observations, reset behavior, threshold validation, and invalid observations. No exercise-specific threshold defaults or joint IDs were added.
- **Caveats / UNVERIFIED:** The state machine is a generic signal primitive, not a validated rep detector. Threshold selection, smoothing window, angle triplet, capture-quality gating, and false/missed-repetition performance require exercise-specific review and evaluation.
- **Next:** Obtain authoritative joint semantics or expert confirmation; then evaluate the integrated angle/smoothing/counter sequence on authorized training data before separate validation.

## 2026-10-24 — Causal moving-average primitive

- **Question:** Can the next signal-processing primitive be implemented without choosing an unverified joint mapping, exercise, or clinical cutoff?
- **Setup:** Added a pure trailing moving average with caller-specified window size. It preserves input length, uses available prior samples during warm-up, and never reads future samples.
- **Command:** `py -3.14 -m pytest tests/python/test_smoothing.py`.
- **Data:** Synthetic numeric sequences only; no raw data, validation rows, split manifest, or test data read.
- **Result:** The primitive is implemented with explicit validation for positive integer windows and finite numeric samples. Synthetic tests cover causal behavior, warm-up, empty input, invalid values, and large finite values.
- **Caveats / UNVERIFIED:** This utility does not establish an appropriate smoothing window for any exercise, sampling rate, or clinical use. It is not wired into the app or an angle pipeline.
- **Next:** Obtain source-authored joint semantics or expert confirmation; then choose and evaluate the angle input and window on authorized training data.

## 2026-10-24 — Generic 2D angle primitive and source-record check

- **Question:** What is the safest useful next implementation step while the REHAB24-6-to-MediaPipe joint mapping remains unresolved?
- **Setup:** Checked the primary REHAB24-6 Zenodo record and existing project docs. The record describes OptiTrack-derived 26-joint ground truth, nominally synchronized 30 FPS cameras, and 2D coordinates projected with a simplified pinhole model, but does not specify correspondence to MediaPipe's 33 landmarks. Added a pure angle-at-vertex helper that accepts points rather than joint IDs, with synthetic tests for geometry, invariance, undefined degenerate angles, and invalid inputs.
- **Command:** `py -3.14 -m pytest tests/python/test_angles.py`.
- **Data:** Documentation/source metadata and synthetic points only. No raw data, validation rows, split manifest, or test data read.
- **Result:** `qawam_ml.angles.angle_degrees` returns the smaller 2D in-plane angle in degrees, and returns `None` when either arm has zero length. Invalid coordinate shapes, nonnumeric values, and non-finite coordinates raise `ValueError`. No anatomical mapping, clinical cutoff, or app behavior added.
- **Caveats / UNVERIFIED:** Unit tests establish geometry behavior only; they do not establish a joint triplet, camera suitability, angle accuracy, or clinical relevance. PM_039/PM_101 mapping comparisons remain a small exploratory train-only sample. PM_101 video/joint row-count mismatch (1307 vs 1308) leaves full-clip synchronization unresolved.
- **Next:** Obtain a source-authored joint mapping or expert confirmation; then use verified point triplets for train-only angle error and separately validate before any coaching use.

## 2026-10-24 — PM_101 Camera18 cross-recording correspondence probe

- **Question:** Does the same candidate 26-joint correspondence remain plausible on a second authorized Camera18 train recording?
- **Setup:** Extended the hard-scoped MediaPipe Lite overlay script to process the three approved PM_101 frames and summarize candidate distances per clip/view and combined. Inspected only the PM_101 Camera18 video and matching 30 FPS joint array, frames 34–36.
- **Command:** `py -3.14 ml/eval/overlay_camera18_train.py`.
- **Data:** Only `data/raw/rehab24-6/Ex1/PM_101-Camera18-30fps-transposed.mp4` and `data/raw/rehab24-6/Ex1/PM_101-c18-30fps.npy`, authorized frames 34–36, plus the previously authorized PM_039 pair/frames for the cross-recording aggregate and official Lite model. PM_101 is subject 6, Ex1, Camera18 half-profile per train-only export. No other raw files, validation data, split manifest, or test data read.
- **Result:** PM_101 mean normalized distance across 36 point/frame comparisons: documented hypothesis 1.58%; adjacent arm-joint shift 4.21%; side-swapped hypothesis 10.49%. Combined PM_039+PM_101 sample across 108 comparisons: 1.80%, 3.85%, and 7.14%, respectively. Generated PM_101 overlays at frames 34–36 under ignored `data/derived/overlay/`.
- **Caveats / UNVERIFIED:** PM_101 video has 1307 frames and its `.npy` has 1308 rows; sampled frames are same-index and visually plausible, but full-clip synchronization remains UNVERIFIED. Three neighboring frames from one PM_101 clip do not establish anatomical mapping or clinical performance. The existing candidate remains UNVERIFIED pending authoritative joint definitions and broader checks. No app mapping or coaching behavior changed.
- **Next:** Verify the REHAB24-6 skeleton semantics from an authoritative source; do not begin angle/coaching code with an assumed mapping.

## 2026-10-24 — PM_101 cross-clip check blocked on authorized files

- **Question:** Can the MediaPipe Lite candidate correspondence be checked on a second authorized Camera18 train recording?
- **Setup:** Checked only the two specifically authorized PM_101 paths in this worktree. Both are absent. Did not search the attached folder or other raw-data locations.
- **Command:** `Test-Path` on the two authorized paths only.
- **Data:** Expected pair: `data/raw/rehab24-6/Ex1/PM_101-Camera18-30fps-transposed.mp4` and `data/raw/rehab24-6/Ex1/PM_101-c18-30fps.npy`; planned zero-based frames 34–36, subject 6, train split as identified in the supplied train-only derived export.
- **Result:** Cross-recording inference was not run because both exact files are missing. Roadmap now marks confidence/coverage and the one-recording PM_039 overlay as completed, and orders PM_101 cross-clip comparison before joint-semantics verification and angle baselines.
- **Caveats / UNVERIFIED:** No evidence from PM_101 has been observed; PM_039 candidate mapping scores are limited to one person/recording. No other raw files or test split were accessed.
- **Next:** Copy only the two already-authorized PM_101 files into the exact paths above, then run `py -3.14 ml/eval/overlay_camera18_train.py` after updating the script's sample target for that one authorized pair.

## 2026-10-24 — PM_039 Camera18 MediaPipe correspondence probe

- **Question:** Does MediaPipe Pose Landmarker Lite output on the authorized train clip support the existing candidate 26-joint mapping, an adjacent-arm-joint shift, or a left/right swap?
- **Setup:** Installed the pinned MediaPipe 1.1.1 package and downloaded the official `pose_landmarker_lite.task` into ignored `data/derived/overlay/`. Extended the hard-scoped overlay script to run IMAGE-mode inference on frames 94–96 (profile) and 2539–2541 (half-profile) of the PM_039 recording. Compared the same 12 candidate GT↔MediaPipe point pairs per frame using Euclidean distance normalized by image diagonal. No automatic mapping selection or app behavior change.
- **Command:** `py -3.14 -m pip install mediapipe==1.1.1`; download the official task model to `data/derived/overlay/pose_landmarker_lite.task`; `py -3.14 ml/eval/overlay_camera18_train.py`.
- **Data:** Only the previously authorized `data/raw/rehab24-6/Ex1/PM_039-Camera18-30fps-transposed.mp4` and matching `PM_039-c18-30fps.npy`, zero-based frames 94–96 and 2539–2541, plus the official Lite task model. The sampled indices are train frames from subject 5 (PM_039) as confirmed in the supplied train export. No other raw files, split manifest, validation files, or test data read.
- **Result:** Mean candidate normalized distance over 72 point/frame comparisons: documented hypothesis 1.90%; adjacent arm-joint shift 3.67%; left/right-swapped hypothesis 5.46%. By view, the documented mapping scores 2.40% on profile and 1.41% on half-profile. Comparison overlays regenerated in ignored `data/derived/overlay/`.
- **Caveats / UNVERIFIED:** All frames remain from one clip/person, and movement is limited; profile bilateral landmarks overlap and are partly occluded. No mapping fix was justified; 26-joint-to-MediaPipe mapping remains UNVERIFIED. Runtime emitted a MediaPipe projection warning; coordinates are treated as exploratory image-space output only.
- **Next:** Run the cross-clip check on the already authorized PM_101 Camera18 half-profile train sample at frames 34–36 after its matching files are supplied: `data/raw/rehab24-6/Ex1/PM_101-Camera18-30fps-transposed.mp4` and `data/raw/rehab24-6/Ex1/PM_101-c18-30fps.npy`. These files are absent from this worktree so no PM_101 inference has been run.

## 2026-10-23 — Camera18 PM_039 same-index overlay

- **Question:** Do the authorized Camera18 PM_039 train video and 30 FPS joint sequence visually support same-index alignment and portrait coordinate orientation?
- **Setup:** Added `ml/eval/overlay_camera18_train.py`, hard-scoped to the named PM_039 Camera18 video/joint pair and zero-based frames 94–96. It checks video/joint frame-count equality, expected 1080×1920 dimensions, array shape, and finite coordinates. The overlay renders the 26 named ground-truth joints with hierarchy links; links are visualization aids, not a MediaPipe mapping.
- **Command:** `py -3.14 -m pip install opencv-python==5.0.0.93`; `py -3.14 ml/eval/overlay_camera18_train.py`.
- **Data:** Only `data/raw/rehab24-6/Ex1/PM_039-Camera18-30fps-transposed.mp4` and `data/raw/rehab24-6/Ex1/PM_039-c18-30fps.npy`, both user-authorized train assets. Video: 3803 frames, 30 FPS, 1080×1920. Joint array: `(3803, 26, 2)`. No other raw files, split manifest, or test data accessed.
- **Result:** Frames 94, 95, and 96 visually place the same-index ground-truth coordinates over the person's head/trunk/limbs/feet in the displayed portrait frame. For this recording, the evidence supports same-index alignment and x/y orientation without swapping. PNG outputs are under ignored `data/derived/overlay/`.
- **Caveats / UNVERIFIED:** Three adjacent frames from one recording do not establish dataset-wide origin, synchronization for other recordings, or a 26-joint-to-MediaPipe landmark mapping. The subject is mostly stationary across these neighboring frames, so this is a bounded visual plausibility check, not a motion-based synchronization validation.
- **Next:** Verify the dataset joint definitions against any MediaPipe mapping used by the application before angle baselines; do not infer that mapping from this overlay.

## 2026-10-23 — Camera18 coordinate-order diagnostic

- **Question:** Do the supplied derived frame exports support the Camera18 coordinate-order component of the alignment check?
- **Setup:** Extended the CSV-only report to compare direct and coordinate-swapped normalized errors by split, camera, and view. No images or arrays were loaded.
- **Command:** `py -3.14 ml/eval/summarize_view_robustness.py`; `py -3.14 -m pytest tests/python`.
- **Data:** The same supplied derived train and validation CSVs only (1,015 train and 300 validation frames). No raw video, `.npy`, split manifest, or test data read.
- **Result:** Direct mean error is below swapped mean error in every camera/view stratum. Camera18 train direct vs swapped mean: half-profile 1.42% vs 10.47%, profile 2.74% vs 5.76%. Validation: half-profile 0.97% vs 9.23%, profile 1.54% vs 5.16%. Report regenerated at `docs/eval-confidence-coverage.md`.
- **Caveats / UNVERIFIED:** The exported comparison only tests component swapping. It does not visually verify orientation, origin, frame synchronization, or joint mapping. The required train overlay assets were not supplied in this derived-only set.
- **Next:** Run a visual overlay for specifically authorized train Camera18 video and 30 FPS ground-truth joint files; validate one frame plus neighboring frames before computing angles.

## 2026-10-23 — Reproducible confidence and view-robustness summary

- **Question:** Can the supplied train/validation visibility and normalized keypoint-error results be reproduced and stratified by exercise and view?
- **Setup:** Added a stdlib-only CSV analysis CLI and synthetic tests. It accepts only rows explicitly labeled as the expected `train` or `validation` split, groups by exercise × camera × view, and reports pose-detection coverage, mean visibility, direct normalized error mean/p90, plus descriptive visibility-threshold coverage and conditional error. Thresholds are descriptive and not app gates.
- **Command:** `py -3.14 ml/eval/summarize_view_robustness.py`; `py -3.14 -m pytest tests/python/test_view_robustness.py`.
- **Data:** Supplied `data/processed/model-evaluation/train_view_robustness.csv` (1,015 sampled frames, subjects 3/5/6/8) and `validation_view_robustness.csv` (300 frames, subject 4). No raw data, split manifest, or test data read.
- **Result:** Generated `docs/eval-confidence-coverage.md`. Train/validation coverage at visibility >=0.70 was 94.8%/91.7%, with conditional mean error 1.54%/0.87% and nearest-rank p90 2.15%/1.16%. At >=0.80, coverage was 86.4%/80.7%, conditional mean error 1.53%/0.88% and p90 2.15%/1.19%. All sampled Ex1 Camera18 profile frames fell below 0.70. No clinically meaningful cutoff inferred.
- **Caveats / UNVERIFIED:** The rows are sampled frames and not independent subjects/repetitions; validation uses one subject. The grouped results are descriptive, with no confidence intervals or clinical claims. Keypoint error is not exercise correctness.
- **Next:** Verify image orientation, frame alignment, and 26-joint-to-MediaPipe mapping, especially for Camera18, before computing exercise angle baselines.

## 2026-10-23 — Model comparison and evaluation roadmap

- **Question:** What is the highest-value next evaluation step, and can the reported Lite-model evidence be compared with REHAB26-ViewAngles?
- **Setup:** Documentation and workspace-artifact inventory only. Reviewed current evaluation docs and the cited arXiv v2 / Zenodo record. Did not access `data/raw/`, `ml/splits.json` contents for evaluation, or the test split.
- **Command:** none; no evaluation run.
- **Data:** No frame-level confidence/error export or other generated evaluation CSV was present in this checkout. Prior reported exploratory sample: 1,015 train frames (subjects 3/5/6/8) and 300 validation frames (subject 4); no test access reported.
- **Result:** Added `docs/model-evaluation-roadmap.md` with the supplied preliminary normalized keypoint-error and visibility/coverage results, caveats, the Lite-vs-Full and localization-vs-separability distinction, and an ordered remaining-work roadmap. The immediate reproducibility rerun is blocked until its non-raw frame-level export is available; no threshold or clinical gate was selected.
- **Caveats / UNVERIFIED:** Prior numerical summaries could not be independently reproduced or stratified by exercise/view from this checkout. REHAB26-ViewAngles' abstract reports relative separability gains (16.9% for optimal single-view vs frontal; up to 13.1% for two-view), not Qawam keypoint accuracy. No clinical significance is inferred.
- **Next:** Reproduce item 1 of `docs/model-evaluation-roadmap.md` from an existing non-raw export, keeping train, validation, and test access distinct.
## 2026-10-23 — Task 1b-H — Train/validation camera-view robustness comparison

- **Question:** Across front, half-profile, and profile views in Ex1/Ex5/Ex6, how often does MediaPipe Lite detect a pose, and how do selected 2D joints compare with projected GT?
- **Setup:** Added `view_robustness_check.py`. The existing sealed loader selects `gt_quality` independently for each camera. For each subject/exercise/camera/view group, selected the first five repetitions sorted by recording ID and repetition number; sampled five evenly spaced frames per repetition. Reported detection rate, mean visibility, and direct/swapped side-mapping mean keypoint error normalized by frame diagonal. Used Camera18 coordinates as-is. The method was fixed after train, then run once on validation.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\view_robustness_check.py`; then `.\.venv\Scripts\python.exe ml\spike\view_robustness_check.py --split validation`; checks: `.\.venv\Scripts\python.exe -m pytest tests\python`, `.\.venv\Scripts\python.exe -m py_compile ml\spike\view_robustness_check.py`, and attempted `--split test` (rejected by CLI).
- **Data:** Train: 203 repetitions, 1,015 sampled frames, subjects 3/5/6/8. Validation: 60 repetitions, 300 sampled frames, subject 4. Each split covered 12 exercise-camera-view groups (Ex1/5/6; Camera17 front/half-profile and Camera18 half-profile/profile). No test access.
- **Result:** Pose detected in 1,015/1,015 train frames and 300/300 validation frames across the selected groups. Group mean direct normalized keypoint error ranged from 0.58% to 4.10% of frame diagonal on train and 0.56% to 2.82% on validation; swapped-side errors ranged 2.23%–14.64% and 1.45%–11.40%, respectively. Python tests: 14 passed; script compiled; CLI rejected the sealed test split. Per-frame output is in ignored `data/derived/view-robustness/{train|validation}_view_robustness.csv`.
- **Caveats / UNVERIFIED:** Detection results apply only to capped `gt_quality` repetitions, five frames per rep, and this MediaPipe model; all-sampled-frame detection does not mean continuous video tracking. Validation has one subject. Joint correspondences, anatomical side mapping, Camera18 coordinate alignment, wider camera angles, phone performance, and clinical relevance remain **UNVERIFIED**. No thresholds were selected. MediaPipe emitted its non-fatal rectangular-frame projection warning.

## 2026-10-23 — Browser prototype — two-minute clip limit

- **Question:** Can the prototype accept clips up to two minutes without increasing the fixed inference sample count?
- **Setup:** Raised the duration limit from 60 to 120 seconds in playback-independent analysis validation and its Arabic UI; `sampleTimes` remains capped at 24 frames.
- **Command:** `npm run test:web`, `npm run typecheck`, `npm run build --workspace web`.
- **Data:** No video or dataset split used.
- **Result:** A two-minute clip is within the configured limit; the angle-summary path still samples at most 24 frames across the clip. The supplied REHAB24-6 sample at 126.77 seconds remains over the limit.
- **Caveats / UNVERIFIED:** The fixed 24 samples become farther apart on longer clips. This limit improves usability but does not establish that every movement phase is captured.

## 2026-10-23 — Browser prototype — live playback pose overlay

- **Question:** Does the skeleton update during playback on a short, side-facing clip, rather than staying on one sampled frame?
- **Setup:** Added a separate MediaPipe VIDEO-mode landmarker that runs locally during playback, throttled to at most one inference every 150 ms. Pausing stops the loop; seeking clears the old overlay. The existing analysis button remains a separate 24-frame IMAGE-mode pass.
- **Command:** Selected the user-supplied local clip in the browser, pressed play, and inspected the overlay at multiple playback times.
- **Data:** One 43.07-second, 678×568 clip; no dataset split used.
- **Result:** Playback inference ran without an error. A side-facing pose was drawn at about 4 and 7 seconds, was not detected at a later sampled moment, and was detected again later in the clip. The overlay therefore updates with playback but is intermittent on this clip; this does not establish accuracy or reliable tracking across camera angles.
- **Caveats / UNVERIFIED:** Only one clip and viewpoint were tried; no frontal-versus-diagonal-versus-side benchmark, frame-to-frame landmark error, or device-performance study was performed. Camera/viewpoint, lighting, distance, occlusion, and motion effects remain **UNVERIFIED**. No clinical conclusions.

## 2026-10-23 — Browser prototype — short-clip end-to-end smoke

- **Question:** Does a real short local clip complete inference, and does the pose overlay stay aligned with the displayed video?
- **Setup:** Local Vite/browser preview using one user-supplied clip (43.07 seconds, 678×568); MediaPipe Lite and WASM served locally. No dataset split used.
- **Command:** Selected the clip in the browser and pressed **حلّل المقطع**; checked the rendered video/canvas geometry and playback behavior in the browser.
- **Data:** 24 sampled frames; 13 had detected poses. The clip remained local.
- **Result:** Inference completed and showed the pose and angle summary. Visual inspection found the overlay canvas was 34 CSS pixels shorter than the video. Set the canvas to the full video-stage height and clear its pose when playback or seeking begins, avoiding a stale skeleton over a different frame. Browser geometry now reports equal video/canvas bounds.
- **Caveats / UNVERIFIED:** Pose was not present in every sampled frame, so this is an integration smoke test, not a quality or clinical evaluation. The angle values remain exploratory.

## 2026-10-23 — Browser prototype — local inference smoke test

- **Question:** Can the browser prototype load its local model, sample a video, draw the detected pose, and show the exploratory angle summary without uploading the clip?
- **Setup:** Local Vite development server and browser preview; MediaPipe Lite model and WASM served locally. Used the existing Ex1 `PM_039` Camera17 video, person 5 (train, as recorded in the earlier train-only checks).
- **Command:** Started the app with `npm run dev --workspace web`; selected the local video in the page. Its actual duration is 126.77 seconds, so the app correctly rejected it under the 60-second limit. For an inference-only smoke test, temporarily set the selected video element's reported duration to 55 seconds in browser developer tools, then removed that override; no source code or raw data was changed.
- **Data:** First 55 seconds of the named train recording; 24 sampled frames. No validation or test data.
- **Result:** Model detected a pose on 24/24 sampled frames, drew the overlay, and displayed exploratory mean elbow angles of 175° and 171°. The video remained local.
- **Caveats / UNVERIFIED:** This confirms the inference/rendering path only; the temporary duration override is not a user workflow. The README now warns that the supplied 126.77-second sample exceeds the app limit. Angle values and pose detections are not clinical results.

## 2026-10-23 — Task 1b-G — Ex1 elbow angle, Camera17 front

- **Question:** Does the frozen 2D triplet comparison behave differently on an arm exercise and a front-view camera, where left/right elbow motion is more distinct?
- **Setup:** Extended `angle_check.py` with an explicit Ex1 configuration: Camera17 front; GT triplets use the documented, still-UNVERIFIED `Left/RightArm` → shoulder, `ForeArm` → elbow, `Hand` → wrist hypothesis; MediaPipe uses its shoulder-elbow-wrist landmarks. Same five-frame sampling and side-mapping comparisons as Ex5/Ex6.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\angle_check.py --exercise 1`; after method freeze, `.\.venv\Scripts\python.exe ml\spike\angle_check.py --split validation --exercise 1`.
- **Data:** Train: 18 repetitions, 2 recordings, subjects 5 and 8, 90 frames / 180 bilateral comparisons. Validation: 10 repetitions, one recording, subject 4, 50 frames / 100 comparisons. Ex1 `gt_quality(17)`, Camera17 front. Test split not accessed.
- **Result:** Pose detected on every sampled frame. Train direct/swapped elbow-angle pooled MAE: 4.711° / 6.346°; validation: 3.498° / 10.467°. Train direct MAE by subject: person 5 4.097°, person 8 5.479°. Train frame-error p90/max: 10.510°/22.300° direct and 11.076°/24.356° swapped. CSVs saved to ignored `data/derived/angles/train_ex1_cam17_elbow_angles.csv` and `validation_ex1_cam17_elbow_angles.csv`; Python tests: 14 passed.
- **Caveats / UNVERIFIED:** Only two train subjects and one validation subject; the result suggests the direct correspondence is more consistent on these samples but does not prove anatomical laterality, broader accuracy, or clinical value. The GT joint mapping and dataset pose convention remain **UNVERIFIED**. No clinical threshold was applied.
- **Reproduction labels:** **MUST** use the exact train command only for training exploration and keep test sealed. **SHOULD** run the validation command once with the same method. **MAY** inspect the ignored CSVs; do not commit derived output.

## 2026-10-23 — Task 1b-F — Second exercise with frozen angle method

- **Question:** Does the same MediaPipe/GT knee-angle procedure work on another leg exercise in the same Camera18 profile view?
- **Setup:** Reused the unchanged five-frame sampling, GT and MediaPipe hip-knee-ankle triplets, both side mappings, and summary metrics. `angle_check.py --exercise 5` selects Ex5 rows; no thresholds or parameters were fit.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\angle_check.py --exercise 5`; then, once the train method was fixed, `.\.venv\Scripts\python.exe ml\spike\angle_check.py --split validation --exercise 5`.
- **Data:** Train: 46 repetitions, 4 recordings, subjects 3/5/6/8, 230 frames, 460 bilateral comparisons. Validation: 10 repetitions, one recording, subject 4, 50 frames, 100 comparisons. Both are Ex5 `gt_quality(18)`, Camera18 profile. Test split not accessed.
- **Result:** Pose detected on all sampled frames. Train direct/swapped pooled MAE: 9.297° / 13.327°; validation direct/swapped pooled MAE: 3.632° / 9.029°. Train direct MAE by subject: person 3 9.820°, 5 11.185°, 6 13.848°, 8 2.979°. Train frame-error p90/max: 19.992°/44.933° direct and 26.433°/43.984° swapped. CSVs saved to ignored `data/derived/angles/train_ex5_cam18_knee_angles.csv` and `validation_ex5_cam18_knee_angles.csv`; Python tests: 14 passed.
- **Caveats / UNVERIFIED:** Validation contains only one subject and cannot establish which mapping generalizes; do not select a side mapping from this result. The train subject spread and high frame-error maxima show a single pooled average hides substantial variation. This is still an exploratory, healthy-lab dataset comparison, not a clinical measurement or effectiveness claim.
- **Reproduction labels:** **MUST** use the exact train/validation commands above only after method freeze and keep test sealed. **SHOULD** review per-frame CSV values, not just the aggregate. **MAY** inspect the ignored CSV outputs; do not commit them.

## 2026-10-23 — Task 1b-E — Frozen-method validation check

- **Question:** With the training-only sampling and angle calculation unchanged, what does the held-out validation split show for Ex6 Camera18 profile?
- **Setup:** Added `--split train|validation` to `angle_check.py`; `test` is deliberately not an accepted option. Evaluated validation once after the train run, without changing frame sampling, landmarks, or angle calculations.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\angle_check.py --split validation`; `.\.venv\Scripts\python.exe -m pytest tests\python`.
- **Data:** 10 eligible validation repetitions from 1 subject (person 4), one recording, 50 sampled frames, 100 bilateral comparisons; Ex6 `gt_quality(18)`, Camera18 profile. Test split not accessed.
- **Result:** Pose detected on 50/50 frames. Direct side labels: pooled/macro repetition knee-angle MAE 4.106°, median repetition MAE 3.846°. Swapped labels: 4.411° pooled/macro MAE, median 4.282°. Output saved to ignored `data/derived/angles/validation_ex6_cam18_knee_angles.csv`; Python tests: 14 passed.
- **Caveats / UNVERIFIED:** A single validation subject is too small to establish generalization or justify a side mapping; do not select a clinical threshold from these results. Results are descriptive and were not used to modify the method. Camera18 alignment, model-weight license, rectangular-frame warning, and clinical relevance remain **UNVERIFIED**.
- **Reproduction labels:** **MUST** first freeze the method from train and keep test sealed. **SHOULD** run validation only once for this unchanged method. **MAY** inspect the ignored validation CSV; do not tune based on this tiny validation sample.

## 2026-10-23 — Task 1b-D — Multi-repetition Ex6 profile angle check

- **Question:** Does the single-repetition knee-angle result repeat across train subjects for Ex6 in the Camera18 profile view?
- **Setup:** `angle_check.py` loads only `train` + `gt_quality(18)`, keeps Ex6 rows with Camera17 orientation `front` (Camera18 view `profile`), then samples five evenly spaced frames per repetition. It reports direct and swapped side correspondence, pooled frame MAE, macro/median repetition MAE, per-repetition MAE, and pose detections. No threshold is applied.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\angle_check.py`; `.\.venv\Scripts\python.exe -m pytest tests\python`.
- **Data:** 39 repetitions, 4 recordings, 4 training subjects (3, 5, 6, 8); 195 sampled frames and 390 bilateral angle comparisons. No validation/test data.
- **Result:** Pose detected on 195/195 frames. Direct mapping: pooled and macro repetition MAE 8.243°, median repetition MAE 8.285°. Swapped mapping: pooled and macro repetition MAE 8.239°, median repetition MAE 8.232°. Direct pooled MAE by subject: person 3 7.234°, 5 6.089°, 6 8.969°, 8 10.577°. Frame-error p90/max were 14.467°/28.124° direct and 15.732°/30.329° swapped. CSV saved to ignored `data/derived/angles/train_ex6_cam18_knee_angles.csv`; Python tests: 14 passed.
- **Caveats / UNVERIFIED:** Train-only exploratory sample, not a held-out benchmark; four subjects and one exercise/view do not establish generalization. The near-identical direct/swapped aggregates confirm this profile-view angle cannot resolve side identity. Camera18 coordinate mapping, MediaPipe's rectangular-frame warning, model-weight license, and clinical relevance remain **UNVERIFIED**.
- **Reproduction labels:** **MUST** keep test sealed and run from the repo root. **SHOULD** verify the model SHA-256 and run the Python tests as in `ml/README.md`. **MAY** inspect the ignored CSV; do not commit it or other derived files.

## 2026-10-23 — Task 1b-C — Sampled Ex6 knee-angle comparison

- **Question:** On one train-only Ex6 Camera18 repetition, how close are MediaPipe and GT 2D knee angles at five frames through the rep?
- **Setup:** Same official local-only Pose Landmarker Lite model as Task 1b-B. `angle_check.py` reads the first train `gt_quality(18)` Ex6 front repetition and samples 0%, 25%, 50%, 75%, and 100% of its stored frame interval. It calculates image-plane hip-knee-ankle angles for both sides and reports direct and side-swapped correspondences.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\angle_check.py`; `.\.venv\Scripts\python.exe -m pytest tests\python`.
- **Data:** Ex6 `PM_029`, person 3, rep 1, Camera18, frames 70, 102, 135, 168, 200; `gt_quality(18)`; train only. No validation/test reads.
- **Result:** Pose detected at all five frames; per-frame CPU inference 20.0–22.3 ms. Knee-angle MAE = **5.976°** over 10 bilateral frame comparisons for both direct and swapped side mappings. CSV saved to ignored `data/derived/angles/Ex6_PM_029_rep1_cam18_knee_angles.csv`. Python tests: 14 passed.
- **Caveats / UNVERIFIED:** One repetition is a smoke test, not an accuracy benchmark. Direct and swapped aggregate errors match because this profile view has similar left/right knee angles; it cannot settle side identity. Camera18 coordinate relationship, MediaPipe's non-fatal rectangular-frame projection warning, model-weight license, and any clinical interpretation remain **UNVERIFIED**.
- **Reproduction labels:** See the complete, ordered commands under “Task 1b reproduction” in `ml/README.md`. **MUST** keep the test split sealed. **SHOULD** run pytest after changing scripts. **MAY** inspect ignored PNG/CSV outputs; do not commit raw data or derived outputs.

## 2026-10-23 — Task 1b-B — MediaPipe single-frame feasibility

- **Hypothesis:** MediaPipe Pose Landmarker can run on the selected train-only frames and produce inspectable 2D landmarks; compare six bilateral GT joint correspondences without selecting a side mapping.
- **Setup:** Windows, `.venv` Python 3.14.0, MediaPipe 1.1.1, `PoseLandmarker` IMAGE mode on CPU. Downloaded the official Lite task model to ignored `data/derived/models/pose_landmarker_lite.task` (5,777,746 bytes; SHA-256 `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`). Model weights are not committed; their specific license is **UNVERIFIED**.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\mediapipe_check.py`; `.\.venv\Scripts\python.exe -m pytest tests\python`.
- **Data:** Three single frames from the existing train-only `gt_quality` samples: Ex1 `PM_039`, person 5, frame 142, Camera17 and Camera18 (same repetition); Ex6 `PM_029`, person 3, frame 135, Camera18. Camera18 coordinates used as-is; no validation/test access.
- **Result:** One pose detected on each frame; comparison PNGs saved in ignored `data/derived/mediapipe/`. Inference times were 31.7 ms (Cam17), 22.4 ms (Ex1 Cam18), 21.8 ms (Ex6 Cam18). Mean 6-point bilateral pixel errors for direct vs swapped side labels: Ex1 Cam17 18.1 vs 209.4 px; Ex1 Cam18 71.3 vs 58.1 px; Ex6 Cam18 36.5 vs 46.3 px. Mean visibility: Cam17 left/right 0.936/0.982; Ex1 Cam18 0.954/0.472; Ex6 Cam18 0.983/0.583. Python tests: 14 passed.
- **Caveats / UNVERIFIED:** These are three frames, not a benchmark; no clinical or model-quality conclusion. The lower-error side mapping differs across cameras/exercises, so left/right and Camera18 correspondence remain **UNVERIFIED**. MediaPipe emitted a non-fatal `NORM_RECT` / `IMAGE_DIMENSIONS` projection warning on rectangular frames; impact on these coordinates is **UNVERIFIED**. CPU timings do not predict browser or phone performance.

## 2026-10-23 — Task 1b-A — Train-only GT overlay check

- **Hypothesis:** Save visual evidence for the joint-map and Camera18 orientation hypotheses without MediaPipe or an alignment decision.
- **Setup:** Windows, `.venv` Python 3.14.0; `overlay_check.py` uses the existing sealed loader and `gt_quality`; no validation or test rows.
- **Command:** `$env:PYTHONPATH='ml'; .\.venv\Scripts\python.exe ml\spike\overlay_check.py`; `.\.venv\Scripts\python.exe -m pytest tests\python`.
- **Data:** Ex1 `PM_039`, person 5, rep 1, frames 95–190, midpoint 142; same rep passes `gt_quality` for both cameras. Ex6 `PM_029`, person 3, rep 1, frames 70–200, midpoint 135; Camera18 `gt_quality`. Camera18 view for Ex6 is profile.
- **Result:** Script saved 9 PNGs (one Camera17 + four Camera18 modes for each of the two samples) to gitignored `data/derived/overlay/`; prints each path, frame size, in-frame fraction, and coordinate min/max. In-frame fractions: Ex1 Camera17 1.000; Ex1 Camera18 asis 1.000, each transformed mode 0.615; Ex6 Camera18 asis 1.000, each transformed mode 0.500. Python tests: 14 passed.
- **Caveats / UNVERIFIED:** Joint-to-landmark mapping and Camera18 coordinate mapping remain unverified; images are for owner inspection only. No clinical interpretation or MediaPipe run.

## 2026-10-23 — Task 1a-4 — Evidence levels and rule schema (docs only)

- **Hypothesis:** Naming three evidence levels and schema fields `status` / `approvedBy` / `approvedAt` / `provenance` stops dataset cutoffs and demo accounts from looking clinically approved.
- **Setup:** Docs only; no code, no `data/raw/`, no `ml/splits.json`.
- **Command:** none (schema/docs).
- **Data:** none.
- **Result:** Levels defined in `docs/decisions.md` and `docs/safety-case.md`. Schema updated in `docs/AI_BRIEF.md` and `rules/README.md`. Advisor recorded as TBD (unassigned); demo seed is not an approver; provisional-fire banner required.
- **Caveats / UNVERIFIED:** Banner and approval-gate enforcement are not implemented until later tasks. G1 still open.

## 2026-10-23 — Task 1a-3 — Filters, split audit, test-access log path

- **Hypothesis:** Named stdlib filters match the stated flag logic; CSV-only audit can describe the frozen 6/2/2 split without touching video/npy or `ml/splits.json`.
- **Setup:** Windows, `.venv` Python 3.14.0; pytest stdlib tests; pandas only in `audit_splits.py`.
- **Command:** `.\.venv\Scripts\python.exe -m pytest tests/python`; `.\.venv\Scripts\python.exe ml/eval/audit_splits.py`.
- **Data:** `Segmentation.csv` (semicolon, 1072 rows) + frozen `ml/splits.json`. Test split not loaded via `load_repetitions`.
- **Result:** `pytest tests/python` 14 passed. Audit: train 592 / val 238 / test 242 (CSV metadata; test not loaded). `gt_quality` cam17 train 267 val 98; cam18 train 402 val 115. Warning: validation Ex6 correctness=0 has 9 reps. `ml/splits.json` unchanged.
- **Caveats / UNVERIFIED:** Audit test-split cells are CSV metadata counts, not an evaluation run. License dual-wording recorded; we follow the stricter research-only text plus CC BY-NC 4.0.

## 2026-10-21 — Task 1a — REHAB24-6 inspect + loader tests

- **Hypothesis:** Local REHAB24-6 matches the owner’s CSV/file facts; a synthetic-fixture loader can split on `person_id` and seal the test set.
- **Setup:** Windows, `.venv` Python 3.14.0; packages from `pip show` (mediapipe 1.1.1, numpy 2.5.4, opencv-python 5.0.0.93, pandas 3.0.6, matplotlib 3.11.2). pytest was **not** in the venv; pin remains 9.1.1.
- **Command:** pandas/OpenCV probes on `data/raw/rehab24-6` (gitignored); `python -m pytest tests/python`.
- **Data:** REHAB24-6 local extract. CSV 1072 rows. Ex1/PM_000 Camera17 1304×30fps 1920×1080; c17 npy (1304,26,2). Camera18 transposed video 1080×1920, c18 npy (1304,26,2). 120fps npy (5215,26,2). Clean subset 521 rows. Split train `[8,5,6,2,3,10]` val `[4,1]` test `[7,9]`.
- **Result:** `pytest tests/python` 8 passed (7 loader + 1 scaffold). Real CSV (not committed): 1072 rows; train 592 (persons 2,3,5,6,8,10); validation 238 (1,4); train clean 267; `load_repetitions('test')` raises `SealedTestSplitError` with no log file. Test split not opened.
- **Caveats / UNVERIFIED:** joint origin; c18 npy vs transposed pixels; MediaPipe landmark map; Segmentation.txt `side`/`camera17` typos. No MediaPipe inference. Zips not re-hashed here (owner reported MD5 match).
- **Next:** Task 1b overlay + MediaPipe 1.1.1 (read *installed* docs; no legacy `mp.solutions.pose` unless it exists).

## 2026-10-21 — Task 0 — Scaffold smoke

- **Hypothesis:** Root lint, typecheck, JS unit tests, and pytest (scaffold only) pass on a clean install.
- **Setup:** Empty workspace → repo skeleton. Node v24.18.1, npm 11.16.0. Python 3.11 **not installed locally** (py reports 3.14.0). CI targets Python 3.11.
- **Command:** `npm install && npm run typecheck && npm run lint && npm run format:check && npm test` and `py -3.14 -m pytest` (local fallback; 3.11 preferred).
- **Data:** none.
- **Result:** After `$env:NODE_OPTIONS='--use-system-ca'` (local TLS intercept; GitHub Actions should not need this): `npm install` OK. After import-path + Prettier fixes: `typecheck`, `lint`, `format:check` pass; `npm test` 4 passed (web 2, api 2); `py -3.14 -m pytest` 1 passed. pytest **9.1.1** (Scripts folder not on PATH — always use `py -3.14 -m pytest`). Python 3.11 still missing locally.
- **Next:** Task 1 — REHAB24-6 license/structure check; no pipeline code until that report exists.

## Template

```
## YYYY-MM-DD — Task / experiment title
- Hypothesis:
- Setup (OS, versions, commit):
- Command:
- Data (id, split, N — never commit files):
- Metrics:
- Result:
- Caveats / UNVERIFIED:
```
