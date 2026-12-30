# Kaggle projects similar to HomeRehab AI (exercise form, rep counting, rehab, sit-to-stand / TUG)

Scope note on method (as of 2026-12-15): Kaggle HTML pages did not render through WebFetch (only the page title came back). Dataset facts below therefore come from Kaggle's public metadata endpoint `https://www.kaggle.com/api/v1/datasets/view/<owner>/<slug>` and its search endpoint `https://www.kaggle.com/api/v1/datasets/list?search=...`, which returned the owner's own title, subtitle, description, licence, size and last-update date. The Kaggle notebook (kernels) API returned HTTP 401, so notebook facts come only from search snippets and are marked "(snippet)". No dataset files were downloaded. "Size" uses the `totalBytes` value of the view endpoint; the list endpoint often reports a smaller figure for the same dataset (for example WLU 871,109,975 vs 877,742,223 bytes), probably compressed vs uncompressed (inferred).

## Q1. Evidence table: representative Kaggle datasets and notebooks

### Takeaway
I found 18 relevant Kaggle entries (16 datasets, 2 notebooks). Most are gym-fitness MediaPipe landmark tables or YouTube clip collections. Only a handful are rehab-specific: WLU Rehabilitation Posture, PHYSIO-DATASET, PhysioLens, REHAB24-6 mirror, Toronto Rehab Stroke Pose, KIMORE / UI-PRMD / MEx mirrors, Frozen Shoulder IMU. Only one, WLU, includes sit-to-stand video. None of them covers Timed Up and Go.

### Cited Findings

