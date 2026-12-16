'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { NavViewer } from '@/lib/navView'
import { publicationsData, siteConfig } from '@/lib/data'
import { researchIntro, dissertation, dermamnist, vlmResearch, summerSchool } from '@/lib/content'
import { inline } from '@/lib/inline'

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
          {researchIntro}
        </p>
      </div>

      {/* MSc DISSERTATION */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="in-progress">{dissertation.status}</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">
              {dissertation.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              {dissertation.subtitle}
            </p>
          </header>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                {dissertation.question}
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dissertation.measures.map(([title, text]) => (
              <div key={title} className="bg-white dark:bg-gray-800/80 p-5 rounded-xl border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">{title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{text}</p>
              </div>
            ))}
          </div>

          <Block title={dissertation.designHeading}>
            <ul className="list-disc pl-5 space-y-1">
              {dissertation.design.map((item) => <li key={item}>{inline(item)}</li>)}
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
   Export ──► ONNX Runtime / TensorRT ──► Laptop GPU · Raspberry Pi 5 (planned)
                         ▼
     Accuracy · Latency · Throughput · Memory · Size · Energy
                         ▼
                 Pareto trade-off analysis`}
            </pre>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 dark:bg-purple-900/20 dark:border-purple-700 rounded-r-lg">
            <p className="text-purple-900 dark:text-purple-200 text-sm">
              {inline(dissertation.statusNote)}
            </p>
          </div>
        </div>
      </motion.article>

      {/* DERMAMNIST */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="completed">{dermamnist.status}</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">{dermamnist.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              {dermamnist.subtitle}
            </p>
          </header>

          <p className="text-lg leading-relaxed max-w-4xl">
            {dermamnist.summary}
          </p>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                {dermamnist.question}
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Block title="Method">
              <ul className="list-disc pl-5 space-y-1">
                {dermamnist.method.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Block>
            <Block title="My contribution">
              <p>
                {dermamnist.contribution}
              </p>
            </Block>
          </div>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Key finding">
              <p>
                {inline(dermamnist.keyFinding)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {dermamnist.keyFindingNote}
              </p>
            </Block>
          </div>

          <Block title="Limitations">
            <ul className="list-disc pl-5 space-y-1">
              {dermamnist.limitations.map((item) => <li key={item}>{inline(item)}</li>)}
            </ul>
          </Block>

          <Tags items={[...dermamnist.tags]} />

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {dermamnist.team}
          </p>

          <div className="flex flex-wrap gap-4">
            <ExtLink href={dermamnist.demoUrl} primary>Live demo &rarr;</ExtLink>
            <ExtLink href={dermamnist.repoUrl}>GitHub repository &rarr;</ExtLink>
          </div>
        </div>
      </motion.article>

      {/* VLM ANOMALY DETECTION */}
      <motion.article className={cardClass} {...reveal}>
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <header>
            <StatusBadge status="completed">{vlmResearch.status}</StatusBadge>
            <h3 className="text-2xl sm:text-3xl font-bold font-montserrat mb-2">
              {vlmResearch.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              {vlmResearch.subtitle}
            </p>
          </header>

          <div className="bg-white dark:bg-gray-800/80 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
            <Block title="Research question">
              <p className="italic">
                {vlmResearch.question}
              </p>
            </Block>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Block title="Approach">
              <ul className="list-disc pl-5 space-y-1">
                {vlmResearch.approach.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Block>
            <Block title="What I found">
              <ul className="list-disc pl-5 space-y-1">
                {vlmResearch.findings.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {vlmResearch.caveat}
              </p>
            </Block>
          </div>

          <div className="flex flex-wrap gap-4">
            <ExtLink href={vlmResearch.paperUrl} primary>Read the paper &rarr;</ExtLink>
            <ExtLink href={vlmResearch.repoUrl}>Code and run outputs &rarr;</ExtLink>
            <ExtLink href={`https://doi.org/${vlmResearch.doi}`}>Zenodo archive (DOI) &rarr;</ExtLink>
          </div>

          <Tags items={[...vlmResearch.tags]} />
        </div>
      </motion.article>

      {/* SUMMER SCHOOL */}
      <motion.div
        className="mb-16 bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700"
        {...reveal}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4">
          <div>
            <h3 className="text-2xl font-bold font-montserrat mb-1">{summerSchool.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">{summerSchool.meta}</p>
          </div>
          <span className="font-bold text-coral-red bg-coral-red/10 px-3 py-1 rounded-lg whitespace-nowrap">{summerSchool.credits}</span>
        </div>

        <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-3">{summerSchool.theme}</h4>
        <p className="text-gray-700 dark:text-gray-300 max-w-3xl">
          {summerSchool.text}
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
              {pub.note && (
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">
                  {pub.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

export default Research
