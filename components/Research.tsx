'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { NavViewer } from '@/lib/navView'
import { publicationsData, siteConfig } from '@/lib/data'

type Status = 'completed' | 'in-progress' | 'ongoing'

const statusStyles: Record<Status, string> = {
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  ongoing: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
}

const StatusBadge = ({ status, children }: { status: Status; children: React.ReactNode }) => (
  <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3 tracking-wide uppercase ${statusStyles[status]}`}>
    {children}
  </span>
)

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h4 className="font-bold mb-2 uppercase tracking-wider text-sm text-gray-500 dark:text-gray-400">{title}</h4>
    <div className="text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
  </div>
)

const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((tag) => (
      <li key={tag} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-md">
        {tag}
      </li>
    ))}
  </ul>
)

const ExtLink = ({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`px-6 py-2 font-medium rounded-full hover:scale-105 transition ${primary
      ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
      : 'bg-white text-gray-900 border border-gray-300 dark:bg-gray-800 dark:text-white dark:border-gray-700'
      }`}
  >
    {children}
  </a>
)

const cardClass = 'mb-16 bg-gray-50 border border-gray-200 dark:bg-gray-900/50 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm'
const reveal = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const Research = () => {
  const { ref } = NavViewer('Research', 0.1)

  return (
    <section id="research" ref={ref} className="mb-28 max-w-[68rem] w-full scroll-mt-28">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold font-montserrat mb-4">Research</h2>
        <p className="text-gray-600 dark:text-white/80 text-lg max-w-3xl mx-auto">
          My research asks what it costs to make computer vision models efficient and trustworthy enough to deploy, and how to measure that cost honestly: beyond aggregate accuracy, on real hardware, and for the cases that matter most.
        </p>
      </div>

      {/* MSc DISSERTATION */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="in-progress">MSc Dissertation · In progress</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">
              Hardware-Aware Optimization of Deep Learning Models for Real-Time Edge Computer Vision
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              A Quantitative Study on Efficient AI Deployment, Model Compression, and Performance Trade-Offs · University of East London · 2026–2027
            </p>
          </header>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                When compact vision models are compressed for resource-constrained hardware, how much predictive performance is traded for gains in latency, memory and energy, and do aggregate metrics hide losses on minority classes that would change which configuration is worth deploying?
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ['Accuracy', 'Aggregate and minority-class performance retained after compression.'],
              ['Latency & throughput', 'Measured inference speed on the target device, not estimated from FLOPs.'],
              ['Memory & size', 'Model footprint and runtime memory use.'],
              ['Energy', 'Energy per inference where the hardware allows it to be measured.'],
            ].map(([title, text]) => (
              <div key={title} className="bg-white dark:bg-gray-800/80 p-5 rounded-xl border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">{title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{text}</p>
              </div>
            ))}
          </div>

          <Block title="Study design">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Models:</strong> MobileNetV3-Small and EfficientNet-B0; MobileViT-XXS as a conditional third model.</li>
              <li><strong>Datasets:</strong> CIFAR-100 (32 px) and DermaMNIST-C (224 px), with a held-out ISIC 2018 test partition as a secondary evaluation.</li>
              <li><strong>Compression:</strong> FP32, FP16 and INT8 post-training quantization; structured pruning as a secondary technique.</li>
              <li><strong>Deployment stack:</strong> PyTorch reference, ONNX Runtime (CPU and CUDA) and TensorRT, on a laptop GPU and a Raspberry Pi 5.</li>
              <li><strong>Analysis:</strong> multiple seeds per configuration, minority-class versus aggregate effects, and Pareto-efficiency analysis of accuracy against efficiency.</li>
            </ul>
          </Block>

          <div className="bg-white dark:bg-gray-950 p-4 sm:p-6 rounded-xl border border-gray-200 dark:border-gray-800 overflow-x-auto">
            <pre className="text-xs md:text-sm text-gray-800 dark:text-gray-300 font-mono leading-relaxed min-w-[460px] w-fit mx-auto" aria-label="Experimental pipeline diagram">
              {`  Dataset ──► Train FP32 baseline (multiple seeds)
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
        FP32          FP16 / INT8     Pruned
       (reference)    quantized       (secondary)
          └──────────────┼──────────────┘
                         ▼
   Export ──► ONNX Runtime / TensorRT ──► Laptop GPU · Raspberry Pi 5
                         ▼
     Accuracy · Latency · Throughput · Memory · Size · Energy
                         ▼
                 Pareto trade-off analysis`}
            </pre>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 dark:bg-purple-900/20 dark:border-purple-700 rounded-r-lg">
            <p className="text-purple-900 dark:text-purple-200 text-sm">
              <strong>Current status:</strong> dissertation proposal graded 83% (formative assessment). The experimental pipeline has passed its feasibility checks (dataset verification, model export and equivalence tests, quantized engine builds, energy probes). Baseline experiments are under way. <strong>No results are reported yet.</strong>
            </p>
          </div>
        </div>
      </motion.article>

      {/* DERMAMNIST */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="completed">Completed · Team research project</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">DermaMNIST: Trustworthy Computer Vision</h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Medical image classification · Model evaluation · OTH Regensburg Summer School 2026
            </p>
          </header>

          <p className="text-lg leading-relaxed max-w-4xl">
            A four-person project classifying dermatoscopic images into seven skin-lesion categories using the DermaMNIST dataset (MedMNIST). The focus was on how such a model should be evaluated when one class makes up about two thirds of the data, so that accuracy alone is misleading.
          </p>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                How reliably does a deep-learning classifier perform on imbalanced medical images, and on data that differs from the distribution it was trained on?
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Block title="Method">
              <ul className="list-disc pl-5 space-y-1">
                <li>CNN classifier for 7 lesion classes (28 × 28 images).</li>
                <li>Controlled experiments on learning rate, training duration, network depth and data augmentation.</li>
                <li>Mean ± standard deviation over three random seeds.</li>
                <li>Balanced accuracy, macro-F1, macro precision, one-vs-rest AUC, ROC/PR curves and confusion matrices.</li>
              </ul>
            </Block>
            <Block title="My contribution">
              <p>
                With the team, I contributed to model training, evaluation and experimentation. I personally built and deployed the web application: a FastAPI + PyTorch inference service and a Next.js frontend, containerised with Docker.
              </p>
            </Block>
          </div>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Key finding">
              <p>
                Validation <strong>balanced accuracy improved from 0.255 to 0.309</strong> (+5.4 percentage points) after error analysis showed the model was undertrained and training duration was increased.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Balanced accuracy is the mean of per-class recall. Unlike plain accuracy, it is not inflated by predicting the majority class, which is why both values are modest despite the much higher plain accuracy such models usually report.
              </p>
            </Block>
          </div>

          <Block title="Limitations">
            <ul className="list-disc pl-5 space-y-1">
              <li>Low image resolution (28 × 28) limits the lesion features the model can learn.</li>
              <li>Error analysis showed persistent majority-class bias.</li>
              <li>Single public benchmark dataset; results are not evidence of real-world diagnostic performance.</li>
              <li>The deployed app is an educational demonstration. <strong>It is not clinically validated and must not be used for diagnosis.</strong></li>
            </ul>
          </Block>

          <Tags items={['Medical image classification', 'Class imbalance', 'Model evaluation', 'Out-of-distribution behaviour', 'Trustworthy AI', 'Deployment']} />

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Team: Sean Chye, Tan Xian Guang, Paul Yao Kudaya and Tan Zheng Liang, supervised by Tobias Rueckert (OTH Regensburg).
          </p>

          <div className="flex flex-wrap gap-4">
            <ExtLink href="https://dermafrontend-nine.vercel.app/" primary>Live demo &rarr;</ExtLink>
            <ExtLink href="https://github.com/0xNunana/DermaMNIST">GitHub repository &rarr;</ExtLink>
          </div>
        </div>
      </motion.article>

      {/* VLM ANOMALY DETECTION */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="completed">Independent research · Released Dec 2026</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">
              Quantisation Changes Verdicts and Locations Differently
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              Mask-verified explanations of small vision-language models for industrial anomaly detection · Nov to Dec 2026
            </p>
          </header>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                A vision-language model can say that a product image shows a defect and where it is. When the model is quantised to fit a 4 GB GPU, does it keep detecting defects but lose the ability to say where they are?
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Block title="Approach">
              <ul className="list-disc pl-5 space-y-1">
                <li>Three small VLMs (Qwen2.5-VL-3B, InternVL3.5-1B, Qwen3-VL-2B), zero-shot on MVTec AD and VisA, at 16-bit, bitsandbytes INT8 and NF4.</li>
                <li>Every claimed location checked against pixel-level defect masks and chance baselines, with PatchCore and WinCLIP as reference detectors.</li>
                <li>Fixed splits, analysis plans committed before the runs they govern, and paired per-image statistics.</li>
              </ul>
            </Block>
            <Block title="What I found">
              <ul className="list-disc pl-5 space-y-1">
                <li>The main hypothesis, that quantisation changes locations more than verdicts, was not supported on MVTec AD.</li>
                <li>The two formats fail differently. INT8 mainly shifts verdicts towards &quot;normal&quot;. NF4 lowers Qwen3-VL-2B&apos;s pointing accuracy from 0.653 to 0.453.</li>
                <li>On this GPU, quantisation saves memory but does not make inference faster.</li>
              </ul>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                All three main models use Qwen-family language models, so the results may not hold for other families. The paper has not yet been peer reviewed.
              </p>
            </Block>
          </div>

          <div className="flex flex-wrap gap-4">
            <ExtLink href="https://github.com/0xNunana/quantised-vlm-grounding/blob/main/paper/quantised-vlm-grounding.pdf" primary>Read the paper &rarr;</ExtLink>
            <ExtLink href="https://github.com/0xNunana/quantised-vlm-grounding">Code and run outputs &rarr;</ExtLink>
            <ExtLink href="https://doi.org/10.5281/zenodo.25007593">Zenodo archive (DOI) &rarr;</ExtLink>
          </div>

          <Tags items={['Industrial anomaly detection', 'Vision-language models', 'Quantization', 'Explanation faithfulness', 'Reproducible research']} />
        </div>
      </motion.article>

      {/* SUMMER SCHOOL */}
      <motion.div
        className="mb-16 bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700"
        {...reveal}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4">
          <div>
            <h3 className="text-2xl font-bold font-montserrat mb-1">International Summer School: Trustworthy AI</h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">OTH Regensburg, Germany · 10–21 August 2026 · Completed</p>
          </div>
          <span className="font-bold text-coral-red bg-coral-red/10 px-3 py-1 rounded-lg whitespace-nowrap">6 ECTS</span>
        </div>

        <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-3">Machine Learning Meets Blockchain</h4>
        <p className="text-gray-700 dark:text-gray-300 max-w-3xl">
          A two-week international programme on trustworthy AI, machine learning and blockchain. It shaped how I evaluate models: reporting metrics that hold up under class imbalance and distribution shift, and being explicit about what a model can and cannot support. The DermaMNIST project above was carried out there.
        </p>
      </motion.div>

      {/* PUBLICATIONS */}
      <motion.div id="publications" className="scroll-mt-28" {...reveal}>
        <h3 className="text-2xl font-bold font-montserrat mb-2 text-center">Publications & Academic Outputs</h3>
        <p className="text-center mb-6">
          <a
            href={siteConfig.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            All publications on Google Scholar &rarr;
          </a>
        </p>
        <ul className="space-y-6">
          {publicationsData.map((pub) => (
            <li key={pub.doi} className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {pub.authors.map((a, i) => (
                  <React.Fragment key={a}>
                    {a === pub.self ? <strong className="text-gray-900 dark:text-white">{a}</strong> : a}
                    {i < pub.authors.length - 1 ? ', ' : ''}
                  </React.Fragment>
                ))}
              </p>
              <p className="text-lg font-semibold leading-snug mb-2">{pub.title}.</p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                <em>{pub.venue}</em>, {pub.details} · {pub.date}
              </p>
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline break-all"
              >
                doi.org/{pub.doi}
              </a>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">
                Based on my undergraduate research project in Agricultural Biotechnology (KNUST). It is outside computer science, but it is where I learned to design experiments, compare groups under controlled conditions and take work through peer review. I apply the same habits to machine learning research.
              </p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

export default Research
