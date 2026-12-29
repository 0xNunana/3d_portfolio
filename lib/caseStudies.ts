// Case studies: the single source for the homepage cards, /research, every detail page, the sitemap
// and the llms files. Array order is the display order.
//
// Rules: everything in this file is public (it is a public repository and it is served), so never add
// a private or unconfirmed record here, not even behind a flag. State the model, precision, dataset and
// split next to each number. Text may use **bold** and *italic* (lib/inline.tsx).

export type StatusKind = 'released' | 'completed' | 'production' | 'in-progress' | 'planned'

export type CaseStudy = {
  path: `/research/${string}` | `/engineering/${string}`
  title: string
  cardTitle: string
  subtitle: string
  statusKind: StatusKind
  status: string
  role: string
  dates: string
  collaboration: string
  /** Homepage card: the problem, then the finding or current stage. */
  cardQuestion: string
  cardFinding: string
  /** One-line summary for /llms.txt. */
  short: string
  /** Browser and search title, without the site name. Under about 42 characters so search results show it whole. */
  metaTitle: string
  metaDescription: string
  question: string
  summary: readonly string[]
  relevance: string
  /** Defaults to "What I did". */
  contributionsHeading?: string
  contributions: readonly string[]
  methodHeading: string
  method: readonly string[]
  results: {
    heading: string
    items: readonly string[]
    note?: string
    table?: { caption: string; head: readonly string[]; rows: readonly (readonly string[])[]; note: string }
  } | null
  figure: 'four-state' | 'proposed-pipeline' | null
  limitations: readonly string[]
  next: { heading: string; items: readonly string[] } | null
  reproducibility: readonly string[]
  links: readonly { label: string; url: string }[]
  tags: readonly string[]
}

