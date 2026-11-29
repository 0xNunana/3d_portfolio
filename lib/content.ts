// Single source of truth for every fact shown on the site.
// Everything here is taken from the CV (public/Paul_Yao_Kudaya-Academic-CV.pdf) or the
// previously published site. Do not add results, awards or claims that are not in the CV.

export const site = {
  name: "Paul Yao Kudaya",
  shortName: "Paul Kudaya",
  title: "Software Engineer · Applied AI & Computer Vision · Efficient ML Systems",
  url: "https://0xnunana.vercel.app",
  // ~150 characters so search engines show it in full.
  description:
    "Software engineer (6+ years) shipping multimodal-LLM products and researching efficient, trustworthy computer vision for edge devices. MSc CS, UEL.",
  location: "Accra, Ghana",
  email: "kudayapaul@gmail.com",
  github: "https://github.com/0xnunana",
  linkedin: "https://www.linkedin.com/in/paul-yao-kudaya",
  scholar: "https://scholar.google.com/citations?user=NoePg68AAAAJ",
  cv: "/Paul_Yao_Kudaya-Academic-CV.pdf",
  availability: "Open to PhD positions, research collaborations and applied AI roles",
} as const;

export const nav = [
  { label: "Research", href: "/#research" },
  { label: "Engineering", href: "/#engineering" },
  { label: "About", href: "/#about" },
  { label: "Publications", href: "/#publications" },
  { label: "Contact", href: "/#contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export type ResearchStatus = "Completed" | "In progress" | "Ongoing";

export type ResearchProject = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  kind: string;
  status: ResearchStatus;
  period: string;
  question: string;
  summary: string;
  motivation: string;
  method: { label: string; text: string }[];
  contribution: string;
  results: { headline: string; detail: string } | null;
  progress: string[];
  limitations: string[];
  themes: string[];
  links: { label: string; href: string }[];
  credit?: string;
  viz: "pipeline" | "balanced-accuracy" | "grounding";
};

export const research: ResearchProject[] = [
  {
    slug: "edge-computer-vision",
    index: "R.01",
    title: "Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision",
    subtitle:
      "A quantitative study on efficient AI deployment, model compression and performance trade-offs",
    kind: "MSc dissertation · University of East London",
    status: "In progress",
    period: "2026 – 2027",
    question:
      "When compact vision models are compressed for resource-constrained hardware, how much predictive performance is traded for gains in latency, memory and energy, and do aggregate metrics hide losses on minority classes that would change which configuration is worth deploying?",
    summary:
      "Measuring what quantization actually costs a compact vision model on real hardware: accuracy, latency, throughput, memory, size and energy, including the minority-class losses that aggregate accuracy hides.",
    motivation:
      "Compression is usually reported as a single accuracy number next to a speed-up. On imbalanced data such as dermatology images, a configuration can keep its headline accuracy while losing the rare classes that matter most. The study measures every cost on the target device instead of estimating it from FLOPs.",
    method: [
      { label: "Models", text: "MobileNetV3-Small and EfficientNet-B0; MobileViT-XXS as a conditional third model." },
      { label: "Datasets", text: "CIFAR-100 and DermaMNIST, with a held-out ISIC 2018 partition as a secondary evaluation." },
      { label: "Precision", text: "FP32 reference, FP16 and INT8 post-training quantization; structured pruning as a secondary technique." },
      { label: "Deployment", text: "PyTorch reference, ONNX Runtime (CPU and CUDA) and TensorRT, on a laptop GPU and a Raspberry Pi 5." },
      { label: "Analysis", text: "Multiple seeds per configuration, minority-class versus aggregate effects, and Pareto-efficiency analysis of accuracy against efficiency." },
    ],
    contribution: "Individual MSc project: study design, implementation, benchmarking and analysis.",
    results: null,
    progress: [
      "Dissertation proposal graded 83% (formative assessment).",
      "Feasibility checks passed: dataset verification, model export and equivalence tests, quantized engine builds and energy probes.",
      "Baseline experiments are under way. No results are reported yet.",
    ],
    limitations: [
      "Two hardware targets; findings may not transfer to other accelerators.",
      "Energy is measured only where the hardware exposes it.",
    ],
    themes: ["Edge AI", "Quantization", "Model compression", "Benchmarking", "Pareto analysis"],
    links: [],
    viz: "pipeline",
  },
  {
    slug: "dermamnist",
    index: "R.02",
    title: "Trustworthy Computer Vision for Skin Lesion Classification",
    subtitle: "How should a medical image classifier be evaluated when one class dominates the data?",
    kind: "Team research project · OTH Regensburg Summer School",
    status: "Completed",
    period: "August 2026",
    question:
      "How reliably does a deep-learning classifier perform on imbalanced medical images, and on data that differs from the distribution it was trained on?",
    summary:
      "A seven-class dermatoscopic classifier evaluated with metrics that survive class imbalance, then taken from notebook to a public web application.",
    motivation:
      "In DermaMNIST about two thirds of the images belong to a single class, so a model can score well on plain accuracy by mostly predicting that class. The project focused on evaluation that exposes this, rather than on a headline accuracy figure.",
    method: [
      { label: "Model", text: "CNN classifier for 7 lesion classes on 28 × 28 RGB images (MedMNIST v2)." },
      { label: "Experiments", text: "Controlled variation of learning rate, training duration, network depth and data augmentation." },
      { label: "Rigour", text: "Mean ± standard deviation over three random seeds." },
      { label: "Metrics", text: "Balanced accuracy, macro-F1, macro precision, one-vs-rest AUC, ROC/PR curves and confusion matrices." },
      { label: "Deployment", text: "FastAPI + PyTorch inference service and a Next.js frontend, containerised with Docker." },
    ],
    contribution:
      "With the team: dataset preparation, model training, experimental evaluation and error analysis. Individually: built and deployed the public web application.",
    results: {
      headline: "Validation balanced accuracy 0.255 → 0.309",
      detail:
        "+5.4 percentage points, after error analysis showed the model was undertrained and training duration was increased. Balanced accuracy is the mean of per-class recall, so it is not inflated by predicting the majority class.",
    },
    progress: [],
    limitations: [
      "28 × 28 resolution limits the lesion features the model can learn.",
      "Error analysis showed persistent majority-class bias.",
      "Single public benchmark; results are not evidence of real-world diagnostic performance.",
      "The application is an educational demonstration. It is not clinically validated and must not be used for diagnosis.",
    ],
    themes: ["Medical imaging", "Class imbalance", "Model evaluation", "Out-of-distribution behaviour", "Deployment"],
    links: [
      { label: "Live application", href: "https://dermafrontend-nine.vercel.app/" },
      { label: "Source code", href: "https://github.com/0xNunana/DermaMNIST" },
    ],
    credit:
      "Team: Sean Chye, Tan Xian Guang, Paul Yao Kudaya and Tan Zheng Liang. Supervised by Tobias Rueckert, OTH Regensburg.",
    viz: "balanced-accuracy",
  },
  {
    slug: "explainable-vlm-anomaly-detection",
    index: "R.03",
    title: "Efficient and Explainable Vision-Language Models for Industrial Anomaly Detection",
    subtitle: "Is a model's explanation of a defect supported by the image, and does it survive quantization?",
    kind: "Independent research",
    status: "Ongoing",
    period: "Nov 2026 – present",
    question:
      "When a vision-language model describes a visual defect (“crack, top-left, small”), is that explanation supported by the image? And when the model is quantized to fit edge hardware, does it keep detecting defects while losing the ability to say where they are?",
    summary:
      "Scoring vision-language model explanations of industrial defects against pixel-level ground truth, and testing whether that grounding survives 4-bit quantization.",
    motivation:
      "Vision-language models can produce fluent defect descriptions that sound right without being grounded in the image. For inspection on edge hardware the models must also be quantized, which may degrade localisation before it degrades detection.",
    method: [
      { label: "Data", text: "MVTec AD, with development and evaluation splits and metrics pre-registered on 27 November 2026." },
      { label: "Baselines", text: "PatchCore and WinCLIP as conventional detectors, alongside 4-bit Qwen2.5-VL-3B, on the same evaluation split." },
      { label: "Grounding", text: "Explanations scored with deterministic rules against pixel-level defect masks and compared with chance baselines." },
      { label: "Controls", text: "Perturbation and calibration controls to test visual grounding and explanation faithfulness." },
      { label: "Comparison", text: "Paired, per-image statistics across 16-bit, INT8 and 4-bit precision." },
    ],
    contribution: "Independent project: literature review, research questions, pipeline design and implementation.",
    results: null,
    progress: [
      "Literature review and gap analysis complete: five research questions supported by 100 verified references.",
      "Reproducible evaluation pipeline built; splits and metrics pre-registered.",
      "Baseline evaluations of PatchCore, WinCLIP and 4-bit Qwen2.5-VL-3B complete; perturbation and calibration controls run.",
      "Quantization comparison in preparation. No findings have been published.",
    ],
    limitations: ["Single benchmark (MVTec AD); industrial settings vary widely."],
    themes: ["Vision-language models", "Anomaly detection", "Explanation faithfulness", "Quantization", "Localisation"],
    links: [],
    viz: "grounding",
  },
];

/* ------------------------------------------------------------------ */
/* Engineering                                                         */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    company: "BoxPower",
    role: "Software Engineer",
    place: "California, USA · remote from Ghana",
    period: "Jul 2024 – Present",
    summary:
      "Product engineering for an energy and microgrid company, combining multimodal AI with production web software.",
    highlights: [
      "Built an AI-powered document generation and editing platform: multimodal LLMs (GPT-4o vision) and tool-calling workflows turn screenshots, dashboards and structured project data into client proposals and technical documents, edited in a Syncfusion document editor.",
      "Built internal tools for energy-profile manipulation so engineers can simulate electrical load configurations and microgrid designs with real-time feedback.",
      "Engineered analytics workflows with Mixpanel and Next.js, refactored authentication and session management, and built interactive visualisations of energy interval data.",
    ],
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "GPT-4o vision", "Tool calling", "Syncfusion", "Mixpanel"],
  },
  {
    company: "EnvisoLive",
    role: "Software Engineer (Frontend)",
    place: "Accra, Ghana",
    period: "Jan 2023 – Jun 2024",
    summary: "Web and mobile applications for clients in a three-developer team.",
    highlights: [
      "Led the frontend redesign of Fichi, a booking platform for live-animal transportation.",
      "Led the migration of Tierpass, a live-animal identity suite, from native builds to React Native.",
    ],
    stack: ["React", "React Native", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    company: "Smatpet Logistics",
    role: "Software Engineer (Frontend)",
    place: "Tver, Russia",
    period: "Sep 2019 – Dec 2022",
    summary: "Freight-forwarding software for live-animal logistics.",
    highlights: ["Designed and implemented an analytics dashboard to visualise user-behaviour metrics."],
    stack: ["React", "JavaScript", "jQuery"],
  },
  {
    company: "Blue Skies",
    role: "Quality Assurance Specialist",
    place: "Nsawam, Ghana",
    period: "Sep 2018 – Sep 2019",
    summary: "Quality systems and testing.",
    highlights: [
      "Implemented an in-process quality-control system that improved product accuracy from 85% to 97%.",
      "Ran functional, regression and performance test plans; supported test automation and audit documentation.",
    ],
    stack: [],
  },
] as const;