| # | Name (owner handle) | Type | Task | Pose / sensor | Licence (as on Kaggle) | Size / scale | Last updated |
|---|---|---|---|---|---|---|---|
| 1 | WLU Rehabilitation Posture (sulaimanmuhammed) | dataset, video | Post-stroke rehab: exercise verification and rep counting; arm raise, knee extension, sit-to-stand | Not stated (pose-estimation tag) | MIT | ~877.7 MB | 2024-12-20 |
| 2 | physiotherapy / "PHYSIO-DATASET: Real-World Home Physiotherapy Video Dataset" (toobasaeed11) | dataset, video | Home physio exercise video classification, 9 exercises (shoulder abduction, shoulder flexion, arm circumduction, cross-body shoulder stretch, etc., left/right) | Not stated (tags: video classification, transformer) | Unknown | ~54.7 GB | 2025-04-30 |
| 3 | PhysioLens — Side Leg Raise Form Dataset (mmujtabax) | dataset, landmarks/features | Physio form-fault classification (KNEE_BENT, SHALLOW) | MediaPipe → 22 camera-invariant biomechanical features, each with a confidence value | CC BY 4.0 | ~119.5 MB; 5 people | 2026-09-05 |
| 4 | REHAB24-6 (mohamedkhapiry), a Kaggle mirror of the Zenodo dataset | dataset, video + 2D/3D joints | Rehab: 6 exercises, repetition segmentation, correctness | Mocap ground truth (OptiTrack, 26-joint skeleton) per Zenodo | CC0 on Kaggle (the original is CC BY-NC 4.0, see below) | ~6.35 GB | 2025-10-25 |
| 5 | Toronto Rehab Stroke Pose Dataset (derekdb) | dataset, 3D joints | Clinical posture / compensation detection, stroke | Microsoft Kinect 3D pose | "Data files © Original Authors"; research use only | ~138.8 MB; 10 healthy + 9 stroke participants | 2018-08-27 |
| 6 | Classification of Physiotherapy Exercises Dataset (rabieelkharoua), the MEx dataset | dataset, multimodal | 7 physio exercises: recognition, quality, counting | 2 accelerometers, pressure mat, depth camera | CC BY 4.0 | ~771 MB; 30 subjects | 2024-05-08 |
| 7 | KIMORE mirrors (e.g. rishi18rr/kimore-dataset, aadharshramachandran/kimore, irk18113/kimore-clinical-feedback-train, 9 entries in all) | datasets | Low-back-pain rehab exercise assessment | Kinect (per the original KIMORE paper, not the Kaggle pages) | MIT on rishi18rr mirrors; "Unknown" on others; all descriptions empty | 77 KB to 1.7 GB | 2025-03 to 2026-06 |
| 8 | UI-PRMD (liza5757) | dataset | Physical-rehab movement data (mirror) | not stated | Unknown; description empty | ~1.04 MB | 2022-11-28 |
| 9 | Frozen Shoulder Rehabilatation Exercises (IMU) (shahmirmustafa) | dataset, IMU | 9 shoulder rehab exercises (frozen shoulder) | Xsens IMU, no video | Unknown | ~3.07 GB; 2 participants | 2026-06-19 |
| 10 | Multi-Class Exercise Poses for Human Skeleton (dp5995) | dataset, landmarks | Gym arm-exercise pose classes: Rest, L/R Bicep, L/R Shoulder, L/R Tricep | MediaPipe 33 landmarks (x, y, z, visibility) | Other (specified in description) | 2,701 rows, ~6.9 MB | 2023-05-24 |
| 11 | Physical Exercise Recognition Dataset (muhannadtuameh) | dataset, landmarks | Terminal positions (up/down) of push-up, pull-up, sit-up, jumping jack, squat | MediaPipe Pose 33 landmarks from ~500 Countix YouTube videos | CC BY-NC-SA 4.0 | ~2.4 MB | 2023-02-16 |
| 12 | Exercise Detection dataset (mrigaankjaswal) | dataset, joint angles | 5 exercises; suggested for form correction / real-time feedback | MediaPipe landmarks; YOLOv6 used to flag outlier or incorrect poses | CC0 | ~4.2 MB | 2024-09-22 |
| 13 | Squat Exercise Pose Dataset (thashmiladewmini) | dataset, per-frame features | Squat form: correct, shallow, forward lean, knees caving, heels off, asymmetric | MediaPipe Pose on YouTube videos; the incorrect class is synthetic (perturbed angles) | CC BY-SA 4.0 in metadata; the description says CC BY 4.0 (conflict) | ~11.3 MB | 2025-11-20 |
| 14 | LSTM Exercise Classification: Push Up Videos (mohamadashrafsalama) | dataset, video + .npy keypoints | Push-up correct vs incorrect | MediaPipe keypoints | CC BY-NC-SA 4.0 | ~24.3 MB | 2023-03-31 |
| 15 | Workout Exercise (jiunn1998) | dataset, video | Weight-lifting posture (form); the search snippet says proper vs improper bicep curl, front raise and shoulder press, split into single reps | not stated | Unknown | ~2.93 GB | 2020-04-23 |
| 16 | Workout/Exercises Video (hasyimabdillah) + Real-Time Exercise Recognition Dataset (riccardoriccio) | datasets, video | Gym exercise video classification; Riccio adds 100 synthetic InfiniteRep avatar videos per class for squat, push-up, bicep curl and shoulder press | Riccio's paper: MediaPipe BlazePose | CC BY-NC-SA 4.0 (both) | 4.9 GB / 7.13 GB | 2023-03-10 / 2024-12-21 |
| 17 | pose-detection-using-mediapipe (dilanarvand) | notebook | Correct exercise form: lunge, push-up, bicep curl analyses (snippet) | MediaPipe (snippet) | n/a | not seen | not seen |
| 18 | Analysis and Modeling of Exercises w/ Pose Est (asher213) + Exercise Images With Pose Estimation dataset | notebook + dataset | Exercise-type classification from images (snippet); dataset is a CSV of base64 images + MediaPipe landmarks | MediaPipe, OpenCV | dataset CC0 | ~44.9 MB | 2023-10-20 |