export const vlmResearch: CaseStudy = {
  path: '/research/quantised-vlm',
  title: 'Quantisation Changes Verdicts and Locations Differently',
  cardTitle: 'Quantised vision-language models',
  subtitle: 'Mask-Verified Explanations of Small Vision-Language Models for Industrial Anomaly Detection',
  statusKind: 'released',
  status: 'Released · Not peer reviewed',
  role: 'Sole author',
  dates: 'Released December 2026 (v1.0.0)',
  collaboration: 'Independent research',
  cardQuestion: 'When a small vision-language model is quantised, does it keep detecting defects but lose the ability to say where they are?',
  cardFinding:
    'The main hypothesis was not supported on MVTec AD, but the two formats fail differently: INT8 mainly shifts the Qwen-VL models\' verdicts towards "normal", while NF4 makes one model miss more defects and place more of its boxes off the defect.',
  short:
    'Independent research released December 2026 on Zenodo; not peer reviewed. Tests whether INT8 and NF4 quantisation of small vision-language models changes defect verdicts and defect locations differently on MVTec AD and VisA, checked against pixel-level masks.',
  metaTitle: 'Quantised Vision-Language Model Grounding',
  metaDescription:
    'Does quantisation change what a vision-language model says about a defect, or where it says it is? Paired evaluation with paper, code and run outputs.',
  question:
    'A vision-language model can say that a product image shows a defect and where it is. When the model is quantised to fit a 4 GB GPU, does it keep detecting defects but lose the ability to say where they are?',
  summary: [
    'I evaluated three small vision-language models at every precision that fits on a 4 GB GPU, and checked the boxes they gave against pixel-level defect masks.',
    'The pre-specified main hypothesis, that quantisation changes locations more than verdicts, **was not supported on MVTec AD**. A planned follow-up on a second dataset, VisA, did support it for one model under NF4, but not on every measure. The answer depends on the dataset, the format and how the change is measured.',
  ],
  relevance:
    'A stated location is a claim that can be checked. Measuring verdicts and locations separately shows when a compressed model still gives the right answer but its stated evidence no longer holds. This is evaluation of model outputs. It does not show that an explanation reflects the model\'s internal reasoning.',
  contributions: [
    'Chose the question, wrote the hypotheses and analysis plans, and fixed the development and evaluation splits.',
    'Designed the pipeline and built the inference, answer-parsing, mask-scoring and statistics code. AI assistants helped write and debug code, search literature, edit text and check numbers, under my direction. I inspected and validated what they produced, and I am responsible for all of it.',
    'Ran every configuration on one 4 GB workstation GPU, with PatchCore and WinCLIP as reference detectors.',
    'Checked from a fresh clone that the tables and generated figures regenerate byte for byte, and published a log of the corrections made before release.',
    'Reported the unsupported hypothesis and the deviations from the plan.',
  ],
  methodHeading: 'Method',
  method: [
    '**Models:** Qwen2.5-VL-3B, InternVL3.5-1B and Qwen3-VL-2B, zero-shot on MVTec AD at every precision that fits in 4 GB. Qwen3-VL-2B was also tested on VisA.',
    '**Precisions:** 16-bit reference, bitsandbytes INT8 and bitsandbytes NF4 (4-bit). Qwen2.5-VL-3B does not fit on the GPU at 16-bit, so its INT8 and NF4 runs are compared with each other.',
    '**Scoring:** each claimed box is checked against the defect mask and against chance baselines (centre box, random boxes).',
    '**Statistics:** paired per-image tests (exact McNemar, Wilcoxon), bootstrap confidence intervals and Benjamini–Hochberg correction. The VisA follow-up result was read, as planned, from an unadjusted confidence interval.',
    '**Plans:** the tests were pre-specified internally, not registered with an outside body. By my records, every plan was written before I viewed the results it governs, but not every plan was committed before its runs. The main-hypothesis plan was committed during its first evaluation run, before I had viewed any of its results, and two later records were committed after their runs. The paper lists the timing of each plan and every deviation. The original commit history is not public, so outsiders cannot verify those times.',
  ],
  results: {
    heading: 'Findings',
    items: [
      '**Main hypothesis not supported on MVTec AD.** Of seven paired comparisons (four of them against a 16-bit reference), two pointed the opposite way, three showed no detectable difference, and two were not counted because fewer than 100 images had a box at both precisions. That minimum was fixed in advance. In those two, InternVL3.5-1B had almost stopped giving boxes under NF4, a failure this test cannot see because it only compares images with a box in both runs.',
      '**A planned follow-up on VisA did support it for NF4 on Qwen3-VL-2B.** Among images with a box at both precisions (n = 137), 21.2% changed between a right and a wrong box, while 11.0% of all defective images changed verdict: a difference of 10.2 points (95% CI 3.3 to 17.3). Grounding also fell more in relative terms (63% against 27%). In absolute terms the opposite holds: detection fell by 5.4 points and grounding by 3.9. Only 70 defects were grounded at 16-bit, so these counts are small.',
      '**INT8 mainly shifts verdicts towards "normal" on the two Qwen-VL models.** InternVL3.5-1B did not show this. On MVTec AD, the boxes Qwen3-VL-2B still gives under INT8 stay as accurate; that was not confirmed on VisA.',
      '**NF4 degrades both detection and localisation on Qwen3-VL-2B.** The table shows three measures with different denominators. Detection and grounding fall by the same 14.0 points, so grounding falls more only in relative terms (37% against 21%).',
      '**Keeping the vision encoder and connector at 16-bit, with the language model in NF4, recovered little of the grounded-rate loss:** an estimated 8.5% (95% CI −1.4% to 17.5%), from 23.5% to 24.7% of all defects. Neither planned test found a detectable improvement.',
      '**Agreement with a separate detector is associated with correct boxes.** Once box size is controlled, a box that overlaps PatchCore\'s anomaly map is more likely to be on the defect. This was not validated as a deployment check.',
      '**Quantisation saved memory, not time.** For Qwen3-VL-2B, peak GPU memory fell from 3.51 GiB at 16-bit to 1.88 (INT8) and 1.10 (NF4). For the two models that fitted at 16-bit, that was also the fastest setting, though NF4 was close (18.5 against 19.0 seconds per image for Qwen3-VL-2B). Each setting was timed once on 50 images, one at a time, with the output layer on the CPU. Memory is the peak allocated by PyTorch, not total use.',
    ],
    table: {
      caption: 'Qwen3-VL-2B on MVTec AD: 16-bit against NF4',
      head: ['Measure', 'Counted over', '16-bit', 'NF4', 'Change'],
      rows: [
        ['Detection recall', 'All 1,175 defective images', '66.9%', '52.9%', '−14.0 points'],
        ['Grounded rate: correct "defect" verdict and a pointing hit', 'All 1,175 defective images', '37.5%', '23.5%', '−14.0 points'],
        ['Pointing accuracy: share of boxes that are a pointing hit', '590 defective images with a box at both precisions', '65.3%', '45.3%', '−20.0 points'],
      ],
      note: 'A pointing hit means the centre of the box lies inside the defect mask expanded by 15 pixels. It does not mean the box outlines the defect closely. Images count as having a box only when the model also says "defect". Source: v1.0.0 paper.',
    },
  },
  figure: 'four-state',
  limitations: [
    'All three main models use Qwen-family language models, so the results may not hold for other families. The NF4 localisation finding is established for Qwen3-VL-2B only. An exploratory test on a non-Qwen model (LFM2.5-VL-1.6B) showed the INT8 shift but gave too few boxes to test locations.',
    'One prompt, one quantisation library and one GPU. INT8 and NF4 differ in algorithm as well as bit width.',
    'Results vary strongly by product category, and pooled numbers hide this. In a check added during revision that resampled whole categories, the NF4 effects held on both datasets, but the INT8 result that pointed the opposite way no longer clearly did. That check covers 15 and 12 categories, so it does not show that the results carry over to other products.',
    'Exact reproduction of the original inference has not been established: checkpoint revisions were inferred rather than recorded, and most runs started from code with uncommitted changes. The saved answers are what the results rest on.',
    'The paper has not been peer reviewed.',
  ],
  next: {
    heading: 'Open questions',
    items: [
      'Which component causes the rest of the NF4 loss. The complementary test, with the language model at 16-bit, was not run.',
      'Whether the localisation result holds for models with other language-model families.',
    ],
  },
  reproducibility: [
    'The release contains the paper, code, analysis plans, model answers and per-image scores for every run.',
    '**Statistics from saved outputs: reproducible.** The tables and two of the three figures regenerate without a GPU or the datasets. The README gives CPU-only instructions.',
    '**Scoring against the masks: reproducible with the datasets.** The code is released; MVTec AD and VisA must be downloaded separately.',
    '**Identical model inference: not established,** for the reasons under Limitations.',
    '**Checks:** all 78 unit tests passed at release. After a scoring correction, all 26 scored runs were rescored without re-running a model, and no conclusion changed. All 28,195 saved answers, including small test runs, are unchanged.',
    'The DOI identifies the archived software record that contains the paper, not a journal article.',
  ],
  links: [
    { label: 'Paper (PDF)', url: 'https://github.com/0xNunana/quantised-vlm-grounding/blob/v1.0.0/paper/quantised-vlm-grounding.pdf' },
    { label: 'Code and run outputs', url: 'https://github.com/0xNunana/quantised-vlm-grounding' },
    { label: 'Zenodo archive (DOI)', url: 'https://doi.org/10.5281/zenodo.25007593' },
    { label: 'Scoring and statistics code', url: 'https://github.com/0xNunana/quantised-vlm-grounding/tree/v1.0.0/src/evaluation' },
    { label: 'Analysis plans', url: 'https://github.com/0xNunana/quantised-vlm-grounding/tree/v1.0.0/docs/plan_history' },
    { label: 'Unit tests', url: 'https://github.com/0xNunana/quantised-vlm-grounding/tree/v1.0.0/tests' },
  ],
  tags: ['Model evaluation', 'Vision-language models', 'Quantisation', 'Explanation grounding'],
}