export const clientWork = [
  {
    name: "Belskóra Essentials",
    kind: "Commerce platform",
    text: "Storefront for a skin-care brand with subscriptions, Paystack payments and an admin dashboard.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Paystack"],
    image: "/belskora.png",
    href: "https://www.belskora.com",
    source: "https://github.com/0xNunana/belskora",
  },
  {
    name: "Sabi Coach",
    kind: "Subscription platform",
    text: "Coaching platform with communities and Stripe subscriptions.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    image: "/Sabi.png",
    href: "https://www.sabicoach.com/",
    source: null,
  },
  {
    name: "Beulah Insure",
    kind: "Client website",
    text: "Marketing and client-facing website for an insurance brokerage.",
    stack: ["Next.js", "React", "TypeScript"],
    image: "/beulah.png",
    href: "https://www.beulahinsure.com/",
    source: null,
  },
] as const;

/* ------------------------------------------------------------------ */
/* About, education, publications                                     */
/* ------------------------------------------------------------------ */

export const path = [
  { year: "2014", text: "BSc Agricultural Biotechnology, KNUST" },
  { year: "2018", text: "Quality assurance, Blue Skies" },
  { year: "2019", text: "Frontend engineering, live-animal logistics" },
  { year: "2024", text: "Multimodal AI and energy software, BoxPower" },
  { year: "2026", text: "MSc Computer Science, UEL · Trustworthy AI, OTH Regensburg" },
  { year: "Next", text: "Doctoral research in efficient and trustworthy computer vision" },
] as const;

