# Open-source GitHub projects similar to HomeRehab AI (camera exercise coaching, home rehab, rep counting, sit-to-stand / TUG automation)

Scope note: star counts, licences and last-push dates come from the GitHub REST API (`api.github.com/search/repositories`), fetched 15 Dec 2026, unless marked otherwise. "pushed_at" is the last push to any branch, which stands in for "last commit". Licence "none" means the API returned no licence (`null`). Where a README says something different from the API, both are given. Anything marked (inference) is my reading and not a stated fact.

## 1. Evidence table: the most relevant and most-starred projects

### Takeaway
The open-source field splits into three groups. (a) Research-grade biomechanics and assessment code with real validation: OpenCap, Sports2D, Sit2Stand, and the KIMORE/UI-PRMD graph-network models. (b) Academic repetition counters: TransRAC and PoseRAC. (c) Many small MediaPipe hobby or hackathon apps for fitness or physio, mostly with 0-35 stars and no evaluation. No project found combines on-device phone pose, a reference rep recorded by a clinician and compared with DTW, abstention, Arabic feedback, camera-timed 5xSTS, 30s-STS and TUG, and FHIR export.

### Cited Findings
Ordered roughly by relevance × stars.

| # | Project | URL | Stars | Last push | Platform | Pose model | Licence | Target |
|---|---|---|---|---|---|---|---|---|
| 1 | OpenCap (opencap-core; README now lives under the opencap-org org) | https://github.com/stanfordnmbl/opencap-core | 398 (repo page) | not visible on page | iOS recording app + web app + cloud processing; can also run locally (Win10/Ubuntu) | OpenPose and MMPose folders + LSTM marker augmenter | Apache-2.0 | Biomechanics research, clinical movement analysis |
| 2 | Sports2D | https://github.com/davidpagnon/Sports2D | 369 | 2026-12-11 | Python desktop (Win/Linux/macOS), webcam or video; limited HF online demo | RTMPose via RTMLib | BSD-3-Clause | Sports, research; README lists "clinical assessment (gait analysis in doctor's office)" as a use case |
| 3 | TransRAC (CVPR 2022 oral) | https://github.com/SvipRepetitionCounting/TransRAC | 120 | 2025-02-07 | Python research code | Video transformer (RGB, not a pose model) | Apache-2.0 | Generic repetitive-action counting (RepCount dataset) |
| 4 | Pose Trainer (Chen & Yang) | https://github.com/stevenzchen/pose-trainer | 94 | 2021-09-05 | Windows-only Python + OpenPose | OpenPose 1.7.0 | GPL-3.0 | Gym form correction (bicep curl, front raise, shoulder press, shoulder shrug) |
| 5 | Exercise Counter with YOLOv8 on Jetson | https://github.com/yuyoujiang/Exercise-Counter-with-YOLOv8-on-NVIDIA-Jetson | 89 | 2023-12-07 | Python on NVIDIA Jetson edge device | YOLOv8-pose | Apache-2.0 | Fitness rep counting demo |
| 6 | Liao/Vakanski deep-learning rehab assessment | https://github.com/avakanski/A-Deep-Learning-Framework-for-Assessing-Physical-Rehabilitation-Exercises | 75 | 2023-12-20 | Jupyter / Python | None (uses Vicon and Kinect skeletons from UI-PRMD) | API: none; README states MIT (conflict) | Clinical rehab exercise-quality scoring |
| 7 | Rep-Counter (PoseNet) | https://github.com/abishekvashok/Rep-Counter | 70 | 2021-10-12 | Python | PoseNet | Apache-2.0 | Fitness |
| 8 | STGCN-rehab (Deb et al., IEEE TNSRE 2022) | https://github.com/fokhruli/STGCN-rehab | 47 | 2026-12-11 | Python / TensorFlow 2 research code + demo.py | None (skeleton input) | MIT | Clinical rehab assessment (KIMORE, UI-PRMD) |
| 9 | RepDetect | https://github.com/giaongo/RepDetect | 33 | 2023-12-11 | Android (Kotlin), on-device | MediaPipe Pose (33 landmarks); also lists ML Kit pose packages | Apache-2.0 | Fitness + 2 yoga poses |
| 10 | physio-pose | https://github.com/samkit-jain/physio-pose | 33 | 2019-11-23 | Python | not stated in API metadata | none | Physiotherapy exercises |
| 11 | EGCN (IJCAI 2022) | https://github.com/bruceyo/EGCN | 25 | 2023-03-01 | Python research code | None (skeleton input) | BSD-2-Clause | Clinical rehab assessment (KIMORE, UI-PRMD) |
| 12 | PoseRAC | https://github.com/MiracleDance/PoseRAC | 22 | 2023-04-20 | Python research code | Pose landmarks (RepCount-pose) | MIT | Repetition counting |
| 13 | sit2stand-analysis (Stanford NMBL) | https://github.com/stanfordnmbl/sit2stand-analysis | 21 | 2023-06-20 | Analysis scripts (HTML/Python notebooks) | OpenPose (25 keypoints) | none | Population health / 5xSTS |
| 13b | sit2stand web app | https://github.com/stanfordnmbl/sit2stand | 4 | 2025-08-26 | Web app (sit2stand.ai): browser recording, then cloud upload | OpenPose | none | 5xSTS at home |
| 14 | sit2standpy (Pfizer) | https://github.com/pfizer-opensource/sit2standpy | 9 | 2021-05-06 | Python library | none; sensor-based (inference: wearable accelerometer, not camera) | MIT | Sit-to-stand transition detection |
| 15 | physio-posenet | https://github.com/debelyoo/physio-posenet | 8 | 2023-03-02 | In-browser TensorFlow.js | PoseNet | none | Real-time pose check for physio exercises |
| 16 | RepCounterSDK | https://github.com/NazarKozak/RepCounterSDK | 6 | 2026-06-13 | Swift / iOS, on-device, "no SDK key, no cloud" | Apple Vision body pose | MIT | Fitness rep counting SDK |
| 17 | tug-app + tug-server | https://github.com/cjmoeller/tug-app ; https://github.com/cjmoeller/tug-server | 3 / 4 | 2019-09-17 | Android app (Java) + Python server | not stated (inference: phone sensors, not a pose model) | none | TUG test |
| 18 | TUG automation with smartphones and smartwatches (Matey-Sanz et al., IEEE JBHI 2024) | https://github.com/GeoTecINIT/tug-automation-sp-sw-rp | 1 | 2024-11-07 | Python, Jupyter, TFLite models for phone and watch | none (IMU accelerometer and gyroscope) | Apache-2.0 (code), ODC-By (data) | Older adults / TUG |
| 19 | AI_Rehab_System | https://github.com/Yile516/AI_Rehab_System | 3 | 2026-08-31 | Python | MediaPipe 3D landmarks + scikit-learn | none | Elderly STS and fall risk |
| 20 | Seido (hackathon winner, Mountain Madness 2026) | https://github.com/ryanraen/Seido | 3 | 2026-03-03 | React/TS web app, in-browser pose | MediaPipe | none | Home physio coach |
| 21 | FlexiPose | https://github.com/JayeshBainwad/FlexiPose | 3 | 2025-09-07 | Android (Kotlin, CameraX, Firebase) | MediaPipe Pose Landmarker | NOASSERTION | Physiotherapy |
| 22 | RehabAI (Poorvi80) | https://github.com/Poorvi80/RehabAI | 0 | 2026-05-01 | Web (HTML/JS) + Node/Express + MongoDB | MediaPipe Pose | API: none; README: MIT | Home physio coaching |