Supporting citations per row:
- WLU: subtitle "Exercises: Arm Raise, Knee Extension and Sit To Stand". Stroke rehab, verification and rep counting, videos blurred, filmed from several angles and devices, the creators tested on the unblurred originals, MIT, 2024-12-20 — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/sulaimanmuhammed/wlu-rehabilitation-posture); [page](https://www.kaggle.com/datasets/sulaimanmuhammed/wlu-rehabilitation-posture)
- PHYSIO-DATASET: recorded at home on consumer smartphones with varied lighting, camera set-up and clutter; 9 exercises listed; licence Unknown; ~54.7 GB; camera angles, subject count, clinician involvement, consent and splits not stated — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/toobasaeed11/physiotherapy); [page](https://www.kaggle.com/datasets/toobasaeed11/physiotherapy)
- PhysioLens: front-view webcam, 5 people doing correct and deliberately faulty reps, MediaPipe → 22 invariant features each with a confidence value, subject-grouped split, CC BY 4.0, 2026-09-05; metrics not stated — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mmujtabax/physiolens-side-leg-raise-form-dataset)
- REHAB24-6 Kaggle mirror: empty description, CC0, 6.35 GB, 2025-10-25 — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mohamedkhapiry/rehab24-6). Original on Zenodo: 6 exercises (arm abduction, arm VW, push-ups, leg abduction, lunge, squats), 10 subjects, two synchronized RGB cameras in room corners at 30 fps, two facing directions plus a half-profile view, 1,072 segmented repetitions, binary correctness labels, OptiTrack mocap skeleton, CC BY-NC 4.0, published 2024-08-28 — [Zenodo record](https://zenodo.org/records/13305826)
- Toronto Rehab Stroke Pose: Kinect 3D pose; 10 healthy + 9 stroke survivors doing seated upper-limb exercises with a rehab robot; healthy participants also scripted compensatory motions; 2 experts annotated compensations; clinical assessment scores included; research use only — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/derekdb/toronto-robot-stroke-posture-dataset)
- MEx: 7 exercises, 30 subjects, accelerometers at 100 Hz, depth camera and pressure mat at 15 Hz; a researcher demonstrated each exercise; intended for recognition, quality and counting; CC BY 4.0 — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/rabieelkharoua/classification-of-physiotherapy-exercises-dataset)
- KIMORE mirrors: 9 entries, all with empty subtitles, licences MIT or Unknown — [Kaggle API search "kimore"](https://www.kaggle.com/api/v1/datasets/list?search=kimore). A "kimore 5ex" notebook is listed as related (snippet) — [ex_kimore page](https://www.kaggle.com/datasets/cpm121/ex-kimore-dataset-full/versions/1)
- UI-PRMD mirror: empty description, licence Unknown — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/liza5757/uiprmd)
- Frozen shoulder IMU: Xsens IMU, 9 exercises (not listed on the page), 2 participants, student final-year project, video and clinician involvement not mentioned — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/shahmirmustafa/frozen-shoulder-rehabilatation-exercises-imu)
- dp5995: 2,701 rows × 133 columns, 7 classes, 33 landmarks × (x, y, z, visibility) — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/dp5995/gym-exercise-mediapipe-33-landmarks)
- muhannadtuameh: 10 terminal-position classes, ~500 Countix YouTube videos, at least 2 hand-picked frames per video, part of the data withheld for a Kaggle competition — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/muhannadtuameh/exercise-recognition)
- mrigaankjaswal: frame-by-frame joint angles, MediaPipe plus YOLOv6 to flag outlier poses, CC0 — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mrigaankjaswal/exercise-detection-dataset)
- thashmiladewmini: synthetic incorrect squats, 6 labels, licence conflict between metadata and description — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/thashmiladewmini/squat-exercise-pose-dataset)
- mohamadashrafsalama: Correct and Incorrect folders, one consistent point of view, MediaPipe .npy files — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mohamadashrafsalama/pushup)
- jiunn1998: description about weight-lifting posture, licence Unknown — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/jiunn1998/workout-exercise). Proper/improper forms and per-rep splitting come from the search snippet only — [page](https://www.kaggle.com/datasets/jiunn1998/workout-exercise)
- hasyimabdillah: mostly YouTube clips plus some the creator filmed with friends; at least one rep per video — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/hasyimabdillah/workoutfitness-video)
- riccardoriccio: real clips from hasyimabdillah plus Pexels, Pixabay and Shutterstock, synthetic InfiniteRep avatars, CC BY-NC-SA 4.0 — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/riccardoriccio/real-time-exercise-recognition-dataset)
- dilanarvand and asher213 notebooks (snippets) — [dilanarvand notebook](https://www.kaggle.com/code/dilanarvand/pose-detection-using-mediapipe); [asher213 notebook](https://www.kaggle.com/code/asher213/analysis-and-modeling-of-exercises-w-pose-est); [asher213 dataset API](https://www.kaggle.com/api/v1/datasets/view/asher213/exercise-images-with-pose-estimation)
- Other hits outside the camera scope: wrist physiotherapy IMU (lanearthur, Apache 2.0, 2026-10-22), Smart Insole: Sitting to Standing (antonygarciag, MIT, 2026-11-25), knee rehabilitation sensor datasets (ziya07 / programmer3, CC0) — [API search "physiotherapy"](https://www.kaggle.com/api/v1/datasets/list?search=physiotherapy); [API search "sit to stand"](https://www.kaggle.com/api/v1/datasets/list?search=sit%20to%20stand); [API search "rehabilitation exercise"](https://www.kaggle.com/api/v1/datasets/list?search=rehabilitation%20exercise)

### Inferences
- MediaPipe is by far the dominant pose model on Kaggle in this space (rows 3 and 10–18). OpenPose, YOLO-pose and MoveNet did not appear in any entry I saw, apart from YOLOv6 used as an outlier filter in row 12.
- Several Kaggle rehab entries are re-uploads of academic datasets (REHAB24-6, KIMORE, UI-PRMD, MEx) with empty descriptions and licences that differ from the originals. Kaggle is therefore a weak place to establish provenance.

### Gaps
- Notebook contents (models, splits, metrics) could not be read: Kaggle HTML did not render and the kernels API returned 401. Notebook coverage is therefore thin (2 notebooks, snippet-level only).
- I found no Kaggle dataset or notebook for camera-based Timed Up and Go. Searches for TUG on Kaggle returned only non-Kaggle sources, such as TUG-STEP on IEEE DataPort.

## Q2. Evaluation: subject-independent split, metrics, reported accuracy

### Takeaway
Almost none of the Kaggle entries report any evaluation. PhysioLens is the only one that explicitly states a subject-grouped (person-independent) split, and it gives no metric. The closest published evaluation tied to a Kaggle dataset (Riccio, row 16) uses a 70/15/15 split whose unit is unstated. Its headline 99% accuracy drops to 95% on home video and 88% on gym video.

### Cited Findings
- PhysioLens states a subject-grouped split in which whole individuals are held out, so no person appears in both train and test. Metrics are not stated. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mmujtabax/physiolens-side-leg-raise-form-dataset)
- WLU says its creators tested models on the unblurred originals. No split or metric is given. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/sulaimanmuhammed/wlu-rehabilitation-posture)
- Riccio (Real-Time Exercise Recognition Dataset), from the paper: MediaPipe BlazePose; BiLSTM on 30-frame windows; 70-15-15 split with the unit (video, subject or window) unstated. Accuracy was 0.9924 on the main test set, 0.9505 on a home-video test set (4 videos/class) and 0.8791 on a gym-video test set (5 videos/class, harder angles and occlusions). Rep counting is rule-based (angle thresholds, up/down stages) and its accuracy is not evaluated. The first rep after an exercise switch is often missed. — [arXiv 2411.11548 HTML](https://arxiv.org/html/2411.11548v1)
- The muhannadtuameh dataset withheld part of its data for a Kaggle competition, so a hidden test set existed. Frames came from ~500 videos with at least 2 frames per video. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/muhannadtuameh/exercise-recognition)
- REHAB24-6 (original) gives no recommended evaluation split on its Zenodo page. — [Zenodo](https://zenodo.org/records/13305826)
- PHYSIO-DATASET: splits are not stated. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/toobasaeed11/physiotherapy)
- MEx on Kaggle: evaluation is not included in the page content. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/rabieelkharoua/classification-of-physiotherapy-exercises-dataset)
- Squat Exercise Pose Dataset: evaluation not specified, and the incorrect class is synthetic. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/thashmiladewmini/squat-exercise-pose-dataset)
- Push-up videos: no evaluation method or metrics specified. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mohamadashrafsalama/pushup)

