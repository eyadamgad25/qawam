# Public datasets for three HomeRehab AI data gaps (shoulder/arm multi-view, loose/traditional clothing pose, Egyptian-Arabic speech)

Scope note: research done December 2026 with web search and fetch only. Nothing was downloaded. Already known to the project and NOT re-listed as new: Fit3D, REHAB24-6, KIMORE, KERAAL, UCOPhyRehab++, REHAB26 (the arXiv paper "Impact of Patient Orientation in Single- and Multi-View Camera Environments" appears to be the REHAB26-ViewAngles source: 5 participants, 11 body orientations, 1,650 repetitions, Arm Abduction and Shoulder Extension — [arXiv 2609.35726](https://arxiv.org/pdf/2609.35726)). "Not stated" means I looked and found no licence text. It does not mean the dataset is unlicensed.

## Gap 1: Shoulder/arm exercises, several camera angles (incl. diagonal), ideally with 3D ground truth

### Takeaway
I found no open-licence dataset that has all of these at once: shoulder/arm exercises, a diagonal RGB view and marker mocap. The closest are MoVi (4-view video plus mocap; its own licence terms), FLEX (5-view, 3D pose; academic-only, gated) and UI-PRMD (Vicon plus Kinect shoulder exercises; ODC-PDDL, but RGB video not confirmed). The 2026 Mendeley "Seven Fitness Exercises" set is CC BY 4.0 and has a real diagonal view, but its labels are only good or bad form, with no 3D data.

### Cited Findings
**Shortlist (new candidates)**

| # | Dataset | Licence (as found) | Commercial? | Size | Views / modality | Ground truth | Access | Year |
|---|---|---|---|---|---|---|---|---|
| 1 | UI-PRMD (Univ. of Idaho) | Open Data Commons PDDL v1.0 (per search summary of official page) | Yes under PDDL (inference from licence type) | 10 healthy subjects x 10 exercises x 10 reps | Vicon optical (39 joints) + Kinect (22 joints); ASCII txt | Vicon 3D joint positions/angles | Was a free download; official page now redirects to a 404 (Dec 2026) | 2018 |
| 2 | VIDIMU | CC BY 4.0 | Yes (CC BY) | 54 healthy young adults on video, 16 also with IMUs, 13 activities | 1 low-resolution commodity camera + 5 IMUs | IMU-derived kinematics (not marker mocap) | Zenodo, open; v2.0.0 is record 15075076 | 2023 |
| 3 | PHYTMO | CC BY 4.0 (article and Zenodo) | Yes (CC BY) | 30 volunteers aged 20-70; 6 exercises + 3 gaits; main file ~3.7 GB | 4 NGIMU IMUs + 8 OptiTrack Prime 13 cameras at 100 Hz; **no RGB video described** | OptiTrack markers (<1 mm calibration error) | Zenodo 6319979, open | 2022 |
| 4 | IntelliRehabDS (IRDS) | Paper is CC BY 4.0; older Zenodo v1.0.0 was "Restricted"; licence on current record 4610859 not confirmed | Unclear | not captured | Kinect | Kinect skeleton | Zenodo | 2021 |
| 5 | Toronto Rehab Stroke Pose (TRSP) | Not stated; no access route found | Unclear | 10 healthy + 9 stroke survivors | Kinect, seated upper-limb robot tasks | 3D Kinect pose estimates + expert compensation labels | Contact the author (Dolatabadi) | 2018 |
| 6 | EHE (Elderly Home Exercise) | Not stated | Unclear | 869 reps, 25 older adults, 6 exercises | Kinect v2 | Kinect skeleton | Original EHE repo (ref. 41 in arXiv 2507.21018) | ~2018 |
| 7 | MM-Fit | Not stated in results (check Zenodo 10.5281/zenodo.7672767) | Unclear | 20 workout sessions; 10 home exercises incl. lateral shoulder raises | Video + smartwatch/IMU + 3D pose estimates | Pose estimates (not mocap) | Zenodo / Edinburgh | 2020 paper; video on Zenodo 2023 |
| 8 | Multi-View Raw Video Dataset of Seven Fitness Exercises (Mendeley kgbb3yn47p v3) | **CC BY 4.0** | Yes (CC BY) | 26 subjects; 7 exercises incl. dumbbell shoulder press, biceps curl, overhead triceps extension | **Front, side and diagonal** RGB | Manual good/bad form labels only (no 3D) | Mendeley Data, open | Aug 2026 |
| 9 | FLEX (fitness AQA) | Paper CC BY-NC-SA 4.0; dataset gated: "academic purposes only, no commercial exploitation" | No | >7,500 recordings, 20 weight-loaded exercises, 38 subjects | 5-view markerless mocap video, RGB + 3D pose + sEMG | 3D pose (markerless) | Request form | 2025 |
| 10 | MoVi (York BioMotion Lab) | Lab terms: data "owned by and proprietary material of Prof. Dr. Nikolaus Troje"; mocap part under the AMASS licence; citation required | Not confirmed (AMASS terms not opened) | 9 h mocap, 17 h video from **4 viewpoints**, IMU | Multi-view RGB + mocap + IMU | Marker mocap | Lab site, registration (inferred from AMASS) | 2021 |
| 11 | UL-RED (Univ. of Liverpool) | **CC BY 4.0** (all files) | Yes (CC BY) | 10 subjects, 22 exercises, ~5.6 GB | Marker-based + marker-less tracking + depth; camera views not described | Marker mocap | datacat.liverpool.ac.uk/2729, visible to "Anyone" | 2024 data / 2025 paper |
| 12 | Human3.6M | Academic-only licence from an academic address; commercial needs a separate deal | No | (not re-checked) | Multi-view + mocap; not rehab actions | Mocap | Signed EULA | 2014 |
| 13 | NTU RGB+D / 120 | "academic research only... non-commercial"; signed agreement; no redistribution or derived datasets without permission | No | (not re-checked) | Kinect multi-view RGB-D | Kinect skeleton | Request + agreement | 2016/2019 |
| 14 | AIST++ | Annotations CC BY 4.0 (Google); source videos are from the AIST Dance Video DB, which has its own terms | Annotations yes; videos unclear | (not re-checked) | Multi-view dance (no rehab) | Multi-view 3D keypoints/SMPL | Google site | 2021 |

Sources per row:
- UI-PRMD: 10 subjects, 10 movements incl. standing shoulder abduction, extension, internal-external rotation and scaption; Vicon 39 joints, Kinect 22 joints; PDDL v1.0 — [UI-PRMD page via search](https://webpages.uidaho.edu/ui-prmd/), [Vakanski et al. 2018, PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5773117/). Sources disagree on Kinect v1 vs v2. On fetch (Dec 2026) the official URL redirected to uidaho.edu/404.htm.
- VIDIMU: 54 subjects, 16 with IMUs, 13 activities, low-resolution camera, 5 IMUs; ethics approval allowed open publication of video and IMU — [Sci Data 2023](https://www.nature.com/articles/s41597-023-02554-9), [Zenodo v2.0.0](https://zenodo.org/records/15075076), CC BY 4.0 per [UVa portal](https://portaldelaciencia.uva.es/documentos/668fc489b9e7c03b01be069e?lang=eu).
- PHYTMO: exercises are knee flex-extension, squats, hip abduction, **elbow flex-extension, extension of arms over head, squeezing** (no shoulder abduction); no video described; CC BY 4.0 — [PMC9166805](https://pmc.ncbi.nlm.nih.gov/articles/PMC9166805/), [Zenodo 6319979](https://zenodo.org/records/6319979).
- IntelliRehabDS: [Zenodo 4610859](https://zenodo.org/records/4610859), [MDPI Data 2021](https://www.mdpi.com/2306-5729/6/5/46/htm).
- TRSP: [PMC5788403](https://pmc.ncbi.nlm.nih.gov/articles/PMC5788403), [ACM DOI 10.1145/3154862.3154925](https://eudl.eu/doi/10.1145/3154862.3154925).
- EHE: [Papers with Code](https://paperswithcode.com/dataset/ehe), [arXiv 2507.21018](https://arxiv.org/pdf/2507.21018).
- MM-Fit: [Edinburgh research record](https://www.research.ed.ac.uk/en/datasets/mm-fit-dataset-physical-exercise-workout-sessions-video/), [MuJo arXiv](https://arxiv.org/html/2406.03857v3).
- Seven Fitness Exercises: [Mendeley Data v3](https://data.mendeley.com/datasets/kgbb3yn47p/3).
- FLEX: [arXiv 2506.03198](https://arxiv.org/html/2506.03198v4), [GitHub](https://github.com/haoyin116/flex), [project page](https://haoyin116.github.io/FLEX_Dataset).
- MoVi: [York BioMotion Lab](https://www.yorku.ca/research/biomotionlab/?p=531), [PLoS ONE 2021 / PMC8211257](https://pmc.ncbi.nlm.nih.gov/articles/PMC8211257).
- UL-RED: [datacat record 2729](https://datacat.liverpool.ac.uk/2729/), [Sci Data 2025, PMC12062305](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12062305/).
- Human3.6M: [EULA](https://vision.imar.ro/human3.6m/eula.php).
- NTU RGB+D: [ROSE Lab page](https://rose1.ntu.edu.sg/dataset/actionRecognition/).
- AIST++: [Google AIST++ overview](https://google.github.io/aistplusplus_dataset/factsfigures.html), [Motion-X licence PDF](https://motion-x-dataset.github.io/static/license/Motion-X%20License.pdf).

### Inferences
- **Diagonal view plus 3D ground truth, with an open licence:** none confirmed. A realistic plan for HomeRehab is to (a) measure joint-angle error against mocap on frontal/oblique views from MoVi (4 views) or FLEX (5 views) under their academic terms, and (b) use the CC BY 4.0 Mendeley set (true diagonal view) to check view-robustness of the rep counter and form rules without angle ground truth.
- UI-PRMD is the cleanest open licence (PDDL) with Vicon shoulder abduction and scaption. But I found no RGB video in it (the descriptions mention only Vicon and Kinect joint files), so it can test angle logic on 3D skeletons, not MediaPipe on images. The official page now returns a 404; mirrors may exist (unchecked).
- PHYTMO and UL-RED have open CC BY mocap. PHYTMO has no video. UL-RED has "marker-less" data whose camera setup I could not confirm.
- Kinect-only sets (IRDS, TRSP, EHE, NTU) give no accurate 3D ground truth for measuring angle error. They are only useful as extra exercise variety.

### Gaps
- MoVi: exact AMASS licence text (non-commercial?), and whether its action list includes arm raises. Not fetched.
- FLEX: whether the 20 exercises include lateral raise or shoulder press. Not confirmed.
- UL-RED: list of the 22 exercises and the camera setup. The record does not show them.
- MM-Fit licence: not found. Check the Zenodo record.
- Unchecked candidates worth a look: HuMMan, Total Capture, OpenCap validation data, GAITEX ([arXiv 2507.21069](https://arxiv.org/html/2507.21069v2), mostly gait), shoulder-fatigue IMU dataset ([Sci Data 2024](https://link.springer.com/10.1038/s41597-024-03254-8), wearables only), and the ARAT multi-view video work ([arXiv 2505.01680](https://arxiv.org/pdf/2505.01680), data availability unknown).

## Gap 2: Pose in loose/traditional clothing (thobe, abaya, galabeya, hijab/niqab) or MENA pose data

### Takeaway
I found no public general-pose keypoint dataset labelled for thobe, abaya, galabeya or niqab. The best available proxy is **Isharah** (Saudi Sign Language, smartphone video). Its signers often wear thobes, hijabs and abayas, and pose data is offered after registration. Its terms are non-commercial academic only, and it covers upper body and hands, not full-body exercise.

### Cited Findings
| # | Dataset | Licence | Commercial? | Size | Clothing / region | Keypoints? | Access | Year |
|---|---|---|---|---|---|---|---|---|
| 1 | Isharah (Saudi SL, CSLR) | "non-commercial academic research and educational purposes only"; redistribution needs prior written authorisation | No | >30,000 videos; 18 signers (arXiv) | Saudi; male signers "frequently wear thobes", female signers wear "hijabs and abayas" (per Tamaththul3D) | "Pose data" offered via the request form; format not described | Registration + usage agreement | 2025 |
| 2 | Tamaththul3D SMPL-X annotations for Ishara-500 | Announced "will be publicly released"; licence not stated | Unknown | Ishara-500 subset | Same as above; notes thobes/abayas are absent from SMPLer-X training data | SMPL-X params (MediaPipe 2D used as guidance) | Not yet confirmed released | 2026 preprint |
| 3 | KArSL (KFUPM) | Not stated; "will be made freely available for interested researchers" | Unclear | 502 signs x 3 signers x 50 reps | Saudi signers; clothing not documented | Kinect v2 skeleton joints + RGB + depth | Author page download; raw video by email | 2021 |
| 4 | ArabSign (KFUPM) | Not stated | Unclear | 9,335 samples, 50 sentences | Saudi; clothing not documented | Kinect v2 skeleton | Author page | 2022 |
| 5 | Salat posture sets on Roboflow Universe (e.g., object-detecation/salat-postures-st4wq, ifram/salat-postures 281 images) | Per-project, varies; not checked one by one | Varies | Small (hundreds of images) | Prayer postures, likely loose clothing (inference) | **Bounding boxes, not keypoints** | Roboflow, open | 2019-2024 |
| 6 | Koubaa et al. Salat posture dataset | Not stated | Unclear | 4 posture classes | Islamic prayer | Detection labels (YOLOv3) | Paper | 2019 |
| 7 | Prayer Ritual Action Pose Analysis Video Dataset (Mobiusi, HF) | CC BY-NC-SA 4.0 | No | not captured | Prayer actions | Action-recognition labels (keypoints not confirmed) | Hugging Face | not captured |
| 8 | KFUPM thesis "Pose Estimation of Human Wearing Thobe Using Depth Images" | Release of the synthetic thobe dataset not confirmed | Unknown | Synthetic depth data | Thobe | Depth-based body parts | Contact KFUPM | 2017 |

Sources:
- Isharah: [project page](https://snalyami.github.io/Isharah_CSLR), [arXiv 2506.03615](https://arxiv.org/html/2506.03615v1). Clothing statement: [Tamaththul3D arXiv 2605.05367](https://arxiv.org/pdf/2605.05367). A one-handed spin-off: [Isharah-Selfie arXiv 2610.33200](https://arxiv.org/pdf/2610.33200) (not opened).
- KArSL / ArabSign: [KArSL page](https://hamzah-luqman.github.io/KArSL), [ArabSign page](https://hamzah-luqman.github.io/ArabSign), [ArabSign arXiv](https://arxiv.org/abs/2210.03951v1).
- Salat: [Roboflow salat-postures-st4wq](https://universe.roboflow.com/object-detecation/salat-postures-st4wq), [Roboflow ifram](https://universe.roboflow.com/ifram/salat-postures), [Koubaa et al. arXiv 1911.04102](https://arxiv.org/pdf/1911.04102.pdf), [Mobiusi HF card](https://huggingface.co/datasets/Mobiusi/Prayer-Ritual-Action-Pose-Analysis-Video-Dataset/blob/main/README.md).
- Thobe thesis: [KFUPM eprints 140286](https://eprints.kfupm.edu.sa/id/eprint/140286/). It reports that wearing a thobe sharply reduced the accuracy of a Microsoft Research depth pose estimator.

### Inferences
- The gap is real: the KFUPM thesis and Tamaththul3D both say mainstream pose training data under-represents thobes and abayas. HomeRehab's own consented recordings of Egyptian users in galabeya and abaya, labelled with a few keypoints, may be the only direct test set (inference).
- Isharah is good for testing shoulder, elbow and wrist keypoint stability under loose sleeves and hijab on smartphone video. It cannot test hips, knees or ankles under long robes, because signing is upper-body.
- Roboflow salat sets could be re-annotated with keypoints for full-body poses (standing, bowing, prostration) in loose clothing. Each project's licence must be checked first.

### Gaps
- No dataset found with niqab-wearing subjects and pose keypoints, and none with galabeya (Egyptian) clothing specifically.
- Isharah signer count from the project page was "not stated". The arXiv says 18. The full agreement text appears only during registration.
- I did not check general clothing-diverse sets (LIP, OCHuman) or Hajj crowd datasets, so they are not verified here.

## Gap 3: Egyptian-Arabic speech data and Egyptian Whisper fine-tunes

### Takeaway
Egyptian ASR data exists, but almost all of it is non-commercial, unclear or paid. Casablanca (CC BY-NC-ND 4.0, research only) is the clearest-licensed Egyptian evaluation source on Hugging Face. MGB-3 is the classic benchmark (16 h, multi-reference WER) but its licence text was not found. No real Egyptian medical or pain conversational speech corpus exists publicly, apart from ADD (301 short prompted Egyptian healthcare recordings). All the Whisper-Egyptian WERs found are self-reported on different test sets and cannot be compared.

### Cited Findings
**Datasets**

| # | Dataset | Licence | Commercial? | Size | Dialect coverage | Access | Year |
|---|---|---|---|---|---|---|---|
| 1 | MGB-3 (Arabic, Egyptian YouTube) | Not found; HF mirror says "Available on MGB website" | Unknown | 16 h in-domain (adapt/dev/test) from 80 YouTube videos | Egyptian; 4 annotators for multi-reference WER | MGB challenge (contact mgb-admin@inf.ed.ac.uk); unofficial HF mirror MightyStudent/Egyptian-ASR-MGB-3 | 2017 |
| 2 | Casablanca (UBC-NLP) | **CC BY-NC-ND 4.0**; "exclusively for research purposes"; video copyright stays with owners | No | 48 h total, 717 TV episodes, 8 dialects | Includes an Egyptian subset (hours per dialect not captured) | Hugging Face UBC-NLP/Casablanca | 2024 (EMNLP) |
| 3 | MASC | **Conflicting**: HF mirror abdusah/masc says CC BY-NC 4.0; HF mirror pain/MASC says CC BY 4.0; IEEE DataPort value not visible | Unknown until checked | 1,000 h, >700 YouTube channels; ~120 h Egyptian (secondary survey) | Multi-dialect | IEEE DataPort (login) or HF mirrors | 2023 |
| 4 | QASR (QCRI, Aljazeera) | HF card: cc-by-nc-2.0, "non-commercial purposes only" | No | 2,000 h, 16 kHz | Multi-dialect, mostly news; Egyptian hours not found | Request via HF/QCRI download page | 2021 |
| 5 | Common Voice Arabic (ar) | **CC0** | Yes | (hours for ar not captured) | Single "Arabic" locale; optional self-reported accent field; no Egyptian locale found | Mozilla Data Collective / HF mirrors | ongoing (v23.0 seen) |
| 6 | ArzEn (Egyptian Arabic-English code-switching) | Not found | Unknown | 12 h, 6,216 utterances, 38 speakers (interviews) | Egyptian + English code-switching; ArzEn-ST adds translations | Authors / LREC 2020 | 2020 |
| 7 | MAdel121/arabic-egy-cleaned (HF) | **Not stated** (no licence field) | Unknown | ~72 h (from ~570 h raw), ~103.6k clips, 0.5-25 s; random 80/10/10 split | Egyptian; original sources not named (codes A-D; one is YouTube) | Hugging Face, not gated | ~2025 |
| 8 | Arabic Dialectal Diagnostic (ADD), healthcare | Not stated in results | Unknown | 301 Egyptian + 138 Emirati recordings; mostly female Egyptian speakers | Egyptian; short prompted health answers | IEEE DataPort | 2022 |
| 9 | CallHome Egyptian Arabic (LDC97S45) | LDC catalogue (paid/membership; price not checked) | Per LDC licence | not captured | Egyptian telephone conversations | LDC | 1997 |
| 10 | DACS (QCRI) | not captured | Unknown | 2 h annotated Egyptian speech from the MGB-3 ADI-5 dev split | Egyptian | HF QCRI/DACS | not captured |

Sources: MGB-3 — [Ali et al. arXiv 1709.07276](https://arxiv.org/pdf/1709.07276), [Vesely et al. ASRU 2017](https://fit.vut.cz/research/group/speech/public/publi/2017/vesely_asru2017_mgb3-paper.pdf), [HF mirror](https://huggingface.co/datasets/MightyStudent/Egyptian-ASR-MGB-3). Casablanca — [HF card](https://huggingface.co/datasets/UBC-NLP/Casablanca), [arXiv 2410.04527](https://arxiv.org/abs/2410.04527v1). MASC — [IEEE DataPort](https://ieee-dataport.org/open-access/massive-arabic-speech-corpus-masc), [abdusah/masc card](https://huggingface.co/datasets/abdusah/masc/blob/main/README.md), [pain/MASC card](https://huggingface.co/datasets/pain/MASC/raw/main/README.md), Egyptian 120 h from [Arab Voices survey arXiv 2601.13319](https://arxiv.org/pdf/2601.13319) (secondary). QASR — [arXiv 2106.13000](https://arxiv.org/pdf/2106.13000.pdf), [HF card](https://huggingface.co/datasets/QCRI/QASR/blob/main/README.md). Common Voice — [Mozilla Data Collective ar 23.0](https://datacollective.mozillafoundation.org/datasets/cmflnuzw47jng4x81tavetpul), [Mozilla Discourse on Arabic variants](https://discourse.mozilla.org/t/add-different-arabic-varieties-dialects/58763). ArzEn — [LREC 2020](https://aclanthology.org/2020.lrec-1.523), [ArzEn-ST](https://ar5iv.labs.arxiv.org/html/2211.12000). MAdel121 data — [HF card](https://huggingface.co/datasets/MAdel121/arabic-egy-cleaned). ADD — [IEEE DataPort](https://ieee-dataport.org/documents/arabic-dialectal-diagnostic-add), [Heriot-Watt record](https://researchportal.hw.ac.uk/en/publications/building-an-arabic-dialectal-diagnostic-dataset-for-healthcare/). CallHome — cited as LDC97S45 in the [Arab Voices survey](https://arxiv.org/pdf/2601.13319). DACS — [HF README](https://huggingface.co/datasets/QCRI/DACS/blob/main/README.md). Also seen but not opened: ASR-EgArbCSC (5.5 h Egyptian conversational, mentioned in search), Bulbul dialectal ASR dataset ([arXiv 2608.21950](https://arxiv.org/pdf/2608.21950)), MagicData Egyptian conversational (cited in the Arab Voices survey).

**Egyptian Whisper fine-tunes (all self-reported)**

| Model | Base | Training data | Reported metric | Test set |
|---|---|---|---|---|
| [MAdel121/whisper-medium-egy](https://huggingface.co/MAdel121/whisper-medium-egy) | whisper-medium | MAdel121/arabic-egy-cleaned, ~72 h | **WER 18.03%, CER 13.38%** | Validation split of its own random split; normalisation not described; model Apache-2.0 |
| [alexstokes/whisper-small-eg2](https://huggingface.co/alexstokes/whisper-small-eg2) | whisper-small | "Egyptian Arabic Speech Recognition" dataset (undescribed) | WER ~8.33 | Its own eval set; unknown |
| [abuelnasr/whisper-small-eg](https://huggingface.co/abuelnasr/whisper-small-eg) | whisper-small | not listed | WER ~37.09 | unknown |
| [MightyStudent/whisper-large-v3-arabic](https://huggingface.co/MightyStudent/whisper-large-v3-arabic) | large-v3 (PEFT) | Egyptian Arabic dataset | WER ~30% | "test subset of the Egyptian Arabic dataset" |
| [MohamedAhmedAE/Whisper-large-V3-Arabic](https://huggingface.co/MohamedAhmedAE/Whisper-large-V3-Arabic) | large-v3 | Egyptian-ASR-MGB-3 | WER ~38.1 | Its MGB-3 eval split |
| [WafaaFraih/whisper-small-egyptian-arabic-3](https://huggingface.co/WafaaFraih/whisper-small-egyptian-arabic-3) | whisper-small | "Darija STT Mix" (Moroccan, despite the name) | WER ~48.7 | own eval |

Plus a multi-dialect Whisper study with an HF model collection: [arXiv 2506.02627](https://arxiv.org/pdf/2506.02627) (Egyptian figures not captured).

### Inferences
- The 18% WER for whisper-medium-egy is probably optimistic. Its test split is a random 80/10/10 split of the same pooled clips, so the same speakers and sources likely appear in train and test (inference). The 8.33% figure has no described test set and should not be trusted without re-testing.
- For a pain diary, the speech is short, first-person and symptom-heavy. None of the corpora match it. ADD is the nearest domain match but is tiny. HomeRehab should build a small consented test set of Egyptian pain phrases and re-score all candidate models on it and on Casablanca-Egyptian or MGB-3 test, using the same normalisation.
- Only Common Voice (CC0) is clearly cleared for commercial training. It has no dialect label, so Egyptian clips would need filtering by the optional accent field or a dialect-ID model.

### Gaps
- MGB-3 official licence: the MGB site was not reachable in results.
- MASC true licence: the IEEE DataPort field was not visible, and the mirrors conflict.
- Casablanca Egyptian hours, and QASR Egyptian hours: not captured.
- ArzEn licence and distribution route: not found.
- I found no public Egyptian doctor-patient or pain-report audio corpus.

## Ethics / consent limits

### Takeaway
Most limits are research-only or non-commercial terms, plus no-redistribution and no-re-identification clauses. Faces appear in the RGB sets. I found no statement about minors in any shortlisted dataset.

### Cited Findings
- VIDIMU: ethics approval explicitly allowed publishing video and IMU under an open licence — [Sci Data 2023](https://www.nature.com/articles/s41597-023-02554-9).
- MoVi: participants consented to scientific analysis and publication of video, IMU and mocap; citing the URL instead of the papers is "not compliant" — [York BioMotion Lab](https://www.yorku.ca/research/biomotionlab/?p=531).
- UL-RED: ethics approval REF 10259; data anonymised — [datacat 2729](https://datacat.liverpool.ac.uk/2729/).
- Isharah: non-commercial academic only; redistribution needs prior written authorisation — [project page](https://snalyami.github.io/Isharah_CSLR).
- NTU RGB+D: no redistribution or derived datasets without permission; no commercial use — [ROSE Lab](https://rose1.ntu.edu.sg/dataset/actionRecognition/).
- MASC mirror (pain/MASC) asks users to agree "to not attempt to determine the identity of speakers" — [HF card](https://huggingface.co/datasets/pain/MASC/raw/main/README.md).
- Casablanca: copyright stays with the video owners; research use only — [arXiv 2410.04527](https://arxiv.org/abs/2410.04527v1).
- Human3.6M: licence only from an academic address; citation of the two papers required — [EULA](https://vision.imar.ro/human3.6m/eula.php).

### Inferences
- Non-commercial sets (Isharah, FLEX, QASR, Casablanca, NTU, Human3.6M) are fine for a graduation-project evaluation. They should not be used to train a model shipped in a commercial HomeRehab release.
- Do not put frames from face-visible datasets in public demos or decks unless the licence allows it.

### Gaps
- No minors-related clauses found. Not checked in full agreement texts.

## Best first pick per gap

### Takeaway
- Gap 1: **MoVi** for measuring angle error, if its AMASS-style terms are acceptable (4 RGB views + marker mocap). Pair it with the **CC BY 4.0 Mendeley "Seven Fitness Exercises"** set for the diagonal-view check.
- Gap 2: **Isharah**.
- Gap 3: **Casablanca (Egyptian subset)** for evaluation, with **MAdel121/whisper-medium-egy** as the first model to re-test.

### Cited Findings
- MoVi has 17 h of video from 4 viewpoints, synchronised with 9 h of mocap — [PMC8211257](https://pmc.ncbi.nlm.nih.gov/articles/PMC8211257).
- The Mendeley set has front, side and diagonal views, 26 subjects, shoulder press, curls and triceps extension, CC BY 4.0 — [Mendeley](https://data.mendeley.com/datasets/kgbb3yn47p/3).
- Isharah: smartphone video in varied settings, pose data on request, signers in thobe, hijab and abaya — [project page](https://snalyami.github.io/Isharah_CSLR), [Tamaththul3D](https://arxiv.org/pdf/2605.05367).
- Casablanca: clear licence (CC BY-NC-ND 4.0), on HF, includes Egyptian TV speech — [HF](https://huggingface.co/datasets/UBC-NLP/Casablanca).
- whisper-medium-egy: Apache-2.0, WER 18.03 / CER 13.38 on its own validation split — [HF](https://huggingface.co/MAdel121/whisper-medium-egy).

### Inferences
- Why MoVi over UI-PRMD: UI-PRMD has the right shoulder exercises and a public-domain licence, but no RGB video was found and its page now returns a 404. MoVi has real multi-view RGB, so MediaPipe can be run on oblique views against mocap. Its action list may lack rehab-specific shoulder exercises (unverified). If MoVi terms or content fail, FLEX (5 views, request form) is the next pick.
- Why Casablanca over MGB-3: its licence is clear and access is easy. MGB-3 is the stronger benchmark (multi-reference WER) and is worth requesting in parallel.

### Gaps
- MoVi action list and licence text, and FLEX exercise list, need a direct check before committing.
