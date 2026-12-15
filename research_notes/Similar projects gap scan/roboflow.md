# Roboflow Universe: pose, exercise, rehab, fall and loose/traditional-clothing projects (gap scan vs HomeRehab AI)

Scope date: December 2026. Method: WebSearch only (standard and extended modes). **Every universe.roboflow.com project page returned HTTP 403 to WebFetch** (tried centadders/physiotherapy-exercises, kubotalab/rehabilitation, personal-agpg1, highlight-84ih7/exercise-pose, lftnnisa/pose-counting-repetition, physical-therapy-xbjmx/train-pvxrr). So all values below come from **search-engine snippets of Universe pages**, not from pages I read in full. Treat counts as "as indexed" (a different version may show a different number). Anything not in a snippet is written "not stated". No datasets were downloaded. No data about the people in the images is recorded here.

## Evidence table: the most relevant Roboflow Universe projects

| # | Project (owner workspace) | URL | Task type | Classes / keypoints | Images | Licence | Last updated | Metric | Split |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Exercise-Pose (HighLight, `highlight-84ih7`) | https://universe.roboflow.com/highlight-84ih7/exercise-pose | Keypoint detection | 3 classes: pullup, pushup, squat. Keypoint schema not stated | 602 (as indexed) | CC BY 4.0 | not stated | not stated | not stated |
| 2 | exercise_pose (HighLight), a second project | https://universe.roboflow.com/highlight-84ih7/exercise_pose | not stated | not stated | not stated | not stated | not stated | not stated | not stated |
| 3 | Pose Counting Repetition (`lftnnisa`) | https://universe.roboflow.com/lftnnisa/pose-counting-repetition | Keypoint detection; YOLOv11 keypoint model offered | squat, half-squat, plank ("squat-plank") | 458 in one listing, 1,085 in another (versions differ) | CC BY 4.0 | not stated | not stated | not stated |
| 4 | fitness coach (`cvlab-dnn9z`) | https://universe.roboflow.com/cvlab-dnn9z/fitness-coach-rfvth | **Conflicting:** page title says "Classification Dataset"; a search listing tags it pose counting / keypoint | lunge, push up, squat, plus **wrong-squat, wrong-squat2, wrong-lunge, wrong-lunge2, wrong-push-up1..3** | ~1.8k | not stated | not stated | not stated | not stated |
| 5 | Gym Pose (`personal-agpg1`) | https://universe.roboflow.com/personal-agpg1 | Keypoint detection | not stated | 4.9k | not stated | not stated | not stated | not stated |
| 6 | Workout_Pose (`godviewai`) | https://universe.roboflow.com/godviewai/workout_pose-46fqd | Keypoint detection; YOLOv11 keypoint (Fast) model | not stated | 2,368 | not stated | not stated | not stated | not stated |
| 7 | Workout Pose Estimation (`areeba-fmpau`) | https://universe.roboflow.com/areeba-fmpau/workout-pose-estimation | Keypoint detection (COCO-pose checkpoint) | "Lift-NoLift" | 70 | not stated | not stated | not stated | not stated |
| 8 | fitness_models (`detekgerak-9rw99`) | https://universe.roboflow.com/detekgerak-9rw99/fitness_models | Keypoint detection | 4 gym classes incl. bicep curl and shoulder press (shoulder press, bicep curl, bent-over row and chest press per a second snippet) | 67 | not stated | not stated | not stated | not stated |
| 9 | physiotherapy exercises (`centadders`) | https://universe.roboflow.com/centadders/physiotherapy-exercises | Probably object detection (inferred: exports listed as YOLOv5/v8/v9) | back stretch, headstretch, neck stretch, top stretch | ~45 | not stated | v7 generated 2 Dec 2023 | not stated | not stated |
| 10 | Physiotherapy hand / hand 2 (`centadders`) | found through the Universe search listing (no direct URL in snippet) | not stated (hand-movement classes) | F-abduction, F-adduction, F-extention, Fist, MCP-flexion, Opposition | 749 (5 models); hand 2: 191 | not stated | not stated | not stated | not stated |
| 11 | Rehabilitation (`kubotalab`) | https://universe.roboflow.com/kubotalab/rehabilitation | not stated (v1 export in YOLO formats) | not stated | not stated | not stated | v1 generated 21 Jun 2022 | not stated | not stated |
| 12 | train / train1 (`physical-therapy-xbjmx`) | https://universe.roboflow.com/physical-therapy-xbjmx/train-pvxrr | not stated | a snippet mentions "Knees-Over-Toes Plank" | not stated | not stated | not stated | not stated | not stated |
| 13 | aloo3 (`physiotherapy-3bbgq`) | https://universe.roboflow.com/physiotherapy-3bbgq/aloo3 | not stated | not stated (no description) | not stated | CC BY 4.0 | citation year 2026 | not stated | not stated |
| 14 | Falling pose estimation (`humna-pose-data`) | https://universe.roboflow.com/humna-pose-data/falling-pose-estimation | Keypoint detection (Roboflow 3.0) | 1 class "person" | 635 | not stated | not stated | **mAP@50 80.2%, precision 81.7%, recall 73.1%** | not stated |
| 15 | yolov8-pose fall (`object-2pvdd`) | https://universe.roboflow.com/object-2pvdd/yolov8-pose-utovc-cx2po | Keypoint detection | fall, not-fallen | 474 | not stated | not stated | **mAP@50 92.7%** | not stated |
| 16 | fall detection (`caterpillar-dlcux`) | https://universe.roboflow.com/caterpillar-dlcux/fall-detection-apsso | Keypoint detection, YOLOv11 (Nano) | not stated | 2,816 | not stated | not stated | not stated | not stated |
| 17 | Fall-Pose-Fi (`fall-older`) and Fall Detection 2 (`fall-detection-fodl4`) | https://universe.roboflow.com/fall-older/fall-pose-fi ; https://universe.roboflow.com/fall-detection-fodl4/fall-detection-2-kxnel | Keypoint detection | not stated (no description) | not stated | CC BY 4.0 (both) | not stated | not stated | not stated |
| 18 | Human Keypoint / Human Keypoint 2 (`fall-stand-and-squat`) | https://universe.roboflow.com/fall-stand-and-squat/human-keypoint-wqhfu | Keypoint detection | general human pose (not squat-specific despite the workspace name) | ~1,905 each | not stated | not stated | not stated | not stated |
| 19 | Fashion (`face-segmentation`) | https://universe.roboflow.com/face-segmentation/fashion-vqbui | Classification (per page title) | includes an "abaya" class (~1,549 images "Abaya" class seen in a similar-projects listing) | not stated overall | CC BY 4.0 (per image metadata) | not stated | not stated | not stated |
| 20 | Muslim Artifacts Detection (`ctrlspace`); all-1 (`something-pggtn`); visual appearance (`uxe-ed1ad`) | https://universe.roboflow.com/ctrlspace/muslim-artifacts-detection-ojph3 ; https://universe.roboflow.com/something-pggtn/all-1-dhgul ; https://universe.roboflow.com/uxe-ed1ad/visual-appearance | Object detection / not stated | abaya (ctrlspace); Abaya + Hijab among 20 classes (all-1); annotation filenames mention abaya, dress, "galabi" (visual appearance) | not stated | not stated | not stated | not stated | not stated |

