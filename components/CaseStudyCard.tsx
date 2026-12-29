import Link from 'next/link'
import type { CaseStudy } from '@/lib/caseStudies'
import StatusBadge from './StatusBadge'

const CaseStudyCard = ({ study, lead = false, wide = lead }: { study: CaseStudy; lead?: boolean; wide?: boolean }) => (
  <article
    className={`relative flex flex-col text-left bg-gray-50 border border-gray-200 dark:bg-gray-900/50 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm hover:border-gray-400 dark:hover:border-gray-600 transition ${wide ? 'md:col-span-2' : ''}`}
  >
    <div className="mb-3"><StatusBadge kind={study.statusKind}>{study.status}</StatusBadge></div>
    <h3 className={`font-bold font-montserrat mb-3 ${lead ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
      {/* The whole card is the hit target; the accessible name stays the title. */}
      <Link href={study.path} className="after:absolute after:inset-0 after:rounded-2xl outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-coral-red">{study.cardTitle}</Link>
    </h3>
    <p className="font-medium text-gray-900 dark:text-gray-100 mb-3 max-w-3xl">{study.cardQuestion}</p>
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5 flex-grow max-w-3xl">{study.cardFinding}</p>
    <p className="text-sm text-gray-600 dark:text-gray-400">{study.role} · {study.collaboration}</p>
    <span aria-hidden="true" className="mt-4 font-medium text-blue-700 dark:text-blue-400">Read the case study &rarr;</span>
  </article>
)

export default CaseStudyCard
