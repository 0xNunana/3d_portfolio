// Narrative content for the homepage, kept as plain text so the page and the AI-facing
// files (/llms.txt and /llms-full.txt, built by lib/llms.ts) always say the same thing.
//
// Inline markup: **bold** and *italic* only. Components render it with lib/inline.tsx;
// the llms files use it as Markdown as-is. Edit the text here, not in the components.
//
// Accuracy rules: only state what is verifiable. Keep status labels honest
// (in progress / completed / released, peer reviewed or not).

export const profile = {
  // Professional positioning: the summary in /llms.txt, /llms-full.txt and the Person JSON-LD.
  positioning:
    'Software engineer with over six years of professional experience and an independent AI researcher focused on trustworthy computer vision, efficient deep learning, model quantisation and reliable AI deployment. Currently completing an MSc in Computer Science at the University of East London.',
  headline: 'Software Engineer & AI Researcher',
  tagline: 'Applied AI & Computer Vision · Efficient ML Systems',
  pitch:
    'I build production software and research practical, efficient machine learning systems for real-world applications.',
  summary:
    "Six-plus years shipping software, currently building multimodal-LLM document tools for an energy company. I'm completing an MSc in Computer Science at the University of East London (expected 2027), where my dissertation is designed to measure what compressing vision models for edge hardware costs in accuracy, latency and energy. I take models from experiment to deployment: the DermaMNIST classifier my team trained is live as a web app I built.",
  availability:
    "I'm open to PhD positions and research collaborations in computer vision, medical AI and efficient or trustworthy AI, as well as applied AI, machine learning and software engineering roles. Email is the fastest way to reach me.",
} as const

export const aboutParagraphs = [
  "I'm a software engineer with more than six years of experience, and my path into the field was not a straight line.",
  'I studied Agricultural Biotechnology at KNUST (2014–2018). My undergraduate research project, a controlled comparison of hatchery practices and chick development, was published in *Veterinary World* in 2019. That was my first experience of designing experiments and taking work through peer review.',
  'I moved into software through quality assurance, then spent several years as a frontend engineer building logistics, booking and mobile applications. Since 2024 I have worked at BoxPower, building AI-assisted document tools with multimodal LLMs alongside energy and microgrid software.',
  "I'm now completing an MSc in Computer Science at the University of East London (expected 2027, funded by UNICAF). My research is on efficient and trustworthy computer vision: what compressing models for edge hardware actually costs, and whether a model's outputs and explanations can be trusted. I want to continue this work at doctoral level.",
] as const

export const researchInterests = [
  'Medical computer vision',
  'Efficient and hardware-aware deep learning',
  'Model compression and quantization',
  'Trustworthy and explainable AI',
  'Robust evaluation',
] as const

export const researchIntro =
  'My research asks what it costs to make computer vision models efficient and trustworthy enough to deploy, and how to measure that cost honestly: beyond aggregate accuracy, on real hardware, and for the cases that matter most.'