export const driveQuant: CaseStudy = {
  path: '/research/drivequant',
  title: 'Behavioural Safety Evaluation of Quantised Autonomous Driving Planners',
  cardTitle: 'DriveQuant',
  subtitle: 'DriveQuant: can compression change what a planner does in ways an average score hides?',
  statusKind: 'in-progress',
  status: 'In progress · No results reported',
  role: 'Independent researcher',
  dates: '2026 – present',
  collaboration: 'Independent research',
  cardQuestion: 'Can compressing a driving planner change its behaviour in individual scenes while its average score barely moves?',
  cardFinding: 'The evaluation pipeline is built and has been run on development data. The confirmatory evaluation has not been run, so no results are reported.',
  short:
    'Independent research in progress. Asks whether compressing autonomous-driving planners changes safety-relevant behaviour in individual scenes in ways that aggregate scores hide. The pipeline is built; the confirmatory evaluation has not been run and no results are reported.',
  metaTitle: 'DriveQuant: Quantised Driving Planners',
  metaDescription:
    'Independent research in progress: a paired, scene-level approach to evaluating whether quantisation changes the behaviour of autonomous driving planners.',
  question:
    'When a driving planner is quantised, can its behaviour change in safety-relevant ways in individual scenes, even when its aggregate score stays almost the same?',
  summary: [
    'An average can stay flat while some scenes get worse and others get better. This project compares the same planner before and after compression, scene by scene, to look for changes that an average would hide.',
    'The work is in progress. **No results are reported here.**',
  ],
  relevance:
    'Compressed models are often accepted because a headline metric holds up. For a safety-critical task, the more useful question is which cases changed, and in which direction.',
  contributionsHeading: 'Where the work stands',
  contributions: [
    '**Built:** a pipeline that prepares scenes, runs the full-precision and quantised planners, scores them with the benchmark\'s own tools and compares them scene by scene. It has been run on development data.',
    '**Checked:** the statistical analysis was tested on synthetic data, and splitting an evaluation run into parts gave identical outputs.',
    '**Drafted, not final:** the protocol for the confirmatory evaluation. I have not signed it off.',
    '**Not done:** the confirmatory evaluation has not been run.',
  ],
  methodHeading: 'Approach',
  method: [
    '**Paired comparison:** the full-precision and quantised versions of a planner see identical scenes.',
    '**Scene-level outcomes:** count the scenes that get worse and those that get better, rather than only the change in the mean.',
    '**Separate stages:** exploratory development is kept apart from the confirmatory evaluation.',
  ],
  results: null,
  figure: null,
  limitations: [
    'This is offline evaluation of research models. It is not evidence about the safety of any real vehicle or deployed system.',
    'The design may still change before the confirmatory evaluation.',
  ],
  next: {
    heading: 'Open questions',
    items: [
      'Do individual scenes change in ways the aggregate score misses? The confirmatory evaluation is meant to answer this.',
      'Are any such changes one-sided, or do worse and better scenes cancel out?',
    ],
  },
  reproducibility: [],
  links: [],
  tags: ['Safety-critical ML', 'Behavioural evaluation', 'Quantisation'],
}