Hijab-only sets (object detection or classification, **no keypoints**): Hijab dataset, ATM (CC BY 4.0, ~3 years old), https://universe.roboflow.com/atm/hijab-dataset; Hijab (fashion-wwutm) v1 with 796/77/38 train/valid/test, generated Nov 2023, https://universe.roboflow.com/fashion-wwutm/hijab-oqw4n/dataset/1; Hijab Classification (salih), CC BY 4.0, https://universe.roboflow.com/salih-6yfev/hijab-classification; Hijab dataset (Team S), ~2.1k images, https://universe.roboflow.com/hijabdetection.

## Is any project rehab/physiotherapy-oriented rather than gym? Any clinical labels or clinician labelling?

### Takeaway
A few projects carry "physiotherapy" or "rehabilitation" in their names, but they are tiny or empty, have no description, and none says a clinician labelled them. The only correct/incorrect-form labels found are gym-oriented ("wrong-squat", "wrong-lunge" in cvlab "fitness coach"). Nothing looks like HomeRehab AI's per-patient reference rep, its silence when the view can't be trusted, or its sit-to-stand / TUG timing.

### Cited Findings
- centadders "physiotherapy exercises": ~45 images, 1 model, classes back stretch / headstretch / neck stretch / top stretch — [Universe search listing](https://universe.roboflow.com/search?q=class%3Aflexion+cuello+2); v7 generated 2 Dec 2023 with YOLOv5/v8/v9 exports — [Universe dataset v7](https://universe.roboflow.com/centadders/physiotherapy-exercises/dataset/7)
- centadders "Physiotherapy hand": 749 images, 5 models, hand-movement classes (F-abduction, F-adduction, F-extention, Fist, MCP-flexion, Opposition); "Physiotherapy hand 2": 191 images — [Universe search listing](https://universe.roboflow.com/search?q=class%3A%22mcp-flexion%22)
- kubotalab "Rehabilitation": v1 generated 21 Jun 2022, YOLO export formats; no classes visible — [Universe dataset v1](https://universe.roboflow.com/kubotalab/rehabilitation/dataset/1)
- physical-therapy-xbjmx "train" references "Knees-Over-Toes Plank" — [Universe project](https://universe.roboflow.com/physical-therapy-xbjmx/train-pvxrr)
- physiotherapy-3bbgq "aloo3": CC BY 4.0, 2026 citation, no description — [Universe project](https://universe.roboflow.com/physiotherapy-3bbgq/aloo3)
- cvlab "fitness coach": ~1.8k images; classes include lunge, push up, squat and wrong-squat, wrong-squat2, wrong-lunge, wrong-lunge2, wrong-push-up1..3 — [Universe project](https://universe.roboflow.com/cvlab-dnn9z/fitness-coach-rfvth); page title calls it a "Classification Dataset", while a search listing tags it pose counting / keypoint (conflict not resolved)
- "SquatsForm" and "SquatFormDataset" (by GymAppSquatDataset, keypoint-tagged) appear in a "form" class search; labels not visible — [Universe search](https://universe.roboflow.com/search?q=class%3Aform)
- No dedicated shoulder/arm rehab keypoint dataset was found; the closest is fitness_models (shoulder press, bicep curl; 67 images) and a hand-only "rehabilihand" keypoint project — [fitness_models](https://universe.roboflow.com/detekgerak-9rw99/fitness_models), [Roboflow use-case listing](https://universe.roboflow.com/use-cases/exercise-rep-counting)
- Outside Roboflow, rehab-specific pose data exists: REHAB24-6 (Zenodo, Aug 2024) — [Zenodo](https://zenodo.org/records/13305826); low-back-pain rehab data labelled by a doctor — [arXiv 2407.00521](https://www.arxiv.org/pdf/2407.00521); rehab pose datasets with patients' depth + 2D pose — [arXiv 2108.10272](https://arxiv.org/abs/2108.10272v1)

### Inferences
- (Inference) The Universe "physiotherapy" projects look like student or prototype uploads (dozens of images, no description). They are not clinical datasets. None reports clinician labelling, patient populations, or protocol.
- (Inference) "wrong-*" classes describe a whole image or box. They are not rep-level error types tied to a clinical rule, so they cannot validate HomeRehab AI's reference-rep comparison.
- (Inference) On Roboflow Universe, HomeRehab AI's distinctive pieces have no visible counterpart: Arabic-first, on-device, the "silent when untrustworthy" gating, sit-to-stand / TUG timing, FHIR export, physio-in-loop, no video stored. Universe projects are datasets/models, not end-to-end products.

### Gaps
- Classes, keypoint schemas and licences for the centadders, kubotalab and physical-therapy-xbjmx projects could not be confirmed (403 on pages).
- Whether cvlab "fitness coach" is keypoint or classification is unresolved.

## Keypoint datasets with loose/traditional clothing or Middle-Eastern/North-African settings?

### Takeaway
I found **no keypoint/pose dataset on Roboflow Universe labelled for abaya, thobe, galabeya/jalabiya, or MENA settings**. Clothing sets with abaya or hijab exist, but they are object-detection or classification data without body keypoints. They could at most be a source of images for a home-made robustness test, not a ready pose benchmark.

### Cited Findings
- Fashion (face-segmentation): images annotated "abaya", CC BY 4.0 in per-image metadata; an "Abaya" class with ~1,549 images appears in a similar-projects listing — [Universe project](https://universe.roboflow.com/face-segmentation/fashion-vqbui)
- Muslim Artifacts Detection (ctrlspace) includes abaya detection — [Universe project](https://universe.roboflow.com/ctrlspace/muslim-artifacts-detection-ojph3)
- all-1 lists Abaya and Hijab among 20 fashion classes — [Universe project](https://universe.roboflow.com/something-pggtn/all-1-dhgul)
- "visual appearance" (uxe-ed1ad) has annotation filenames mentioning abaya, blouse, dress, and "galabi" — [Universe project](https://universe.roboflow.com/uxe-ed1ad/visual-appearance)
- Hijab sets: ATM (object detection, CC BY 4.0, ~3 years since update) — [Universe](https://universe.roboflow.com/atm/hijab-dataset); fashion-wwutm v1 796/77/38 split, Nov 2023 — [Universe](https://universe.roboflow.com/fashion-wwutm/hijab-oqw4n/dataset/1); Salih classification, CC BY 4.0 — [Universe](https://universe.roboflow.com/salih-6yfev/hijab-classification)
- No thobe-labelled dataset was found, and a search for thobe/galabeya/Saudi + keypoint returned only generic human-pose sets (e.g. yolotest "Pose Detection", 3,045 images, CC BY 4.0; summa "Pose-detection", 748 images) whose clothing content is not described — [yolotest](https://universe.roboflow.com/yolotest-9mvkz/pose-detection-vv8cj), [summa](https://universe.roboflow.com/summa-rtrfa/pose-detection-9nkk8-pjdop)
- Licence rules: Universe datasets are governed by the licence on the project landing page — [Roboflow docs](https://docs.roboflow.com/universe/download-a-universe-dataset); public datasets without another licence fall under the Platform Dataset License 1.0 — [Roboflow](https://roboflow.com/platform-dataset-license-1-0)

### Inferences
- (Inference) For loose-clothing robustness, HomeRehab AI would need its own small labelled test set (e.g. consented volunteers in abaya/galabeya doing arm and shoulder exercises from frontal and diagonal angles). Universe offers none.
- (Inference) The abaya/hijab images could feed a person-detector or "view trust" stress test (does MediaPipe still find shoulders/hips?). Results would need manual keypoint annotation first, and the CC BY 4.0 attribution would apply.

### Gaps
- Image counts and licences for ctrlspace, all-1 and visual-appearance were not visible.
- Could not inspect images to see whether any generic pose set happens to contain loose or traditional clothing.
- No dataset found that varies the camera angle (frontal vs diagonal) for arm/shoulder exercises.

## Do the images come from frames of the same few videos (leakage risk)?

### Takeaway
No project snippet I saw describes how images were collected or how the train/valid/test split was made. Roboflow's default is a random split of images. For small exercise sets (45 to 2.8k images), frames taken from a few videos are likely, so reported mAPs (80.2%, 92.7%, up to 99.5% on a 46-image set) should be treated as optimistic. This is an inference, not a documented fact.

### Cited Findings
- Falling pose estimation (humna-pose-data): 635 images, single "person" class, mAP@50 80.2%, precision 81.7%, recall 73.1% — [Universe project](https://universe.roboflow.com/humna-pose-data/falling-pose-estimation)
- yolov8-pose fall (object-2pvdd): 474 images, fall / not-fallen, mAP@50 92.7% — [Universe project](https://universe.roboflow.com/object-2pvdd/yolov8-pose-utovc-cx2po)
- A generic pose project with 46 images reports mAP@50 99.5% — [search result set](https://universe.roboflow.com/viswanadh/pose-estimation-i4f6o) (the snippet did not tie the figure to a specific project, so the attribution is uncertain)
- The only split counts seen are for a hijab set: 796/77/38 (~88/8/4%) — [Universe](https://universe.roboflow.com/fashion-wwutm/hijab-oqw4n/dataset/1)
- Pose Counting Repetition shows 458 vs 1,085 images in different listings, so versions differ — [Universe](https://universe.roboflow.com/lftnnisa/pose-counting-repetition)

### Inferences
- (Inference) Names like "Pose Counting Repetition", "squat-plank" and "Lift-NoLift" suggest frames taken from exercise videos. With Roboflow's random image split, near-duplicate neighbouring frames from the same person land in both train and test, which inflates the scores. None of the projects documents a split by person or by video.
- (Inference) For HomeRehab AI's evaluation, splitting by participant (as with the stopwatch study kit) is stricter than anything visible on Universe. That is a point the report can make in its favour.
- (Inference) mAP@50 for keypoint models on Universe uses OKS-based matching. It is not comparable to rep-count accuracy or to sit-to-stand / TUG timing error, which are the clinically meaningful metrics for HomeRehab AI.

### Gaps
- Split method, data source (videos vs stills), number of distinct people and consent status are not stated in any snippet seen; the pages themselves were unreachable (403).
- Last-updated dates are missing for most projects; only version-generation dates (Jun 2022, Nov 2023, Dec 2023) and one 2026 citation year were visible.