### Inferences
- Landmark-row datasets (dp5995, muhannadtuameh, mrigaankjaswal, thashmiladewmini) store one row per frame. If they are split randomly by row, frames of the same person and clip land in both train and test. This would inflate accuracy, but it is inferred from the data layout, not from any notebook I could read.
- Riccio's "main test set" comes from the same pool as training. Only the separate home and gym sets are a fair measure, and the gap between them (99% vs 88%) shows how sensitive these models are to viewpoint and occlusion.
- Synthetic "incorrect" labels (thashmiladewmini squats, InfiniteRep avatars) mean that reported accuracy would not measure detection of real patient errors (inferred).

### Gaps
- Notebook-level metrics for KIMORE, UI-PRMD and gym-form notebooks could not be retrieved (kernels API 401, HTML not rendered).
- None of the entries reports rep-count error (MAE or off-by-one rate) on Kaggle itself.

## Q3. Does any project abstain when pose or camera is unreliable?

### Takeaway
None of the Kaggle entries describes an abstain or "can't judge" output. The nearest features are per-feature confidence values (PhysioLens), YOLOv6 outlier-pose flagging (Exercise Detection) and skipping frames with missing landmarks (Riccio). In all of them the system still outputs a label.

### Cited Findings
- PhysioLens features each carry a confidence value. Abstention or low-confidence handling is not stated. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mmujtabax/physiolens-side-leg-raise-form-dataset)
- Exercise Detection uses YOLOv6 to help flag outlier or incorrect poses. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mrigaankjaswal/exercise-detection-dataset)
- Riccio skips frames when critical landmarks are missing on both sides and fills other missing landmarks with zeros. No confidence threshold or abstention is described. The paper recommends frontal or slightly angled views and leaves side views for future work. — [arXiv 2411.11548 HTML](https://arxiv.org/html/2411.11548v1)
- dp5995 stores MediaPipe visibility per landmark, but no use of it is described. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/dp5995/gym-exercise-mediapipe-33-landmarks)

