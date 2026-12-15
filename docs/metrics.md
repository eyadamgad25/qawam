# Metrics

Baseline is **not frozen**. Freeze only at Milestone 3, on the sealed protocol in `ml/eval` (Task 4+).

Do not invent targets. Fill cells only from measured runs. Use `PLACEHOLDER_NEEDS_PHYSIO_APPROVAL` for any clinical tolerance.

| Milestone | Split | Exercise | View | Angle MAE (deg) | Rep-count acc. | Form F1 | False-cue rate | Coverage (assessed) | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M3 freeze | — | — | — | — | — | — | — | — | not yet run |

## Exploratory results (not the frozen baseline)

Train / validation subjects only; numbers from `docs/experiments.md` entries dated 2026-10-28 and 2026-10-29.

| Measure | Squat | Lunge | Leg abduction | Shoulder abduction |
| --- | --- | --- | --- | --- |
| MediaPipe Lite angle MAE in declared view, train / val (deg) | 8.6 / 4.7 | 5.8 / 6.0 | 3.7 / 9.0 | — |
| Incorrect-rep AUC, personal reference, REHAB24-6 mocap | 0.79 | 0.85 | 0.68 | — |
| Incorrect-rep AUC, personal reference, REHAB26 MediaPipe (LOPO) | 0.93 | — | — | 0.76 |
| Visibility-only gate at alpha 0.10 | abstains on all reps | abstains | abstains | — |
| Side-view MediaPipe error after one-rep calibration (median, deg) | 3.1 | 4.7 | — | — |
| View rule + one-rep calibration: false cues (wrong / spoken), held-out people | 3 / 88 | 3 / 52 | 1 / 26 | — |
| Same with the Full model instead of Lite | 3 / 88 | 14 / 51 | 2 / 24 | — |

UCOPhyRehab++ (external, physio-scored, motion capture; `docs/experiments.md` 2026-11-03): rep counting MAE 0.56 reps (exact 76%) on the 269 recordings whose measured angle moves, abstained on 124; agreement with the physio's 1-5 score is weak for every method (Spearman 0.14-0.22).

KERAAL (6 real low-back-pain patients, two clinicians; `docs/experiments.md` 2026-11-03), AUC for flagging recordings both clinicians call wrong, angle features, mean within exercise: patient's own early recording as reference 0.29 [0.20, 0.56], healthy reference 0.55 [0.44, 0.88] (0.84 on hiding face only). Small trained model 0.55 [0.37, 0.75], simple linear model 0.72 [0.46, 0.91]: no method is clear of chance across exercises.

Pain red flags (synthetic Egyptian-Arabic notes, not physio-reviewed; `docs/experiments.md` 2026-11-03): test red flags caught 14 / 40 by the word list, 39 / 40 by word list OR the 58 KB on-device model; false alarms 3 / 19 and 7 / 19. With the temperature rule and negation (all 121 notes): 78 / 81 caught, false alarms 9 / 40.

Pain red flags on real text (Shifaa titles, 250 labelled blind by a non-clinician; `docs/experiments.md` 2026-11-25): shipped check caught 82 / 94 with 102 / 156 false alarms (macro-F1 0.54), so the synthetic numbers above do not transfer; a model retrained on real titles caught 86 / 94 with 29 / 156 (macro-F1 0.85); in the demo since 2026-11-25 behind a note.

Pain red flags, Arabic language models as teachers (second blind set, 300 titles, 105 signs; `docs/experiments.md` 2026-11-26), same false-alarm rate on held-out titles: today's check 92 / 105 caught, 43 / 195 false alarms (macro-F1 0.81); CAMeLBERT-DA student 90 / 105, 40 / 195 (0.81), gain [-0.059, 0.017]: not shipped; teachers 94-95 / 105 with 42-46 false alarms.

Open LLM as labeller (Qwen2.5-7B-Instruct, same 300 titles; `docs/experiments.md` 2026-11-26): agreement with the assistant's labels kappa 0.52 (category labels 0.47; gate needed 0.60), caught 64 / 105, 22 / 195 false alarms (macro-F1 0.76): gate failed, not used for training.

Fit3D (external, 8 new people, 4 new cameras, Vicon truth; `docs/experiments.md` 2026-11-03), shipped view rule not refitted: knee packs silent on all 608 diagonal-view units (speaking would be wrong on 70%), 0 false cues; shoulder abduction speaks on 74% with false-cue rate 0.34 (95% upper 0.41), above target; learned gate certifies nothing (stays silent).

MoVi (external, 83 new people, jumping jacks, front and side camera, motion-capture truth; `docs/experiments.md` 2026-12-15): arm-shortening gate fails its pre-registered rule (23 / 321 wrong, by-person upper bound 0.116), not shipped. Comparison row, shipped view rule not refitted: 9 / 298 wrong (95% upper 0.052, by person 0.071), silent on all 313 side-view units. No in-between angles, so shoulder-abduction cues stay off.

Sealed test split: do not access until `--final`. Log every access in `docs/experiments.md`.
