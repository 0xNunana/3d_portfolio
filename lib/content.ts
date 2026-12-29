// Narrative content for the site, kept as plain text so the pages and the AI-facing files
// (/llms.txt and /llms-full.txt, built by lib/llms.ts) always say the same thing.
// Project content lives in lib/caseStudies.ts.
//
// Inline markup: **bold** and *italic* only. Components render it with lib/inline.tsx;
// the llms files use it as Markdown as-is. Edit the text here, not in the components.
//
// Accuracy rules: only state what is verifiable. Keep status labels honest
// (in progress / completed / released, peer reviewed or not).

export const profile = {
  // Professional positioning: the summary in /llms.txt, /llms-full.txt and the Person JSON-LD.
  positioning:
    'Paul Yao Kudaya is a software engineer and independent AI researcher working at the intersection of computer vision, research engineering, efficient machine learning and trustworthy AI, with a developing focus on technical AI safety.',
  // Tells a reader of the llms files how much weight each area carries. Summarises the Research Directions section.
  scope:
    'Most of the completed and released work is in computer vision, model compression and model evaluation, alongside professional software engineering. Medical AI is an application interest, studied on public benchmarks. Technical AI safety is a genuine but developing direction: there is no frontier-model work yet, and it is not the whole of this profile.',
  headline: 'Software Engineer & Independent AI Researcher',
  tagline: 'Computer Vision · Research Engineering · Trustworthy AI',
  pitch:
    'I build and evaluate computer vision, multimodal AI and efficient machine learning systems, investigating how models behave under compression, distribution shift and deployment constraints. My work combines empirical research with over six years of professional software engineering.',
  academicContext:
    'Currently completing an MSc in Computer Science at the University of East London, with interests in doctoral research, model reliability and technical AI safety.',
  availability:
    "I'm open to roles in computer vision and machine learning research engineering, AI evaluation and model reliability, technical AI safety, and applied or multimodal AI engineering. I'm also looking for funded PhD positions, research fellowships, research internships and interdisciplinary collaborations.",
  // Anticipated, not guaranteed: keep that wording.
  timing:
    "I'm based in Ghana and open to remote work or international relocation. I expect to be available full-time from June 2027, after my planned MSc dissertation submission in March 2027.",
} as const

export const aboutParagraphs = [
  'My first research was in biology. I studied Agricultural Biotechnology at KNUST (2014–2018), and my undergraduate project, a controlled comparison of hatchery practices and chick development, became part of a co-authored, peer-reviewed article in *Veterinary World* in 2019. It taught me to design experiments and compare groups fairly, and it is still useful: it shapes how I run machine learning experiments and why medical AI interests me.',
  'I moved into software through quality assurance, then spent several years as a frontend engineer building logistics, booking and mobile applications. Since 2024 I have worked at BoxPower, building AI-assisted document tools with multimodal LLMs alongside energy and microgrid software.',
  "I'm now completing an MSc in Computer Science at the University of East London (expected 2027, funded by UNICAF) and doing independent research in computer vision. In August 2026 I also completed a Trustworthy AI summer school at OTH Regensburg in Germany. One question runs through this work: when a vision model is compressed or deployed, what breaks, and would the usual metrics show it?",
  'I want to take that question further through research engineering or a PhD in computer vision, efficient machine learning and trustworthy AI. It also draws me to technical AI safety, where I am still building experience.',
] as const

export const researchInterests = [
  'Computer vision and multimodal AI',
  'Efficient and hardware-aware deep learning',
  'Model evaluation, robustness and reliability',
  'Explanation grounding',
  'Medical AI and safety-critical applications',
  'Technical AI safety and assurance',
] as const

export const researchIntro =
  'I study how computer vision and multimodal models behave when they are compressed, shifted to new data or deployed, and whether standard metrics would reveal their failures. Each project states its status, its limits and what I did myself.'

// Research Directions. In every direction, "work" is something a case study backs up (with its status),
// and "interests" are topics being explored. Never move an item from interests to work without evidence.
export type ResearchDirection = {
  title: string
  summary: string
  work: readonly { text: string; path: string; link: string }[]
  workHeading?: string
  interests: readonly string[]
  interestsHeading?: string
  note?: string
}

export const directionsIntro =
  'Five connected themes. Each one separates the work behind it from the topics I am still exploring.'