export const dissertation: CaseStudy = {
  path: '/research/edge-ai',
  title: 'Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision',
  cardTitle: 'Hardware-aware edge AI',
  subtitle: 'A Quantitative Study on Efficient AI Deployment, Model Compression, and Performance Trade-Offs',
  statusKind: 'in-progress',
  status: 'MSc dissertation · In progress',
  role: 'MSc candidate',
  dates: '2026 – 2027 (submission expected March 2027)',
  collaboration: 'University of East London',
  cardQuestion: 'What does compressing a vision model for small hardware cost, and do overall metrics hide losses on rare classes?',
  cardFinding:
    'In a pilot, quantising every layer to INT8 collapsed one model in the worst case (macro-F1 0.800 to 0.030). Whether keeping some layers in FP32 reliably prevents this is still being evaluated.',
  short:
    'In progress at the University of East London (submission expected March 2027). Measures how numerical precision (FP32, FP16, INT8) changes accuracy, minority-class recall, latency and memory for compact vision models. Pilot findings and first test-set results only; a Raspberry Pi 5 is a planned device.',
  metaTitle: 'Hardware-Aware Edge Computer Vision',
  metaDescription:
    'MSc dissertation in progress on efficient deep learning: what INT8 and FP16 cost compact vision models in accuracy and minority-class recall.',
  question:
    'When compact vision models are compressed for resource-constrained hardware, how much predictive performance is traded for gains in latency and memory, and do aggregate metrics hide losses on minority classes that would change which configuration is worth deploying?',
  summary: [
    'The study trains compact vision models, converts them to lower precision, and is designed to measure accuracy and speed on real devices rather than estimate them. The speed benchmarks are still to come.',
    'The dissertation is **in progress**. The findings below are pilot evidence and first test-set results, not final conclusions.',
  ],
  relevance:
    'A compressed model can keep a reasonable overall accuracy and still fail on the rare classes that matter most. Reporting per-class recall next to latency and memory makes that trade-off visible before deployment.',
  contributions: [
    'Designed the study and froze the analysis plan before the test-set evaluation.',
    'Trained the full-precision models over five seeds and built the export, quantisation and equivalence-check pipeline.',
    'Diagnosed the INT8 collapse and fixed a rule meant to reduce it, which is still being evaluated.',
  ],
  methodHeading: 'Study design',
  method: [
    '**Models:** MobileNetV3-Small, EfficientNet-B0 and MobileViT-XXS (MobileViT-XXS on DermaMNIST-C only, which gives five model and dataset pairs).',
    '**Datasets:** CIFAR-100 and DermaMNIST-C, with a held-out ISIC 2018 partition to test distribution shift.',
    '**Overlap check:** the held-out partition shares no image identifiers or exact duplicate images with DermaMNIST-C. The ISIC 2018 test images carry no lesion identifiers, so different photos of the same lesion cannot be ruled out. This is a distribution-shift test, not a fully independent external validation.',
    '**Precision:** FP32, FP16 and INT8 post-training quantisation, with structured pruning as a secondary technique.',
    '**Deployment:** ONNX Runtime and TensorRT. Target devices are a laptop GPU and CPU, a smartphone CPU and a Raspberry Pi 5 (planned).',
    '**Measures:** accuracy, macro-F1, class-level recall, calibration, latency, throughput, model size and memory use.',
  ],
  results: {
    heading: 'Findings so far',
    items: [
      '**Pilot, validation data:** quantising every layer to INT8 (MinMax calibration) reduced EfficientNet-B0 macro-F1 on DermaMNIST-C from 0.800 to 0.030. This was the worst of the three calibration methods I tried; none recovered full-precision performance.',
      '**Diagnosis:** I attribute this to two things together: MinMax calibration, and the early layers. In those layers the channels have very different activation ranges but share one INT8 scale, so small channels round to zero. Measuring the ranges and then returning those layers to FP32 supports this explanation, but the pilot did not fully separate the two effects. It is a known weakness of this kind of quantisation.',
      '**Mitigation, still under evaluation:** I fixed a rule that keeps the early layers in FP32 and uses entropy calibration. It helped in the pilot, but not equally for every model. How reliably it works will be reported in the dissertation.',
      '**First test-set results, full-precision models:** moving from DermaMNIST-C to the held-out ISIC 2018 partition, minority-class recall fell by 13.5 to 20.5 percentage points, compared with 9.3 to 12.8 points for accuracy (five-seed means for each model). This is descriptive: the two sets also differ in class mix, and the minority classes are small.',
    ],
    note: 'Latency results will be added once the benchmark runs are complete.',
  },
  figure: null,
  limitations: [
    'The dissertation is not finished or examined. The 83% mark for the proposal is formative, not a final grade.',
    'The INT8 findings come from validation data, and the mitigation does not work equally well for every model.',
    'The code and results are not public yet, so the findings here cannot be checked from outside.',
    'Keeping layers in FP32 may reduce the speed gain from INT8. The planned benchmarks will measure this.',
    'The dermatology data are public benchmarks. Nothing here is clinical evidence.',
  ],
  next: {
    heading: 'Next steps (planned)',
    items: ['Test-set evaluation of the quantised models.', 'Controlled latency and memory benchmarks on each device.', 'Trade-off analysis of accuracy against efficiency.'],
  },
  reproducibility: [],
  links: [],
  tags: ['PyTorch', 'ONNX Runtime', 'TensorRT', 'INT8', 'Edge AI'],
}

