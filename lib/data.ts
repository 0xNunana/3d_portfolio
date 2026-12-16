import React from "react";
import Image from "next/image";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { BsCodeSlash } from "react-icons/bs";

// Images (Using existing ones as placeholders where appropriate, or we can use generic icons later if images are missing)
import nike from "@/public/nike.png";
import car from "@/public/car.png";
import jumia from "@/public/jumia.png";
import uber from '@/public/home.png';
import xing from '@/public/xing.png'
import DermaMnist from '@/public/dermamnist.png'
import Beulah from '@/public/beulah.png'
import Belskora from '@/public/belskora.png'
import Sabi from '@/public/Sabi.png'
export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "Research",
    hash: "#research",
  },
  {
    name: "Engineering",
    hash: "#engineering",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const siteConfig = {
  name: "Paul Yao Kudaya",
  title: "Software Engineer | Applied AI & Computer Vision | Efficient ML Systems",
  url: "https://www.paulyaokudaya.com",
  // Kept under ~160 chars so Google shows it in full instead of truncating mid-sentence.
  description:
    "Software engineer (6+ years) shipping multimodal-LLM products and researching efficient, trustworthy computer vision for edge devices. MSc CS, UEL.",
  github: "https://github.com/0xnunana",
  linkedin: "https://www.linkedin.com/in/paul-yao-kudaya",
  scholar: "https://scholar.google.com/citations?user=NoePg68AAAAJ",
  email: "kudayapaul@gmail.com",
  // ORCID iD as a full URL (https://orcid.org/0000-0000-0000-0000) once registered. While null it is
  // left out everywhere; when set it is added to the JSON-LD (sameAs + identifier) and the llms files.
  orcid: null as string | null,
} as const;

// The CV is swapped with scripts/update-cv.sh, which keeps this file name and bumps CV_UPDATED.
// Short public address: /cv (app/cv/route.ts redirects here).
export const CV_PATH = "/Paul_Yao_Kudaya-Academic-CV.pdf";
export const CV_UPDATED = "2026-12-09";

export const experiencesData = [
  {
    title: "Software Engineer",
    location: "BoxPower Inc. · Remote from Ghana",
    description:
      "Product engineering for an energy and microgrid company, combining AI capabilities with production web software.",
    highlights: [
      "AI proposal generator (GPT-4o, Vercel AI SDK): the model calls tools that pull a design's financial, cost and hardware data, then returns a Zod-validated document plan that is rendered to Word through about 25 custom DOCX builders. A multimodal assist endpoint rewrites selected text from an instruction and a page screenshot.",
      "Microgrid design and energy modelling: the front end for NREL REopt optimisation jobs, a PV production calculator tested against NREL PVWatts output, EV charging loads through NREL EnSite, and an NSRDB weather-data cache in AWS S3.",
      "Document infrastructure: a build and release pipeline (Python, Rust patch series, WebAssembly, GitHub Actions) for five open-source in-browser editors, real-time collaborative Word editing over SignalR, and a Scope of Work and bid-form generator.",
      "Product data and platform work: schema-driven tools with a React Flow schema canvas and a visual SQL query builder, plus Auth0 access control and Mixpanel analytics with KPI dashboards across several BoxPower apps.",
    ],
    icon: React.createElement(BsCodeSlash),
    date: "Jul 2024 – Present",
  },
  {
    title: "Software Engineer (Frontend)",
    location: "EnvisoLive · Accra, Ghana",
    description:
      "Web and mobile applications for clients in a three-developer team.",
    highlights: [
      "Led the frontend redesign of Fichi, a booking platform for live-animal transportation.",
      "Led the migration of Tierpass, a live-animal identity suite, from native builds to React Native.",
    ],
    icon: React.createElement(FaReact),
    date: "Jan 2023 – Jun 2024",
  },
  {
    title: "Software Engineer (Frontend)",
    location: "Smatpet Logistics · Tver, Russia",
    description:
      "Frontend development of a freight-forwarding application for live-animal logistics, including an analytics dashboard for user-behaviour metrics.",
    highlights: [],
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2019 – Dec 2022",
  },
  {
    title: "Quality Assurance Specialist",
    location: "Blue Skies · Nsawam, Ghana",
    description:
      "Implemented an in-process quality-control system (product accuracy improved from 85% to 97%) and ran functional, regression and performance test plans.",
    highlights: [],
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2018 – Sep 2019",
  },
] as const;

export const educationData = [
  {
    degree: "MSc Computer Science",
    school: "University of East London (UEL)",
    description:
      "In progress, funded by UNICAF. Dissertation: Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision.",
    results: [
      { subject: "Big Data Analytics", grade: "85%" },
      { subject: "Advanced Software Engineering", grade: "84%" },
      { subject: "AI & Machine Vision", grade: "82%" },
      { subject: "Cloud Computing", grade: "68%" },
      { subject: "Dissertation Proposal (formative)", grade: "83%" },
    ],
    date: "Expected 2027",
    icon: React.createElement(Image, { src: "/uel.png", width: 40, height: 40, alt: "University of East London logo", className: "rounded-full object-contain" }),
  },
  {
    degree: "International Summer School: Trustworthy AI – Machine Learning Meets Blockchain",
    school: "OTH Regensburg, Germany",
    description:
      "Completed two-week programme (6 ECTS) covering trustworthy AI, machine learning and blockchain. Team project on DermaMNIST skin-lesion classification.",
    results: [],
    date: "10–21 Aug 2026",
    icon: React.createElement(Image, {
      src: "/oth.png",
      width: 40,
      height: 40,
      alt: "OTH Regensburg logo",
      className: "rounded-full object-contain"
    }),
  },
  {
    degree: "BSc Agricultural Biotechnology",
    school: "Kwame Nkrumah University of Science and Technology (KNUST)",
    description:
      "Training in biology and laboratory experimentation. The undergraduate research project was later published in Veterinary World (2019).",
    results: [],
    date: "2014 – 2018",
    icon: React.createElement(Image, { src: "/knust.png", width: 40, height: 40, alt: "KNUST logo", className: "rounded-full object-contain bg-white" }),
  }
] as const;

// Each entry is checked against its DOI record (Crossref / Zenodo API); keep it that way when adding one.
// peerReviewed: false marks a preprint or self-archived release. doiRecord: what the DOI itself identifies.
// datePublished: ISO date from the DOI record. note: shown under the entry on the site (null for none).
export const publicationsData = [
  {
    title:
      "Quantisation Changes Verdicts and Locations Differently: Mask-Verified Explanations of Small Vision-Language Models for Industrial Anomaly Detection",
    authors: ["P. Y. Kudaya"],
    self: "P. Y. Kudaya",
    venue: "Zenodo",
    details: "release v1.0.0, paper, code and run outputs (not peer reviewed)",
    date: "December 2026",
    datePublished: "2026-12-09",
    doi: "10.5281/zenodo.25007593",
    peerReviewed: false,
    status: "Self-archived research release (paper, code and run outputs), not peer reviewed",
    // The DOI is a Zenodo software record (v1.0.0, Apache-2.0) that contains the paper.
    doiRecord: "software",
    journal: null,
    release: {
      version: "1.0.0",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      programmingLanguage: "Python",
      repoUrl: "https://github.com/0xNunana/quantised-vlm-grounding",
      paperUrl: "https://github.com/0xNunana/quantised-vlm-grounding/blob/main/paper/quantised-vlm-grounding.pdf",
    },
    note: null,
  },
  {
    title:
      "Comparative analysis of hatcheries contribution to poor development of day-old chicks based on biological and immunological performance",
    authors: ["P. P. Yeboah", "L. A. Konadu", "J. A. Hamidu", "E. A. Poku", "D. Wakpal", "P. Y. Kudaya", "A. Dey", "S. M. Siddiq"],
    self: "P. Y. Kudaya",
    venue: "Veterinary World",
    details: "12(11), 1849–1857",
    date: "November 2019",
    datePublished: "2019-11-26",
    doi: "10.14202/vetworld.2019.1849-1857",
    peerReviewed: true,
    status: "Peer-reviewed journal article",
    doiRecord: "article",
    journal: {
      name: "Veterinary World",
      issn: ["0972-8988", "2231-0916"],
      volume: "12",
      issue: "11",
      pageStart: "1849",
      pageEnd: "1857",
    },
    release: null,
    note: "Based on my undergraduate research project in Agricultural Biotechnology (KNUST). It is outside computer science, but it is where I learned to design experiments, compare groups under controlled conditions and take work through peer review. I apply the same habits to machine learning research.",
  },
] as const;

export const projectsData = [
  {
    title: "DermaMNIST Classifier",
    category: "AI / ML",
    status: "Deployed · Research Project",
    description: "Team research project on skin-lesion classification (OTH Regensburg). I took the trained model to a public web app: FastAPI + PyTorch inference service and a Next.js frontend, containerised with Docker.",
    tags: ["PyTorch", "FastAPI", "Next.js", "Docker", "Computer Vision"],
    imageUrl: DermaMnist,
    githubUrl: 'https://github.com/0xNunana/DermaMNIST',
    href: 'https://dermafrontend-nine.vercel.app/'
  },
  {
    title: "Beulah Insure",
    category: "Web",
    status: "Completed",
    description: "Marketing and client-facing website for an insurance brokerage.",
    tags: ["TypeScript", "React", "Next.js"],
    imageUrl: Beulah, // Placeholder
    githubUrl: 'https://github.com/0xnunana/beulah',
    href: 'https://www.beulahinsure.com/'
  },
  {
    title: "Sabi Coach",
    category: "Web",
    status: "Completed",
    description: "Production-oriented application involving coaching, communities and subscriptions.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Stripe"],
    imageUrl: Sabi, // Placeholder
    githubUrl: 'https://github.com/0xnunana/sabicoach',
    href: 'https://www.sabicoach.com/'
  },
  {
    title: "Belskóra Essentials",
    category: "Web",
    status: "Completed",
    description: "Application for skin-care brand with subscriptions and admin dashboard.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Tailwind", "Paystack"],
    imageUrl: Belskora, // Placeholder
    href: 'https://www.belskora.com',
    githubUrl: 'https://github.com/0xnunana/belskora'
  }

  // {
  //   title: "TeamCard",
  //   category: "Web",
  //   status: "Completed",
  //   description: "Modern full-stack web application with advanced user features.",
  //   tags: ["Next.js", "Tailwind", "Prisma"],
  //   imageUrl: car, // Placeholder
  //   href: 'https://github.com/0xnunana'
  // },
  // {
  //   title: "Kidi",
  //   category: "Mobile",
  //   status: "Completed",
  //   description: "Cross-platform mobile application for real-time interactions.",
  //   tags: ["React Native", "Expo"],
  //   imageUrl: xing, // Placeholder
  //   href: 'https://github.com/0xnunana'
  // },
  // {
  //   title: "StackUp",
  //   category: "Web",
  //   status: "Completed",
  //   description: "Fintech-oriented application for tracking and managing assets.",
  //   tags: ["React", "TypeScript", "Node.js"],
  //   imageUrl: car, // Placeholder
  //   href: 'https://github.com/0xnunana'
  // },
] as const;