Sources: GitHub API search results for [physiotherapy pose](https://api.github.com/search/repositories?q=physiotherapy+pose&sort=stars&order=desc&per_page=15), [exercise counter pose](https://api.github.com/search/repositories?q=exercise+counter+pose+in:name,description&sort=stars&order=desc&per_page=15), [sit-to-stand / TUG](https://api.github.com/search/repositories?q=%22sit+to+stand%22+OR+sit2stand+OR+%22timed+up+and+go%22&sort=stars&order=desc&per_page=15), [named repos](https://api.github.com/search/repositories?q=repo:davidpagnon/Sports2D+repo:SvipRepetitionCounting/TransRAC+repo:stevenzchen/pose-trainer+repo:fokhruli/STGCN-rehab+repo:giaongo/RepDetect+repo:bruceyo/EGCN+repo:MiracleDance/PoseRAC); [opencap-core page](https://github.com/stanfordnmbl/opencap-core); [Sports2D README](https://github.com/davidpagnon/Sports2D); [Pose Trainer README](https://github.com/stevenzchen/pose-trainer); [avakanski README](https://github.com/avakanski/A-Deep-Learning-Framework-for-Assessing-Physical-Rehabilitation-Exercises); [RepDetect README](https://github.com/giaongo/RepDetect); [Seido README](https://github.com/ryanraen/Seido); [RehabAI README](https://github.com/Poorvi80/RehabAI); [GeoTecINIT README](https://github.com/GeoTecINIT/tug-automation-sp-sw-rp).

- The GitHub search for "physiotherapy pose" returns 110 repositories. The top one has 33 stars (physio-pose, last push 2019); everything else has 8 or fewer. Most of the 2026 entries are student or hackathon projects with 0-3 stars — [GitHub API](https://api.github.com/search/repositories?q=physiotherapy+pose&sort=stars&order=desc&per_page=15)
- The search for "rehabilitation exercise pose estimation" returns 17 repositories, every one with 0-2 stars. Most were pushed in 2026, which points to a recent burst of student MediaPipe rehab apps (e.g., RehabBuddy, RehabVision, PhysioWise AI, SmartPhysioML) — [GitHub API](https://api.github.com/search/repositories?q=rehabilitation+exercise+pose+estimation&sort=stars&order=desc&per_page=15)
- Pose Trainer's README says the code is experimental, no longer maintained, and "not expected to work". It is offered as a learning reference only — [Pose Trainer](https://github.com/stevenzchen/pose-trainer)
- Stanford NMBL's OpenCap-related analysis repos are still active in late 2026: opencap-fshd-dm-analysis has 11 stars, MIT, pushed 2026-11-18, and NMD_Detection_Quantification ("deep learning models that detect neuromuscular disease … from video-derived biomechanics") was pushed 2026-12-12 — [GitHub API](https://api.github.com/search/repositories?q=opencap+user:stanfordnmbl&sort=stars&per_page=10)

### Inferences
- (inference) Star counts in this niche are low. Only OpenCap and Sports2D pass about 350. A well-documented HomeRehab AI repo would be competitive on visibility, but "most-starred" is a weak proxy for clinical relevance here.
- (inference) The closest architectural matches to HomeRehab AI are small, unvalidated projects: Seido, RehabAI, physio-posenet, FlexiPose, RepDetect, RepCounterSDK. The closest evaluation-rigour matches are OpenCap, Sit2Stand and the KIMORE/UI-PRMD models, and none of those is a coaching app.

### Gaps
- OpenCap's last-commit date wasn't visible on the repo page, and the API search under `stanfordnmbl` did not return opencap-core (the repo appears to have moved to `opencap-org`).
- samkit-jain/physio-pose, Rep-Counter and the YOLOv8 Jetson README were not opened, so their exact pose model and method are taken from API descriptions only.
- Commercial products (Kemtai, Exer Health, Sword, Hinge) are excluded because no public code was found for them.

## 2. Evaluation: accuracy, reference standard, person-level split, external datasets

### Takeaway
Only the research projects report accuracy, and their references are motion capture (OpenCap, Sit2Stand), dataset labels (KIMORE/UI-PRMD, RepCount) or manual video annotation (TUG studies). None found uses a stopwatch-timed clinician reference for 5xSTS or TUG from phone video. None documents a sealed person-level test set with pass rules fixed before results. The app-style repos report no accuracy at all.

### Cited Findings
- **Sit2Stand** (npj Digital Medicine 2023): OpenPose on smartphone video was validated against 8-camera marker-based motion capture (OpenSim) in only 11 healthy adults (age 27.7 ± 3.4). Reported correlations: STS time R = 0.997; max trunk angle vs lumbar flexion R = 0.583 and vs lumbar bending R = 0.702. No ICC or absolute error is given. No stopwatch or clinician scoring reference. No train/test split. Field data: 405 participants analysed out of 493 submitted, from 35 US states — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- **OpenCap**: The repo cites Uhlrich et al. 2022 bioRxiv (doi 10.1101/2022.07.07.499061) and gives no accuracy numbers on the page — [opencap-core](https://github.com/stanfordnmbl/opencap-core). A secondary review reports a mean absolute error of 4.5° in joint angles vs marker-based mocap across walking, squatting, sit-to-stand and drop jumps with two iPhones, and RMSE 2.0–10.2° — [MDPI Sensors 2024](https://www.mdpi.com/1424-8220/24/10/3091). OpenCap Monocular is reported at 4.8° MAE for rotational DOFs (secondary mention) — [search summary citing arXiv 2507.08268](https://arxiv.org/html/2507.08268v2). The primary PLOS paper was not opened directly, so treat 4.5° as secondary-sourced.
- **Sports2D**: The README admits validation studies are "generally lacking and of limited quality". It cites third-party results: walking errors of 1–10°, ankle/knee RMSE about 5° and hip about 8° in a one-subject study (Jia et al. 2026), and Wade et al. 2023 offsets of ankle −8.8°, knee 1.5°, hip −4.1°. Hinge joints agree best and the ankle worst — [Sports2D](https://github.com/davidpagnon/Sports2D)
- **STGCN-rehab**: The README reports no metrics and does not state whether the split is cross-subject or random. Datasets are KIMORE and UI-PRMD — [STGCN-rehab](https://github.com/fokhruli/STGCN-rehab)
- **Liao/Vakanski framework**: UI-PRMD "10 movements performed by 10 healthy subjects" captured with Vicon (and Kinect). The README does not explain how correct/incorrect labels were assigned and states no split protocol or metrics — [avakanski repo](https://github.com/avakanski/A-Deep-Learning-Framework-for-Assessing-Physical-Rehabilitation-Exercises)
- KIMORE, unlike UI-PRMD, "is collected with real patient subjects and … also provides clinical evaluation" (search summary of benchmark paper) — [arXiv 2507.21018](https://arxiv.org/pdf/2507.21018). A standardized benchmark (Rehab-Pile) says its datasets, code and results are public — [arXiv 2507.21018](https://arxiv.org/pdf/2507.21018)
- **TransRAC / PoseRAC**: On RepCount, TransRAC reports MAE 0.44 and OBO 0.29. PoseRAC reports OBO 0.56 vs TransRAC's 0.29 on RepCount-pose. A joint-angle variant reports MAE 0.211 and OBO 0.599 — [PoseRAC arXiv 2303.08450](https://arxiv.org/abs/2303.08450); [arXiv 2308.08632](https://doi.org/10.48550/arXiv.2308.08632). The TransRAC repo notes a 2024 discussion with the RepNet authors about the evaluation setting (search summary) — [TransRAC](https://github.com/SvipRepetitionCounting/TransRAC)
- **Pose Trainer**: arXiv abstract mentions over 100 videos of correct and incorrect form, with "geometric-heuristic and machine learning algorithms". The abstract states no accuracy and no person-level split — [arXiv 2006.11718](https://arxiv.org/abs/2006.11718)
- **TUG with phone and watch IMUs** (Matey-Sanz et al., IEEE JBHI 28(11) 2024): the reference is manual timing by visual inspection of video. The paper reports inter-subject RMSE (Table IV) and ICC(2,1) (Table V), but the README does not quote the numbers — [GeoTecINIT repo](https://github.com/GeoTecINIT/tug-automation-sp-sw-rp)
- **TUG subtask segmentation from video** (Banarjee et al., Innovation in Aging 2025 supplement abstract): AlphaPose + MotionBERT on a frontal GoPro, 17 older adults × 4 trials. Against research-assistant manual segmentation, Spearman ρ = 0.479. No ICC, total-TUG error or code link — [PMC12762308](https://pmc.ncbi.nlm.nih.gov/articles/PMC12762308/)
- **vTUG** (Savoie et al.): Mask R-CNN + DMHS 3D pose, average error below 0.15 s against hand-labelled ground truth (search summary) — [UNB thesis](https://unbscholar.lib.unb.ca/items/8735d161-e881-44f1-b01f-164e71d45498)
- **RepDetect, Seido, RehabAI, FlexiPose**: no quantitative accuracy reported. RepDetect notes that similar exercises can be confused and yoga accuracy "may need improvement". Seido's only external signal is a hackathon win — [RepDetect](https://github.com/giaongo/RepDetect); [Seido](https://github.com/ryanraen/Seido); [RehabAI](https://github.com/Poorvi80/RehabAI)

### Inferences
- (inference) HomeRehab AI's evaluation design (person-level split, sealed test set, pre-registered pass rules, stopwatch reference for STS/TUG) is stricter in protocol than anything found among open-source repos. Sit2Stand's lab validation used n = 11 young healthy adults and correlation only. That gap is a defensible novelty claim, as long as HomeRehab AI's own sample size is reported honestly.
- (inference) Correlation-only reporting (Sit2Stand R, Banarjee ρ) is a known weakness. Reporting ICC plus Bland-Altman limits in seconds against a stopwatch would set HomeRehab AI apart.

### Gaps
- Exact OpenCap primary numbers (PLOS Comp Bio 2023) and Matey-Sanz Table IV/V values were not retrieved.
- Whether KIMORE/UI-PRMD papers (STGCN-rehab, EGCN) use leave-subject-out was not confirmed from READMEs.

## 3. Abstention and camera-view / quality checks before feedback

### Takeaway
No coaching app found abstains in real time when the view or calibration makes a joint angle untrustworthy. They all give feedback whenever landmarks exist. The closest analogues are offline quality filters: Sports2D's likelihood thresholds and 2D-plane warning, OpenCap's calibration and checker utilities, and Sit2Stand excluding about 17% of videos after the fact for camera angle or framing.

### Cited Findings
- Sports2D's default quality control: keypoint likelihood 0.3, average person likelihood 0.5, minimum 30% of keypoints, Hampel outlier rejection, interpolation of gaps under 10 frames, 6 Hz Butterworth. Hip and knee angles beyond 135° are flagged as imprecise. Results are "acceptable only if the persons move in the 2D plane (sagittal or frontal)". Left/right swaps are not corrected — [Sports2D](https://github.com/davidpagnon/Sports2D)
- Sit2Stand excluded 84 of 489 processed videos, with overlapping reasons: planar camera angle 34, long pause 29, too close/out of frame/obstructed 25, using arms 20, cushioned chair 2, loose skirt 1. A further 4 failed OpenPose. For 32 participants with 3, 4 or 6 detected cycles, mean cycle time × 5 was substituted. These exclusions were applied after upload, not as live abstention — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- OpenCap ships `CameraIntrinsics`, `main_calcIntrinsics.py` and `utilsChecker.py`, but the page does not describe the quality thresholds — [opencap-core](https://github.com/stanfordnmbl/opencap-core)
- RehabAI's only "camera validation" step is granting camera permission. It checks nothing about lighting, framing or distance — [RehabAI](https://github.com/Poorvi80/RehabAI)
- RepDetect shows a confidence percentage for yoga poses, turning green above 90% — [RepDetect](https://github.com/giaongo/RepDetect)
- Seido README mentions no camera-quality checks — [Seido](https://github.com/ryanraen/Seido)

### Inferences
- (inference) Sit2Stand's exclusion list doubles as an empirical list of the failure modes HomeRehab AI's abstention gate should catch live (camera angle, framing, occlusion, arm use, pauses). Citing it makes a strong justification for abstaining.
- (inference) Sports2D's 2D-plane caveat backs HomeRehab AI's design choice that single-camera joint angles are only trustworthy in certain views.

### Gaps
- Not checked: whether any MediaPipe app reads per-landmark `visibility`/`presence` to suppress feedback. That needs a code read, which was out of scope (no cloning).

## 4. Feedback language; Arabic or Middle-East focus

### Takeaway
No Arabic-first or Middle-East-focused open-source camera physio project was found. Every project with visible UI text is English, and READMEs rarely state the feedback language.

### Cited Findings
- A search for Arabic, Saudi or Egyptian MediaPipe physiotherapy repositories found no Arabic-UI GitHub project. The nearest hit was a Umm Al-Qura University project document on home knee/arm exercises with pose estimation, with no stated Arabic UI or public repo — [UQU document](https://drive.uqu.edu.sa/up/forms/cis/19197/343172/cwP8XuGFtr_1588789571_GN1NKL0eOW.pdf)
- Seido uses cloud voice (ElevenLabs, Vapi) and does not state its languages — [Seido](https://github.com/ryanraen/Seido)
- The Sit2Stand paper does not report UI languages; participants were US-based — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- One 2026 project (GuilhermePinheiro18) has a Portuguese description, the only non-English one seen — [GitHub API](https://api.github.com/search/repositories?q=physiotherapy+pose&sort=stars&order=desc&per_page=15)

### Inferences
- (inference) Arabic-first voice and text coaching, plus an Arabic pain red-flag text model, looks unoccupied in open source. This is a clear differentiator, though absence from GitHub search is not proof that no closed-source equivalents exist.

### Gaps
- GitHub search for Arabic-language READMEs (Arabic keywords) was not run. Closed regional products were not surveyed.

## 5. Clinician in the loop and health-record standards (FHIR / HL7)

### Takeaway
None of the projects found exports HL7 FHIR. Clinician features are thin: a physio directory in RehabAI, patient-facing PDF summaries in Seido. The research tools (OpenCap, Sit2Stand) are researcher-facing rather than therapist-prescription tools. Nothing found uses a clinician-recorded per-patient reference rep. The closest is Pose Trainer's per-exercise DTW notebooks against reference recordings.

### Cited Findings
- RehabAI: physiotherapist directory (`physio.html`, `GET/POST /api/physio`) and a pain-rating form. No clinician dashboard, session review or prescriptions — [RehabAI](https://github.com/Poorvi80/RehabAI)
- Seido: exportable patient session summaries (jsPDF) generated with Gemini. No clinician features — [Seido](https://github.com/ryanraen/Seido)
- Sit2Stand: self-guided participants, videos recorded by untrained helpers, no clinician involvement — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- Pose Trainer contains `DTW-*.ipynb` notebooks per exercise, which suggests DTW comparison against recorded examples, but the README does not confirm the method — [Pose Trainer](https://github.com/stevenzchen/pose-trainer)
- Therap-Ease describes "patient monitoring" in its repo description. Not opened — [GitHub API](https://api.github.com/search/repositories?q=physiotherapy+pose&sort=stars&order=desc&per_page=15)

### Inferences
- (inference) The combination of a physiotherapist portal, a clinician-recorded reference rep with DTW, and FHIR export has no open-source precedent among the projects reviewed. Pose Trainer is the nearest prior art for DTW against reference form (a generic reference, not per patient).

### Gaps
- Did not search specifically for "FHIR" + "pose" repos, or check whether any rehab app uses openEHR or other standards.

## 6. Privacy: on-device vs cloud; video storage

### Takeaway
The research pipelines (Sit2Stand, OpenCap) upload video to cloud servers, and Sit2Stand even publishes the videos as open data. Several small apps run pose on-device (RepDetect, RepCounterSDK, physio-posenet, Seido's pose step), but Seido sends session data to cloud LLM and voice services. No project found explicitly documents "no video stored" as a design guarantee, apart from RepCounterSDK's "no cloud" claim.

### Cited Findings
- Sit2Stand videos were uploaded to the cloud for processing, and "STS videos, demographics, and health metrics are publicly available". Consent was digital under Stanford IRB-59455 — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- OpenCap: cloud processing of app-recorded sessions, free for academic research. Results are written back to a cloud database. Local processing is possible — [opencap-core](https://github.com/stanfordnmbl/opencap-core)
- RepCounterSDK: "Count exercise reps on-device, for free — no SDK key, no cloud" — [GitHub API](https://api.github.com/search/repositories?q=exercise+counter+pose+in:name,description&sort=stars&order=desc&per_page=15)
- Seido: pose runs in the browser, but Gemini, ElevenLabs and Vapi are cloud services. What gets sent is unspecified — [Seido](https://github.com/ryanraen/Seido)
- RehabAI: results go to MongoDB (local or cloud), with JWT kept in localStorage. Video storage is not stated — [RehabAI](https://github.com/Poorvi80/RehabAI)
- RepDetect: Room (on-device) database for plans and results — [RepDetect](https://github.com/giaongo/RepDetect)
- FlexiPose uses Firebase (from the description) — [GitHub API](https://api.github.com/search/repositories?q=physiotherapy+pose&sort=stars&order=desc&per_page=15)

### Inferences
- (inference) HomeRehab AI's "on-device pose, no video stored" stance is the opposite of the best-validated STS tool (Sit2Stand, cloud plus public videos). That trade-off is worth stating explicitly: privacy gained, at the cost of no post-hoc video audit.

### Gaps
- None of the app READMEs gives retention or encryption policies, so privacy claims could not be verified without reading the code.

## 7. Sit-to-stand and TUG automation projects

### Takeaway
Sit2Stand (Stanford) is the only well-known open-source camera-based 5xSTS tool, and it was validated against mocap (n = 11, R = 0.997 for time), not against clinicians or stopwatches. Open-source TUG automation is mostly IMU-based (Matey-Sanz 2024; tug-app 2019). Video-based TUG work (vTUG, Banarjee 2025, tugturn 2026, SAIL-TUG) is academic, with no confirmed public GitHub code. No open-source 30-second STS camera timer was found.

### Cited Findings
- Sit2Stand: web app plus analysis repos, OpenPose, 5xSTS time and trunk kinematics, 405 home participants. The lab validation is in Section 2 — [Stanford Mobilize](https://mobilize.stanford.edu/?p=6155); [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- Mean 5xSTS time at home was 11.4 ± 3.4 s, vs 7.5 ± 2.4 s in Bohannon's lab norms — [PMC9985590](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985590)
- tugturn (arXiv 2602.21425, Feb 2026): Python CLI for markerless 3D TUG phase segmentation, configured by TOML, with HTML/CSV reports, also reachable from the vailá GUI. The abstract names no pose model or validation, and no repo URL was confirmed — [arXiv 2602.21425](https://arxiv.org/abs/2602.21425)
- SAIL-TUG: 404 TUG videos from hospitals, communities and nursing homes, with 2D pose annotations on 38,098 images (16 keypoints). Distributed via a Fudan lab page, not GitHub (search summary) — [Fudan IBICAS](https://ibicas.fudan.edu.cn/sjjgk/list.htm)
- GeoTecINIT: phone and smartwatch IMU TUG with TFLite CNNs, referenced against manual video timing — [GeoTecINIT](https://github.com/GeoTecINIT/tug-automation-sp-sw-rp)
- Banarjee 2025: video TUG subtasks, ρ = 0.479 vs manual annotation, no code — [PMC12762308](https://pmc.ncbi.nlm.nih.gov/articles/PMC12762308/)
- Yile516/AI_Rehab_System: MediaPipe 3D knee, hip and trunk angles during STS, with scikit-learn stage classification and fall-risk flags. No evaluation stated in the description — [GitHub API](https://api.github.com/search/repositories?q=%22sit+to+stand%22+OR+sit2stand+OR+%22timed+up+and+go%22&sort=stars&order=desc&per_page=15)
- pfizer-opensource/sit2standpy: "framework for detecting sit-to-stand transitions" (MIT, last push 2021) — [GitHub API](https://api.github.com/search/repositories?q=%22sit+to+stand%22+OR+sit2stand+OR+%22timed+up+and+go%22&sort=stars&order=desc&per_page=15)

### Inferences
- (inference) A phone-camera tool that times 5xSTS, 30s-STS and TUG on-device and is validated against a stopwatch with a person-level split would fill a real gap. Sit2Stand covers 5xSTS only, in the cloud, against mocap. TUG open source is IMU-based.

### Gaps
- Did not confirm whether tugturn's code is public (it may be inside the vailá toolbox). Savoie's vTUG code availability is unknown.

## 8. Notable academic systems with public code

### Takeaway
The academic systems worth citing with public code are OpenCap, Sports2D, Sit2Stand, STGCN-rehab, EGCN, the Liao/Vakanski framework (rehab quality scoring) and TransRAC/PoseRAC (rep counting). The rehab-scoring models are trained on lab skeleton datasets (Kinect/Vicon), not phone video, and ship no patient-facing app.

### Cited Findings
- EGCN: Ensemble-based GCN for skeleton rehab assessment on KIMORE and UI-PRMD (IJCAI 2022) — [EGCN](https://github.com/bruceyo/EGCN); [IJCAI 2022](https://www.ijcai.org/proceedings/2022/0511.pdf)
- STGCN-rehab: Deb et al., IEEE TNSRE vol 30, pp 410-419, 2022. Includes `demo.py` but no app — [STGCN-rehab](https://github.com/fokhruli/STGCN-rehab)
- Liao, Vakanski & Xian, IEEE TNSRE 28(2):468-477, 2020 — [avakanski repo](https://github.com/avakanski/A-Deep-Learning-Framework-for-Assessing-Physical-Rehabilitation-Exercises)
- Sports2D: Pagnon & Kim, JOSS 9(101):6849, 2024 — [Sports2D](https://github.com/davidpagnon/Sports2D)
- A 2026 Chalmers master's thesis evaluated MediaPipe Pose for home rehab monitoring against optical motion capture. It concluded MediaPipe is a useful low-cost component for selected tasks but not uniformly accurate (search summary) — [Chalmers ODR](https://odr.chalmers.se/bitstreams/6e3607e0-8e8c-4f7f-b33e-c92bfab18210/download)
- physiocore (PyPI): "computer vision based exercise tracker that uses mediapipe and opencv-python" for physiotherapy (search summary) — [PyPI physiocore](https://pypi.org/project/physiocore)

### Inferences
- (inference) For HomeRehab AI's related-work section, the strongest comparators are: Sit2Stand (STS timing validity), OpenCap (smartphone biomechanics accuracy), Sports2D (an explicit single-camera plane limitation that supports abstention), STGCN-rehab/EGCN (rehab scoring on KIMORE with clinical scores), and Pose Trainer (DTW against reference form).

### Gaps
- No public code was found for Kemtai, Exer, Sword or Hinge-style commercial systems, so they are excluded per scope.
- PhysioCore's GitHub repo, licence and stars were not retrieved.