export const boxpower: CaseStudy = {
  path: '/engineering/multimodal-ai-systems',
  title: 'Production Multimodal AI Systems',
  cardTitle: 'Production multimodal AI systems',
  subtitle: 'AI-assisted documents, energy modelling and data tools at BoxPower',
  statusKind: 'production',
  status: 'Production engineering',
  role: 'Software Engineer',
  dates: 'July 2024 – present',
  collaboration: 'BoxPower Inc.',
  cardQuestion: 'How can a language model help draft a client proposal from the design\'s own figures?',
  cardFinding:
    'The model retrieves a design\'s financial, cost and hardware data through tools, returns a schema-validated plan, and ordinary code renders the document.',
  short:
    'Proprietary production work at BoxPower, described as an architecture and contribution summary: LLM proposal generation with tool calling and schema validation, document infrastructure, energy modelling and data tools.',
  metaTitle: 'Production Multimodal AI Systems',
  metaDescription:
    'Production engineering at BoxPower: LLM proposal generation with tool calling and validated output, document tools, energy modelling and data tools.',
  question:
    'BoxPower designs microgrids, and each client proposal has to match the numbers in the underlying design. How can a language model help write these documents while working from the design\'s own figures?',
  summary: [
    'I build AI-assisted document tools, energy-modelling tools and data tools for a microgrid company, across the front end and the server-side code behind it.',
    'This is **proprietary production work; architecture and contribution summary only**. There is no public code.',
  ],
  relevance:
    'The reliability problem is familiar from model evaluation: a fluent answer can still be wrong. Here it is handled in the design, by limiting what the model decides and validating what it returns.',
  contributions: [
    '**AI proposal generator:** the tool-calling step, the validated document plan, about 25 custom DOCX section builders, and an assist endpoint that rewrites selected text from an instruction and a page screenshot.',
    '**Document infrastructure:** a build and release pipeline (Python, Rust patch series, WebAssembly, GitHub Actions) for five open-source in-browser editors, and real-time collaborative Word editing over SignalR, built on a commercial editor component. The five in-browser editors are upstream projects.',
    '**Energy modelling:** the front end for NREL REopt optimisation jobs, a PV production calculator, EV charging loads through NREL EnSite, and a weather-data cache in AWS S3.',
    '**Data tools:** a React Flow schema canvas, a visual SQL query builder, Auth0 access control and Mixpanel analytics.',
    '**Server side and maintenance:** API route handlers and proxies, session checks, a Next.js 15 migration, and checksum-verified editor releases built from pinned upstream versions.',
  ],
  methodHeading: 'How proposal generation works',
  method: [
    '**Gather:** the model (GPT-4o through the Vercel AI SDK) calls tools that return the design\'s financial projection, cost breakdown, hardware list and utility savings.',
    '**Plan:** it returns a structured document plan, which is validated against a Zod schema. This checks the shape of the plan, not whether each figure was copied correctly.',
    '**Render:** deterministic builders turn the plan into an editable Word document.',
    '**Review:** the result is an editable document, so a person can check the figures and wording before it is used.',
  ],
  results: {
    heading: 'Reliability and checks',
    items: [
      'Structured output is validated against a schema before anything is rendered.',
      'The PV production calculator is checked against NREL PVWatts output with golden-file tests.',
      'The raw SQL editor rejects statements other than SELECT. This is an input guard, not a replacement for database permissions.',
      'The scope-of-work and bid-form generator uses no language model: it composes clauses from design data and compares returned bids with internal pricing.',
    ],
  },
  figure: null,
  limitations: [
    'Tool calling gives the model the real figures, but does not guarantee that every figure or sentence in the draft is right. Human review is still needed.',
    'No usage, savings or quality figures are given here because none are public.',
  ],
  next: null,
  reproducibility: [],
  links: [],
  tags: ['TypeScript', 'Next.js', 'Multimodal LLMs', 'Tool calling', 'Zod'],
}