export const dissertation = {
  status: 'MSc Dissertation · In progress',
  // One-line summary used in /llms.txt.
  short:
    'In progress at the University of East London (expected 2027). Planned study of how quantization and pruning of compact vision models trade accuracy, including minority-class accuracy, against latency, memory and energy; target hardware is a laptop GPU and, as the planned edge device, a Raspberry Pi 5. Baseline experiments are under way; no results are reported yet.',
  title: 'Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision',
  subtitle:
    'A Quantitative Study on Efficient AI Deployment, Model Compression, and Performance Trade-Offs · University of East London · 2026–2027',
  question:
    'When compact vision models are compressed for resource-constrained hardware, how much predictive performance is traded for gains in latency, memory and energy, and do aggregate metrics hide losses on minority classes that would change which configuration is worth deploying?',
  measures: [
    ['Accuracy', 'Aggregate and minority-class performance retained after compression.'],
    ['Latency & throughput', 'Measured inference speed on the target device, not estimated from FLOPs.'],
    ['Memory & size', 'Model footprint and runtime memory use.'],
    ['Energy', 'Energy per inference where the hardware allows it to be measured.'],
  ],
  // The design is the planned methodology; results are reported only in statusNote once they exist.
  designHeading: 'Planned study design',
  design: [
    '**Models:** MobileNetV3-Small and EfficientNet-B0; MobileViT-XXS as a conditional third model.',
    '**Datasets:** CIFAR-100 (32 px) and DermaMNIST-C (224 px), with a held-out ISIC 2018 test partition as a secondary evaluation.',
    '**Compression:** FP32, FP16 and INT8 post-training quantization; structured pruning as a secondary technique.',
    '**Deployment stack:** PyTorch reference, ONNX Runtime (CPU and CUDA) and TensorRT, on a laptop GPU, with a Raspberry Pi 5 as the planned edge device.',
    '**Analysis:** multiple seeds per configuration, minority-class versus aggregate effects, and Pareto-efficiency analysis of accuracy against efficiency.',
  ],
  statusNote:
    '**Current status:** dissertation proposal graded 83% (formative assessment). The experimental pipeline has passed its feasibility checks (dataset verification, model export and equivalence tests, quantized engine builds, energy probes). Baseline experiments are under way. **No results are reported yet.**',
} as const

export const dermamnist = {
  status: 'Completed · Team research project',
  short:
    'Completed four-person project at the OTH Regensburg Trustworthy AI Summer School (2026): skin-lesion classification on imbalanced DermaMNIST data, evaluated with balanced accuracy and macro metrics rather than plain accuracy.',
  title: 'DermaMNIST: Trustworthy Computer Vision',
  subtitle: 'Medical image classification · Model evaluation · OTH Regensburg Summer School 2026',
  summary:
    'A four-person project classifying dermatoscopic images into seven skin-lesion categories using the DermaMNIST dataset (MedMNIST). The focus was on how such a model should be evaluated when one class makes up about two thirds of the data, so that accuracy alone is misleading.',
  question:
    'How reliably does a deep-learning classifier perform on imbalanced medical images, and on data that differs from the distribution it was trained on?',
  method: [
    'CNN classifier for 7 lesion classes (28 × 28 images).',
    'Controlled experiments on learning rate, training duration, network depth and data augmentation.',
    'Mean ± standard deviation over three random seeds.',
    'Balanced accuracy, macro-F1, macro precision, one-vs-rest AUC, ROC/PR curves and confusion matrices.',
  ],
  contribution:
    'With the team, I contributed to model training, evaluation and experimentation. I personally built and deployed the web application: a FastAPI + PyTorch inference service and a Next.js frontend, containerised with Docker.',
  keyFinding:
    'Validation **balanced accuracy improved from 0.255 to 0.309** (+5.4 percentage points) after error analysis showed the model was undertrained and training duration was increased.',
  keyFindingNote:
    'Balanced accuracy is the mean of per-class recall. Unlike plain accuracy, it is not inflated by predicting the majority class, which is why both values are modest despite the much higher plain accuracy such models usually report.',
  limitations: [
    'Low image resolution (28 × 28) limits the lesion features the model can learn.',
    'Error analysis showed persistent majority-class bias.',
    'Single public benchmark dataset; results are not evidence of real-world diagnostic performance.',
    'The deployed app is an educational demonstration. **It is not clinically validated and must not be used for diagnosis.**',
  ],
  tags: ['Medical image classification', 'Class imbalance', 'Model evaluation', 'Out-of-distribution behaviour', 'Trustworthy AI', 'Deployment'],
  team: 'Team: Sean Chye, Tan Xian Guang, Paul Yao Kudaya and Tan Zheng Liang, supervised by Tobias Rueckert (OTH Regensburg).',
  demoUrl: 'https://dermafrontend-nine.vercel.app/',
  repoUrl: 'https://github.com/0xNunana/DermaMNIST',
} as const