export const directions: readonly ResearchDirection[] = [
  {
    title: 'Computer Vision & Multimodal AI',
    summary: 'Building and testing models that interpret images, and checking whether what they say about an image holds up.',
    work: [
      { text: 'Vision-language models for industrial anomaly detection, with their boxes checked against pixel masks', path: '/research/quantised-vlm', link: 'Quantised VLMs' },
      { text: 'Skin-lesion image classification with a small CNN, as a team project', path: '/research/dermamnist', link: 'DermaMNIST' },
      { text: 'Multimodal language models in production document tools', path: '/engineering/multimodal-ai-systems', link: 'Production systems' },
    ],
    interests: ['Visual reasoning', 'Multimodal evaluation', 'Medical computer vision'],
  },
  {
    title: 'Efficient & Hardware-Aware Machine Learning',
    summary: 'Measuring what compression costs in accuracy and behaviour, as well as what it saves.',
    work: [
      { text: 'Post-training quantisation, mixed-precision rules, model export and equivalence checks for compact vision models. Device benchmarks are planned, not yet reported', path: '/research/edge-ai', link: 'Edge AI' },
      { text: 'INT8 and 4-bit vision-language models, with memory and speed measured on one 4 GB GPU', path: '/research/quantised-vlm', link: 'Quantised VLMs' },
      { text: 'Quantised driving planners: in progress, no results reported', path: '/research/drivequant', link: 'DriveQuant' },
    ],
    interests: ['Hardware-aware optimisation', 'Inference on resource-constrained devices', 'Accuracy and efficiency trade-offs'],
  },
  {
    title: 'Trustworthy AI & Model Evaluation',
    summary: 'The thread that connects my projects: finding failures that an average score hides.',
    work: [
      { text: 'Paired, per-image statistics with released outputs, including a main hypothesis that was not supported', path: '/research/quantised-vlm', link: 'Quantised VLMs' },
      { text: 'Distribution-shift testing, where minority-class recall fell further than accuracy', path: '/research/edge-ai', link: 'Edge AI' },
      { text: 'Evaluation under class imbalance, with three seeds and error analysis', path: '/research/dermamnist', link: 'DermaMNIST' },
    ],
    interests: ['Robustness', 'Evidence grounding', 'Reproducible evaluation'],
  },
  {
    title: 'Medical AI & Safety-Critical Systems',
    summary: 'Applications where a rare error can matter more than a good average. None of this work is clinical validation or evidence about real vehicles.',
    work: [
      { text: 'Class-level recall on public dermatology benchmarks', path: '/research/edge-ai', link: 'Edge AI' },
      { text: 'Scene-by-scene, offline evaluation pipeline for driving planners, with the confirmatory evaluation still to run', path: '/research/drivequant', link: 'DriveQuant' },
      { text: 'Evidence-grounded extraction from neurosurgical notes: proposed, not yet built', path: '/research/neurobook', link: 'NeuroBook' },
    ],
    workHeading: 'Work and proposals',
    interests: ['Reliable medical AI evaluation', 'Human oversight', 'Abstention when evidence is missing'],
  },
  {
    title: 'Technical AI Safety & Assurance',
    summary: 'A direction I am developing. My evaluation research and production engineering give me methods that transfer, but I have not yet worked on frontier models.',
    work: [
      { text: "Checking a model's stated evidence against ground truth", path: '/research/quantised-vlm', link: 'Quantised VLMs' },
      { text: 'Diagnosing why a compressed model failed, in a pilot on validation data', path: '/research/edge-ai', link: 'Edge AI' },
      { text: 'Constraining a language model with tools and a checked output schema, with an editable draft for a person to review', path: '/engineering/multimodal-ai-systems', link: 'Production systems' },
    ],
    workHeading: 'What transfers',
    interests: ['Frontier model evaluations', 'AI control and monitoring', 'Scalable oversight', 'AI assurance', 'Behavioural evaluation and robustness', 'Reliability of deployed AI systems'],
    interestsHeading: 'Developing interests, not past work',
    note: 'Evaluating compressed vision models is not the same as frontier alignment research, and I do not present it as such.',
  },
]

export const doctoral = {
  title: 'Doctoral Research Interests',
  paragraphs: [
    'I am interested in pursuing doctoral research at the intersection of computer vision, efficient machine learning and trustworthy AI. My research interests include model robustness, multimodal systems, hardware-aware optimisation, reliable medical AI and evaluation methods that reveal failures hidden by aggregate performance metrics.',
    'I am also exploring how these research methods can contribute to technical AI safety, particularly frontier model evaluation, monitoring and assurance.',
  ],
  fields: ['Computer vision', 'Machine learning', 'Medical imaging', 'Multimodal learning', 'Trustworthy and responsible AI', 'Efficient deep learning', 'Autonomous systems', 'Technical AI safety'],
} as const

export const training = [
  { name: 'International Summer School: Trustworthy AI', detail: 'OTH Regensburg · August 2026 · 6 ECTS', url: null },
  { name: 'Future of AI', detail: 'BlueDot Impact · Completed December 2026', url: 'https://bluedot.org/certification?id=recR0IXYQu6ZFXC1J' },
  { name: 'Introduction to Responsible AI', detail: 'Global Center on AI Governance · Completed October 2026', url: '/certifications/responsibleai.pdf' },
] as const
