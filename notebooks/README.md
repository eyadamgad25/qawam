# Notebooks

Feasibility spikes only. Task 1 will add a REHAB24-6 + MediaPipe angle MAE notebook **after** license/structure is reported.

Do not commit outputs that contain video frames of people.

`video_to_points_kaggle.ipynb`: exercise videos to MediaPipe points on Kaggle or Colab, so large video sets never reach the laptop. Cells checked locally on two WLU videos; not yet run on Kaggle.

`movi_trial_kaggle.ipynb`: checks that MoVi video and motion capture line up, on one person. Run on Kaggle 2026-12-15; keep it private (MoVi may not be shared). Result in `docs/experiments.md`.

`movi_full_kaggle.ipynb`: the arm-shortening check on everyone in MoVi except person 1 (Run All = rehearsal on person 1; Save Version = the real run). Run and scored once on 2026-12-15: failed its rule, see `docs/experiments.md`. Do not re-score. Same privacy rule.