export const neurobook: CaseStudy = {
  path: '/research/neurobook',
  title: 'NeuroBook: Evidence-Grounded AI for Neurosurgical Research Data',
  cardTitle: 'NeuroBook',
  subtitle: 'Trustworthy medical AI, research engineering and AI assurance',
  statusKind: 'planned',
  status: 'Research & Design · Pre-implementation',
  role: 'Team lead',
  dates: 'Planning stage, December 2026',
  collaboration: 'Axon AI Labs, for the ATF AI Challenge',
  cardQuestion: 'Can routine neurosurgical notes become structured research data without the model inventing or misreading anything?',
  cardFinding:
    'A planned system in which every extracted value links back to its source text, and the model abstains when the evidence is not there. Not built yet.',
  short:
    'Planned project led by Paul Yao Kudaya with his team, Axon AI Labs, for the ATF AI Challenge (challenge institution: Korle-Bu Teaching Hospital, Ghana, which has not endorsed or used it). Not yet implemented. Investigates converting routine neurosurgical documentation into structured, validated research data, with source evidence, abstention and human review. No system, results or clinical use exist.',
  metaTitle: 'NeuroBook: Evidence-Grounded Medical AI',
  metaDescription:
    'A planned medical AI project: turning neurosurgical notes into validated research data with source evidence, abstention and human review. Not yet built.',
  question:
    'Can routine neurosurgical documentation be converted into structured research data that a reviewer can trace, check and trust?',
  summary: [
    'Neurosurgical notes hold information that research registries need, but it is spread across free-text documents and slow to extract by hand. NeuroBook is a planned project to investigate a controlled, AI-assisted way of doing this.',
    'I lead the team, Axon AI Labs. We are designing NeuroBook for the ATF AI Challenge, whose challenge institution is Korle-Bu Teaching Hospital in Ghana.',
    '**Implementation has not started.** This page describes the proposed design and the questions it is meant to answer. It is intended to prepare research data, not to support clinical decisions.',
  ],
  relevance:
    'A valid JSON record is not necessarily a correct one. In medical data, a plausible invented value can be worse than a missing one. The project takes the reliability questions from my other work, such as whether an answer is backed by its evidence and when a model should abstain, into an applied setting where errors matter. It is not frontier alignment research.',
  contributionsHeading: 'My role',
  contributions: [
    'Team lead for Axon AI Labs.',
    'Intended technical work: system architecture and research engineering.',
    'Intended research work: model benchmarking, evaluation of extraction quality, and methods for evidence grounding and validation.',
  ],
  methodHeading: 'Proposed approach',
  method: [
    '**Source evidence:** each extracted value would keep the exact passage that supports it.',
    '**Validation:** deterministic rules would check structure, context and consistency. They are meant to reduce errors such as recording "no evidence of infection" as an infection. Negation is hard to handle, so this would need its own test cases.',
    '**Abstention:** missing or ambiguous information would be marked as such, not guessed.',
    '**Human review:** a person would approve, correct or reject every record, with the original text alongside it.',
    '**Privacy:** development would start with synthetic data. Real records would need formal approval.',
  ],
  results: null,
  figure: 'proposed-pipeline',
  limitations: [
    'Nothing has been implemented, and no models have been selected.',
    'There are no experimental results.',
    'Access to clinical data and the permissions for it are not confirmed.',
    'There has been no clinical deployment or validation. Korle-Bu Teaching Hospital has not endorsed or used NeuroBook.',
  ],
  next: {
    heading: 'Planned investigations',
    items: [
      'Does checking each value against its source reduce unsupported clinical statements?',
      'Do language models combined with deterministic rules extract more reliably than language models alone?',
      'Can abstention reduce wrongly accepted values while still covering enough of the record to be useful?',
      'How does quantisation affect extraction accuracy, grounding and abstention?',
    ],
  },
  reproducibility: [],
  links: [],
  tags: ['Medical AI', 'Evidence grounding', 'Abstention', 'Human oversight'],
}