export const vlmResearch = {
  status: 'Independent research · Released Dec 2026',
  short:
    'Independent research released December 2026 on Zenodo; not peer reviewed. Tests whether INT8 and NF4 quantisation of small vision-language models changes defect verdicts and defect locations differently on MVTec AD and VisA, checked against pixel-level masks.',
  title: 'Quantisation Changes Verdicts and Locations Differently',
  subtitle: 'Mask-verified explanations of small vision-language models for industrial anomaly detection',
  question:
    'A vision-language model can say that a product image shows a defect and where it is. When the model is quantised to fit a 4 GB GPU, does it keep detecting defects but lose the ability to say where they are?',
  approach: [
    'Three small VLMs (Qwen2.5-VL-3B, InternVL3.5-1B, Qwen3-VL-2B), zero-shot on MVTec AD and VisA, at 16-bit, bitsandbytes INT8 and NF4.',
    'Every claimed location checked against pixel-level defect masks and chance baselines, with PatchCore and WinCLIP as reference detectors.',
    'Fixed splits, analysis plans committed before the runs they govern, and paired per-image statistics.',
  ],
  findings: [
    'The main hypothesis, that quantisation changes locations more than verdicts, was not supported on MVTec AD.',
    'The two formats fail differently. INT8 mainly shifts verdicts towards "normal". NF4 lowers Qwen3-VL-2B\'s pointing accuracy from 0.653 to 0.453.',
    'On this GPU, quantisation saves memory but does not make inference faster.',
  ],
  caveat:
    'All three main models use Qwen-family language models, so the results may not hold for other families. The paper has not yet been peer reviewed.',
  paperUrl: 'https://github.com/0xNunana/quantised-vlm-grounding/blob/main/paper/quantised-vlm-grounding.pdf',
  repoUrl: 'https://github.com/0xNunana/quantised-vlm-grounding',
  doi: '10.5281/zenodo.25007593',
  tags: ['Industrial anomaly detection', 'Vision-language models', 'Quantization', 'Explanation faithfulness', 'Reproducible research'],
} as const

export const summerSchool = {
  title: 'International Summer School: Trustworthy AI',
  meta: 'OTH Regensburg, Germany · 10–21 August 2026 · Completed',
  credits: '6 ECTS',
  theme: 'Machine Learning Meets Blockchain',
  text: 'A two-week international programme on trustworthy AI, machine learning and blockchain. It shaped how I evaluate models: reporting metrics that hold up under class imbalance and distribution shift, and being explicit about what a model can and cannot support. The DermaMNIST project above was carried out there.',
} as const

// "What I'm working on" cards on the homepage.
export const currentWork = {
  intro: 'Two research projects on efficient, trustworthy vision models, one of them now released, and one production AI product.',
  cards: [
    {
      kicker: 'MSc Research',
      title: 'Hardware-Aware Edge Computer Vision',
      text: 'Dissertation in progress on how quantization and pruning change accuracy, latency, memory and energy for compact vision models, including effects on minority classes that aggregate accuracy hides. Target hardware: a laptop GPU and, as the planned edge device, a Raspberry Pi 5.',
      tags: ['PyTorch', 'ONNX Runtime', 'TensorRT', 'INT8', 'Edge AI'],
      href: '#research',
      cta: 'Dissertation details',
    },
    {
      kicker: 'Independent Research · Released',
      title: 'Quantised VLMs for Anomaly Detection',
      text: 'Paper and code released: INT8 and NF4 quantisation change what small vision-language models say about industrial defects in different ways, checked against pixel-level masks.',
      tags: ['Vision-Language Models', 'MVTec AD', 'VisA', 'Quantization'],
      href: '#research',
      cta: 'Findings and paper',
    },
    {
      kicker: 'Production Engineering',
      title: 'AI Document Tools at BoxPower',
      text: 'Building an AI-assisted platform that turns screenshots, dashboards and project data into client proposals and technical documents, alongside microgrid and energy-profile tooling.',
      tags: ['Next.js', 'Multimodal LLMs', 'Vercel AI SDK', 'Tool Calling'],
      href: '#experience',
      cta: 'View experience',
    },
  ],
} as const