### Inferences
- HomeRehab AI's "stay silent when the view can't be trusted" behaviour has no counterpart in the Kaggle projects I found, so it is a real gap on Kaggle (inferred from the absence of the feature in every description read).

### Gaps
- Notebook code was unreadable, so a notebook might apply a visibility threshold without saying so in its description.

## Q4. Feedback language, gym vs clinical focus, clinician involvement, privacy

### Takeaway
Every description is in English, and none mentions Arabic feedback. Most entries are gym-focused. Clinical involvement is visible only in Toronto Rehab (2 expert annotators plus clinical scores) and MEx (a researcher demonstrated the exercises). WLU is the only entry that addresses privacy, by blurring its videos. The large home-physio set states nothing about consent.

### Cited Findings
- Toronto Rehab: 2 experts annotated compensatory motions, clinical assessment scores are included, research use only. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/derekdb/toronto-robot-stroke-posture-dataset)
- MEx: a researcher demonstrated each exercise. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/rabieelkharoua/classification-of-physiotherapy-exercises-dataset)
- WLU: videos blurred for privacy while keeping motion detail. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/sulaimanmuhammed/wlu-rehabilitation-posture)
- PHYSIO-DATASET (~54.7 GB of home smartphone video): clinician involvement and privacy/consent not stated. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/toobasaeed11/physiotherapy)
- PhysioLens is framed as a real-time form-correction system for home physiotherapy. Clinician involvement and privacy are not stated. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mmujtabax/physiolens-side-leg-raise-form-dataset)
- Riccio's system pairs exercise labels and counts with a GPT-3.5-turbo fitness chatbot. It has no form-correction wording, and the paper is in English. — [arXiv 2411.11548 HTML](https://arxiv.org/html/2411.11548v1)
- Workout/Exercises Video is mostly YouTube clips. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/hasyimabdillah/workoutfitness-video)
- The only non-English clinical-language Kaggle items found are Roman-Urdu/Urdu physio consultation text datasets (not pose): "Roman Urdu Physio Consultations and SOAP Notes" (CC BY-SA 4.0) and "Urdu Clinic Speech: Whisper Transcripts and WER" (CC BY 4.0). — [API search "physiotherapy"](https://www.kaggle.com/api/v1/datasets/list?search=physiotherapy)

### Inferences
- I found no Kaggle project with Arabic feedback, an Arabic pain or red-flag text model, FHIR export, or a per-patient physio-recorded reference rep. These are differentiators for HomeRehab AI relative to Kaggle (inferred from absence across all searches).
- Several datasets are built from scraped YouTube or stock clips (muhannadtuameh, hasyimabdillah, riccardoriccio, thashmiladewmini), which raises consent and redistribution questions (inferred).

### Gaps
- No Kaggle entry states whether its source videos were uploaded to a server for processing versus processed on-device.

## Q5. Kaggle datasets with shoulder/arm exercises from several or diagonal angles, or loose clothing

### Takeaway
Three Kaggle entries are the best matches for shoulder/arm exercises filmed from several or diagonal angles:
- **REHAB24-6** (arm abduction, two corner cameras, half-profile view). Its Kaggle mirror says CC0, but the original licence is CC BY-NC 4.0.
- **WLU** (arm raise, multiple angles and devices, MIT).
- **PHYSIO-DATASET** (shoulder abduction and flexion on home smartphones, licence Unknown, angles not stated).

No entry mentions loose clothing.

### Cited Findings
- REHAB24-6: arm abduction (sideways raise of the straight right arm) and arm VW. Two synchronized RGB cameras sit in room corners (one horizontal and wider, one vertical and narrower). Each exercise is performed in two facing directions plus a half-profile view. Some videos use evening natural light and some artificial light. Subjects wore mocap marker suits. Licence CC BY-NC 4.0, with commercial use by contact only. — [Zenodo](https://zenodo.org/records/13305826). The Kaggle mirror lists CC0. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/mohamedkhapiry/rehab24-6)
- WLU Rehabilitation Posture: arm raise, recorded from several angles and devices, videos blurred, MIT. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/sulaimanmuhammed/wlu-rehabilitation-posture)
- PHYSIO-DATASET: shoulder abduction, shoulder flexion, arm circumduction, cross-body shoulder stretch, isometric rotation (left/right), recorded on home smartphones with varied set-ups. Camera angles not stated, licence Unknown. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/toobasaeed11/physiotherapy)
- Multi-Class Exercise Poses (dp5995): L/R shoulder classes as MediaPipe landmarks only; camera angle not stated; licence "Other". — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/dp5995/gym-exercise-mediapipe-33-landmarks)
- Real-Time Exercise Recognition (riccardoriccio): shoulder press, with real clips chosen to vary angles plus synthetic avatars with controlled camera angles. Gym exercise, not rehab. CC BY-NC-SA 4.0. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/riccardoriccio/real-time-exercise-recognition-dataset)
- Toronto Rehab Stroke Pose: seated upper-limb exercises, Kinect 3D only (no RGB described), "© Original Authors", research use only. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/derekdb/toronto-robot-stroke-posture-dataset)
- Human upper-limb joints with vision-only for pHRI (jesusgomezdegabriel): subtitle "Multicamera visual 3D tracking of human upper limbs for rehabilitation", CC BY-NC-SA 4.0, ~3.2 MB. The description is empty, so movements and views are unconfirmed. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/jesusgomezdegabriel/human-upper-limb-joints-with-vision-only-for-phri)
- Frozen Shoulder IMU: 9 shoulder rehab exercises, IMU only (no camera), licence Unknown. — [Kaggle API view](https://www.kaggle.com/api/v1/datasets/view/shahmirmustafa/frozen-shoulder-rehabilatation-exercises-imu)
- N-UCLA (akshayjain22): multiview action dataset (3 Kinects), but its action list has no arm raise (from a search snippet), and its licence is "Other". — [Kaggle API search "sit to stand"](https://www.kaggle.com/api/v1/datasets/list?search=sit%20to%20stand)

### Inferences
- REHAB24-6's mocap suits mean its subjects wear tight clothing, the opposite of the loose-clothing condition (inferred from the 41-marker suits).
- Because the Kaggle mirror's CC0 label conflicts with the original CC BY-NC 4.0, the original licence should be treated as binding (inferred; Kaggle uploaders set licence fields themselves).
- PHYSIO-DATASET is the closest to HomeRehab AI's real-world condition (home smartphone, shoulder exercises), but its Unknown licence and unstated consent make it risky to use beyond private evaluation (inferred).

### Gaps
- No Kaggle description mentions loose or traditional clothing (for example abaya or thobe).
- Camera angles for WLU (which angles exactly) and PHYSIO-DATASET are not given in the metadata.
- The "Rehabilitation system" dataset (danushapramode, ~545 MB, licence Unknown, 2023-08-05) appeared in search but was not inspected — [API search](https://www.kaggle.com/api/v1/datasets/list?search=rehabilitation%20exercise)
