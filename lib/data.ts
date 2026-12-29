import React from "react";
import Image from "next/image";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { BsCodeSlash } from "react-icons/bs";

import Beulah from '@/public/beulah.png'
import Belskora from '@/public/belskora.png'
import Sabi from '@/public/Sabi.png'
// Root-relative hashes, so the menu also works from the case-study pages.
export const links = [
  { name: "Home", href: "/#home" },
  { name: "Research", href: "/#research" },
  { name: "Directions", href: "/#research-directions" },
  { name: "Engineering", href: "/#engineering" },
  { name: "Experience", href: "/#experience" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
] as const;

export const siteConfig = {
  name: "Paul Yao Kudaya",
  title: "Computer Vision, Research Engineering & Trustworthy AI",
  url: "https://www.paulyaokudaya.com",
  // Kept under ~160 chars so Google shows it in full instead of truncating mid-sentence.
  description:
    "Software engineer and independent AI researcher in computer vision, efficient machine learning and trustworthy AI. Research, publications and production work.",
  github: "https://github.com/0xNunana",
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
export const CV_UPDATED = "2026-12-29";
// Research engineering CV. Source: cv/research-engineering.html, built with scripts/build-cv.sh research.
// Short public address: /cv/research-engineering.
export const RESEARCH_CV_PATH = "/Paul_Yao_Kudaya-Research-Engineering-CV.pdf";
export const RESEARCH_CV_UPDATED = "2026-12-29";
// Software engineering CV. Source: cv/software-engineering.html, built with scripts/build-cv.sh software.
// Short public address: /cv/software-engineering.
export const SOFTWARE_CV_PATH = "/Paul_Yao_Kudaya-Software-Engineer-CV.pdf";
export const SOFTWARE_CV_UPDATED = "2026-12-29";

export const experiencesData = [
  {
    title: "Software Engineer",
    location: "BoxPower Inc.",
    description:
      "Product engineering for an energy and microgrid company, combining AI capabilities with production web software.",
    highlights: [
      "AI proposal generation with tool calling, schema-validated output and multimodal editing.",
      "Front ends for microgrid optimisation (NREL REopt) and energy modelling, including a PV calculator tested against PVWatts output.",
      "Build and release pipeline for five open-source in-browser editors, and real-time collaborative document editing.",
      "Schema-driven data tools, access control and product analytics.",
    ],
    caseStudy: "/engineering/multimodal-ai-systems",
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
    caseStudy: null,
    icon: React.createElement(FaReact),
    date: "Jan 2023 – Jun 2024",
  },
  {
    title: "Software Engineer (Frontend)",
    location: "Smatpet Logistics · Tver, Russia",
    description:
      "Frontend development of a freight-forwarding application for live-animal logistics, including an analytics dashboard for user-behaviour metrics.",
    highlights: [],
    caseStudy: null,
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2019 – Dec 2022",
  },
  {
    title: "Quality Assurance Specialist",
    location: "Blue Skies · Nsawam, Ghana",
    description:
      "Implemented an in-process quality-control system (product accuracy improved from 85% to 97%) and ran functional, regression and performance test plans.",
    highlights: [],
    caseStudy: null,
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
      paperUrl: "https://github.com/0xNunana/quantised-vlm-grounding/blob/v1.0.0/paper/quantised-vlm-grounding.pdf",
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

// Client websites and applications, shown under "Selected Commercial Engineering".
export const projectsData = [
  {
    title: "Sabi Coach",
    category: "Web application",
    status: "Completed",
    description: "Coaching platform with communities and subscriptions.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Stripe"],
    imageUrl: Sabi,
    href: 'https://www.sabicoach.com/'
  },
  {
    title: "Belskóra Essentials",
    category: "Web application",
    status: "Completed",
    description: "Skin-care brand store with a product catalogue, cart and Paystack checkout.",
    tags: ["TypeScript", "Next.js", "Tailwind", "Paystack"],
    imageUrl: Belskora,
    href: 'https://www.belskora.com'
  },
  {
    title: "Beulah Insure",
    category: "Website",
    status: "Completed",
    description: "Marketing and client-facing website for an insurance brokerage.",
    tags: ["TypeScript", "React", "Next.js"],
    imageUrl: Beulah,
    href: 'https://www.beulahinsure.com/'
  },
] as const;

// level: "production" = used in shipped work; "research" = used in MSc / research projects; "learning" = currently developing.
export type SkillLevel = "production" | "research" | "learning";

export const skillsData: Record<string, { name: string; level: SkillLevel }[]> = {
  "Computer Vision & Multimodal AI": [
    { name: "Multimodal LLM integration", level: "production" },
    { name: "Vision-language model evaluation", level: "research" },
    { name: "Image classification (CNNs)", level: "research" },
    { name: "Industrial anomaly detection", level: "research" },
    { name: "Medical image benchmarks", level: "research" },
    { name: "Explanation grounding", level: "research" },
  ],
  "Machine Learning & Model Optimisation": [
    { name: "PyTorch", level: "research" },
    { name: "scikit-learn", level: "research" },
    { name: "Post-training quantisation (INT8, 4-bit)", level: "research" },
    { name: "Mixed-precision inference", level: "research" },
    { name: "ONNX Runtime", level: "research" },
    { name: "TensorRT", level: "research" },
    { name: "CUDA", level: "research" },
    { name: "Model export and equivalence checks", level: "research" },
  ],
  "Research Engineering & Statistical Evaluation": [
    { name: "Python", level: "research" },
    { name: "Paired experiments", level: "research" },
    { name: "Statistical evaluation (McNemar, bootstrap CIs)", level: "research" },
    { name: "Imbalanced-data evaluation", level: "research" },
    { name: "Distribution-shift testing", level: "research" },
    { name: "Reproducible pipelines", level: "research" },
  ],
  "Production AI & Software Engineering": [
    { name: "Tool calling", level: "production" },
    { name: "Schema validation (Zod)", level: "production" },
    { name: "TypeScript", level: "production" },
    { name: "React", level: "production" },
    { name: "Next.js", level: "production" },
    { name: "React Native", level: "production" },
    { name: "Node.js", level: "production" },
    { name: "Automated testing (Vitest, Playwright)", level: "production" },
  ],
  "Infrastructure & Deployment": [
    { name: "PostgreSQL", level: "production" },
    { name: "Docker", level: "production" },
    { name: "GitHub Actions", level: "production" },
    { name: "AWS S3", level: "production" },
    { name: "Auth0 access control", level: "production" },
    { name: "FastAPI model serving", level: "research" },
  ],
  "Developing Research Areas": [
    { name: "Structured pruning", level: "learning" },
    { name: "Raspberry Pi 5 deployment (planned)", level: "learning" },
  ],
};