export const interests = [
  "Medical computer vision",
  "Efficient and hardware-aware deep learning",
  "Model compression and quantization",
  "Trustworthy and explainable AI",
  "Industrial AI",
  "Robust evaluation",
] as const;

export const education = [
  {
    degree: "MSc Computer Science",
    school: "University of East London",
    period: "Expected 2027",
    note: "Funded by UNICAF. Dissertation: Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision.",
    results: [
      { subject: "Big Data Analytics", grade: 85 },
      { subject: "Advanced Software Engineering", grade: 84 },
      { subject: "AI & Machine Vision", grade: 82 },
      { subject: "Dissertation proposal (formative)", grade: 83 },
      { subject: "Cloud Computing", grade: 68 },
    ],
  },
  {
    degree: "International Summer School: Trustworthy AI",
    school: "OTH Regensburg, Germany",
    period: "10–21 Aug 2026",
    note: "Machine Learning Meets Blockchain. Two-week programme, 6 ECTS. Team project on DermaMNIST skin-lesion classification.",
    results: [],
  },
  {
    degree: "BSc Agricultural Biotechnology",
    school: "Kwame Nkrumah University of Science and Technology",
    period: "2014 – 2018",
    note: "Undergraduate research project later published in Veterinary World (2019).",
    results: [],
  },
] as const;