export const legacyProjectsData = [
  {
    title: "Nike Clone",
    description: "Frontend clone of Nike",
    tags: ["React", "TypeScript", "Next.js", "Tailwind"],
    imageUrl: nike,
    href: 'https://nike-seven-gamma.vercel.app/'
  },
  {
    title: "Jumia Clone",
    description: "Frontend clone of Jumia homepage",
    tags: ["React", "Next.js", "Tailwind", "TypeScript"],
    imageUrl: jumia,
    href: 'https://jumia-sand.vercel.app/'
  },
  {
    title: "Uber Clone",
    description: "Uber prototype",
    tags: ["React Native", "Expo", "Tailwind", "Google Apis", "TypeScript"],
    imageUrl: uber,
    href: 'https://qr.expo.dev/eas-update?updateId=3348e070-d989-469a-8202-aaf0b707fa8f&appScheme=exp&host=u.expo.dev'
  }
] as const;

// level: "production" = used in shipped work; "research" = used in MSc / research projects; "learning" = currently developing.
export type SkillLevel = "production" | "research" | "learning";

export const skillsData: Record<string, { name: string; level: SkillLevel }[]> = {
  "Software Engineering": [
    { name: "TypeScript", level: "production" },
    { name: "JavaScript", level: "production" },
    { name: "React", level: "production" },
    { name: "Next.js", level: "production" },
    { name: "Node.js", level: "production" },
    { name: "React Native", level: "production" },
    { name: "Tailwind CSS", level: "production" },
    { name: "PostgreSQL", level: "production" },
    { name: "Prisma", level: "production" },
    { name: "Supabase", level: "production" },
    { name: "Python", level: "research" },
    { name: "FastAPI", level: "research" },
  ],
  "Applied AI & Machine Learning": [
    { name: "Multimodal LLM integration", level: "production" },
    { name: "Tool calling / AI workflows", level: "production" },
    { name: "Vercel AI SDK", level: "production" },
    { name: "PyTorch", level: "research" },
    { name: "Computer Vision", level: "research" },
    { name: "CNNs", level: "research" },
    { name: "Model Evaluation", level: "research" },
    { name: "Model Deployment", level: "research" },
    { name: "scikit-learn", level: "research" },
  ],
  "Efficient & Trustworthy AI": [
    { name: "Post-training Quantization (INT8 / 4-bit)", level: "research" },
    { name: "ONNX Runtime", level: "research" },
    { name: "TensorRT", level: "research" },
    { name: "Latency & Energy Benchmarking", level: "research" },
    { name: "Explanation Grounding Evaluation", level: "research" },
    { name: "Imbalanced-data Evaluation", level: "research" },
    { name: "Structured Pruning", level: "learning" },
    { name: "Edge Deployment (Raspberry Pi 5, planned)", level: "learning" },
  ],
  "Tools & Infrastructure": [
    { name: "Git & GitHub", level: "production" },
    { name: "Vercel", level: "production" },
    { name: "Docker", level: "production" },
    { name: "Linux", level: "production" },
    { name: "CUDA", level: "research" },
  ],
};