export const dermamnist: CaseStudy = {
  path: '/research/dermamnist',
  title: 'DermaMNIST: Trustworthy Computer Vision',
  cardTitle: 'DermaMNIST',
  subtitle: 'Medical image classification and model evaluation, OTH Regensburg Summer School 2026',
  statusKind: 'completed',
  status: 'Completed · Team project',
  role: 'Team member; built the web application',
  dates: 'August 2026',
  collaboration: 'Four-person team, OTH Regensburg',
  cardQuestion: 'How should a skin-lesion classifier be judged when one class makes up about two thirds of the data?',
  cardFinding:
    'Validation balanced accuracy rose from 0.255 to 0.310 after error analysis showed the model was undertrained. I deployed the classifier as an educational demo.',
  short:
    'Completed four-person project at the OTH Regensburg Trustworthy AI Summer School (2026): skin-lesion classification on imbalanced DermaMNIST data, evaluated with balanced accuracy and macro metrics rather than plain accuracy.',
  metaTitle: 'DermaMNIST: Medical Computer Vision',
  metaDescription:
    'Team project evaluating a skin-lesion classifier under class imbalance, with a deployed educational demo. Not clinically validated.',
  question:
    'How reliably does a small deep-learning classifier perform on imbalanced medical images, and which metrics show its weaknesses?',
  summary: [
    'A four-person project classifying dermatoscopic images into seven skin-lesion categories using the DermaMNIST dataset (MedMNIST). One class makes up about two thirds of the data, so accuracy alone is misleading.',
    'The deployed app is an educational demonstration. **It is not clinically validated and must not be used for diagnosis.**',
  ],
  relevance:
    'Medical benchmarks are a clear case of a good headline number hiding a weak model. The project was about choosing metrics that expose that.',
  contributions: [
    'With the team: model training, evaluation and controlled experiments.',
    'On my own: the web application, with a FastAPI and PyTorch inference service and a Next.js frontend, containerised with Docker.',
  ],
  methodHeading: 'Method',
  method: [
    'CNN classifier for seven lesion classes (28 × 28 images).',
    'Controlled experiments on learning rate, training duration, network depth and data augmentation.',
    'Each configuration was run with three random seeds; the values are mean ± sample standard deviation.',
    'Balanced accuracy, macro-F1, macro precision, one-vs-rest AUC, ROC/PR curves and confusion matrices.',
  ],
  results: {
    heading: 'Key finding',
    items: [
      'Validation **balanced accuracy improved from 0.255 ± 0.012 to 0.310 ± 0.005** (+5.5 percentage points) after error analysis showed the model was undertrained and training was extended from 5 to 15 epochs.',
      'On the **test split**, evaluated once at the end, the final configuration scored 0.300 ± 0.005 balanced accuracy and 0.717 ± 0.003 accuracy.',
    ],
    note: 'Balanced accuracy is the mean of per-class recall. Predicting the majority class does not inflate it, which is why these values are modest: always predicting one class would score 0.143. Three seeds give only a rough estimate of run-to-run variation.',
  },
  figure: null,
  limitations: [
    'The live demo runs the earlier baseline model (5 epochs, one seed; validation balanced accuracy 0.265), not the improved 15-epoch configuration.',
    'The project used the original DermaMNIST split. Abhishek et al. (2025) showed that images of the same lesion appear in both its training and test sets, so these scores may be optimistic. My dissertation uses the corrected version, DermaMNIST-C.',
    'If you try the demo, your image is sent to a separate server to be classified. The app does not save it, but use a public sample image, never a photo of yourself or a patient.',
    'Low image resolution (28 × 28) limits the lesion features the model can learn.',
    'Error analysis showed persistent majority-class bias.',
    'Single public benchmark dataset; results are not evidence of real-world diagnostic performance.',
  ],
  next: {
    heading: 'Open questions',
    items: [
      'Would a class-weighted loss or oversampling improve recall on the rare classes?',
      'How much would higher-resolution images help, compared with a better model?',
    ],
  },
  reproducibility: [
    'Team: Sean Chye, Tan Xian Guang, Paul Yao Kudaya and Tan Zheng Liang, supervised by Tobias Rueckert (OTH Regensburg).',
    'The public repository holds the web app and the baseline model. The team\'s training code and run results are not in it.',
  ],
  links: [
    { label: 'Live demo (educational)', url: 'https://dermafrontend-nine.vercel.app/' },
    { label: 'Web app code', url: 'https://github.com/0xNunana/DermaMNIST' },
  ],
  tags: ['Medical imaging', 'Class imbalance', 'Model evaluation', 'Deployment'],
}