export const training = [
  { name: "PyTorch Fundamentals", org: "DeepLearning.AI", year: "2026" },
  { name: "Introduction to Responsible AI", org: "Global Center on AI Governance", year: "2026" },
  { name: "Linear Algebra and Regression Fundamentals for Data Science", org: "University of Pittsburgh", year: "2026" },
  { name: "AWS & ML Scholars Challenge", org: "Udacity", year: "2026" },
  { name: "CS50 Introduction to Computer Science", org: "Harvard University", year: "2025" },
  { name: "Enterprise Design Thinking Practitioner", org: "IBM", year: "2022" },
] as const;

export const publications = [
  {
    title:
      "Comparative analysis of hatcheries contribution to poor development of day-old chicks based on biological and immunological performance",
    authors: ["P. P. Yeboah", "L. A. Konadu", "J. A. Hamidu", "E. A. Poku", "D. Wakpal", "P. Y. Kudaya", "A. Dey", "S. M. Siddiq"],
    self: "P. Y. Kudaya",
    venue: "Veterinary World",
    details: "12(11), 1849–1857",
    year: "2019",
    date: "November 2019",
    doi: "10.14202/vetworld.2019.1849-1857",
    note: "From my undergraduate research in Agricultural Biotechnology. It is outside computer science, but it is where I learned to design controlled comparisons and take work through peer review.",
  },
] as const;

export const skills = [
  { group: "Software engineering", items: ["TypeScript", "JavaScript", "Python", "React", "Next.js", "React Native", "Node.js", "PostgreSQL", "Prisma", "Supabase", "REST & GraphQL"] },
  { group: "Applied AI", items: ["Multimodal LLMs", "Tool calling", "Vercel AI SDK", "PyTorch", "scikit-learn", "CNNs", "Model evaluation", "FastAPI inference"] },
  { group: "Efficient & trustworthy AI", items: ["Post-training quantization", "ONNX Runtime", "TensorRT", "Latency & energy benchmarking", "Explanation grounding", "Imbalanced-data evaluation"] },
  { group: "Infrastructure", items: ["Docker", "Linux", "Git", "Vercel", "CUDA", "Hadoop & Hive"] },
] as const;