export const caseStudies: readonly CaseStudy[] = [vlmResearch, dissertation, boxpower, driveQuant, dermamnist, neurobook]
export const researchStudies = caseStudies.filter((s) => s.path.startsWith('/research/'))

// Pages separate projects by maturity: planned work never sits among results.
export const builtStudies = caseStudies.filter((s) => s.statusKind !== 'planned')
export const plannedStudies = caseStudies.filter((s) => s.statusKind === 'planned')
export const researchGroups = [
  { heading: 'Released research', studies: researchStudies.filter((s) => s.statusKind === 'released') },
  { heading: 'Ongoing research', studies: researchStudies.filter((s) => s.statusKind === 'in-progress') },
  { heading: 'Completed team project', studies: researchStudies.filter((s) => s.statusKind === 'completed') },
  { heading: 'In development, not yet built', studies: plannedStudies },
] as const

// Figure data for vlmResearch: Qwen3-VL-2B, defects detected with the box on the defect at 16-bit, and what
// happens to each one after quantisation. Source: Figure "four-state" / paper/tables/states.tex, release v1.0.0.
export const fourState = [
  { dataset: 'MVTec AD', format: 'INT8', total: 441, kept: 379, moved: 22, missed: 40 },
  { dataset: 'MVTec AD', format: 'NF4', total: 441, kept: 258, moved: 127, missed: 56 },
  { dataset: 'VisA', format: 'INT8', total: 70, kept: 40, moved: 12, missed: 18 },
  { dataset: 'VisA', format: 'NF4', total: 70, kept: 20, moved: 28, missed: 22 },
] as const

// Conceptual diagram for neurobook: proposed stages, none of them implemented.
export const proposedPipeline = [
  { stage: 'Read', text: 'Take in documents and handle patient identifiers' },
  { stage: 'Extract', text: 'Draft structured values with their source passages' },
  { stage: 'Verify', text: 'Check each value against its source and the rules' },
  { stage: 'Abstain', text: 'Flag missing, ambiguous or conflicting information' },
  { stage: 'Review', text: 'A person approves, corrects or rejects' },
  { stage: 'Registry', text: 'Store accepted records with their history' },
] as const
