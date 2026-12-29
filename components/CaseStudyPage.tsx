import Link from 'next/link'
import { caseStudies, type CaseStudy } from '@/lib/caseStudies'
import { inline } from '@/lib/inline'
import { siteConfig } from '@/lib/data'
import { personId, publicationNodes, websiteId } from '@/lib/jsonLd'
import FourStateChart from './FourStateChart'
import PipelineDiagram from './PipelineDiagram'
import StatusBadge from './StatusBadge'

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-bold font-montserrat mb-4">{title}</h2>
    <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
  </section>
)

const List = ({ items }: { items: readonly string[] }) => (
  <ul className="list-disc pl-5 space-y-2 marker:text-gray-400">
    {items.map((i) => <li key={i}>{inline(i)}</li>)}
  </ul>
)

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const isResearch = study.path.startsWith('/research/')
  const parent = isResearch ? { name: 'Research', href: '/research' } : { name: 'Engineering', href: '/#engineering' }
  const i = caseStudies.indexOf(study)
  const next = caseStudies[(i + 1) % caseStudies.length]
  const url = siteConfig.url + study.path
  const release = study.statusKind === 'released' ? publicationNodes.find((n) => n['@type'] === 'SoftwareSourceCode') : undefined
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url, url, name: study.title, description: study.metaDescription, inLanguage: 'en',
        isPartOf: { '@id': websiteId }, author: { '@type': 'Person', '@id': personId, name: siteConfig.name, url: siteConfig.url },
        keywords: study.tags.join(', '),
        ...(release ? { mainEntity: { '@id': release['@id'] } } : {}),
      },
      // The archived release and the paper inside it, on the page that describes them.
      ...(release ? publicationNodes.filter((n) => n === release || (n.isPartOf as { '@id'?: string })?.['@id'] === release['@id']) : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: parent.name, item: siteConfig.url + parent.href },
          { '@type': 'ListItem', position: 3, name: study.title, item: url },
        ],
      },
    ],
  }

  const contributions = (
    <Section title={study.contributionsHeading ?? 'What I did'}><List items={study.contributions} /></Section>
  )

  return (
    <main className="mx-auto max-w-[48rem] px-4 pt-4 sm:pt-0 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-600 dark:text-gray-400 mb-8">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/" className="underline underline-offset-4">Home</Link> <span aria-hidden="true">/</span></li>
          <li><Link href={parent.href} className="underline underline-offset-4">{parent.name}</Link> <span aria-hidden="true">/</span></li>
          <li aria-current="page">{study.cardTitle}</li>
        </ol>
      </nav>

      <header>
        <StatusBadge kind={study.statusKind}>{study.status}</StatusBadge>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold font-montserrat leading-tight break-words">{study.title}</h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{study.subtitle}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3 text-sm border-y border-gray-200 dark:border-gray-800 py-4">
          {[['Role', study.role], ['Dates', study.dates], ['Setting', study.collaboration]].map(([k, v]) => (
            <div key={k}><dt className="text-gray-600 dark:text-gray-400">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
        {study.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {study.links.map((l, n) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
                className={`px-5 py-2 font-medium rounded-full transition ${n === 0
                  ? 'bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200'
                  : 'border border-gray-300 hover:border-gray-500 dark:border-gray-700 dark:hover:border-gray-500'}`}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <Section title="Summary">
        <p className="font-medium text-gray-900 dark:text-gray-100">{study.question}</p>
        {study.summary.map((t) => <p key={t}>{inline(t)}</p>)}
      </Section>
      {study.results && (
        <Section title={study.results.heading}>
          <List items={study.results.items} />
          {study.results.note && <p>{study.results.note}</p>}
          {study.results.table && (
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={study.results.table.caption}>
              <table className="w-full min-w-[34rem] text-left text-sm tabular-nums">
                <caption className="text-left font-bold text-gray-900 dark:text-white mb-2">{study.results.table.caption}<span className="block font-normal sm:hidden">Scroll sideways to see every column.</span></caption>
                <thead>
                  <tr className="border-b border-gray-300 dark:border-gray-700">
                    {study.results.table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {study.results.table.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-gray-200 dark:border-gray-800 align-top">
                      <th scope="row" className="py-2 pr-4 font-medium">{row[0]}</th>
                      {row.slice(1).map((v, n) => <td key={n} className={`py-2 pr-4 ${n > 0 ? 'whitespace-nowrap' : ''}`}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{study.results.table.note}</p>
            </div>
          )}
          {study.figure === 'four-state' && <FourStateChart />}
        </Section>
      )}
      {/* Work that does not exist yet leads with the design; everything else leads with what was done. */}
      {study.statusKind !== 'planned' && contributions}
      <Section title={study.methodHeading}>
        <List items={study.method} />
        {study.figure === 'proposed-pipeline' && <PipelineDiagram />}
      </Section>
      {study.statusKind === 'planned' && contributions}
      <Section title="Why it matters"><p>{study.relevance}</p></Section>
      <Section title="Limitations"><List items={study.limitations} /></Section>
      {study.next && <Section title={study.next.heading}><List items={study.next.items} /></Section>}
      {study.reproducibility.length > 0 && (
        <Section title={study.statusKind === 'released' ? 'Reproducibility' : 'Credits'}><List items={study.reproducibility} /></Section>
      )}

      <nav aria-label="More work" className="mt-16 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap justify-between gap-4">
        <Link href="/#research" className="text-blue-700 dark:text-blue-400 hover:underline">All featured work</Link>
        <Link href={next.path} className="text-blue-700 dark:text-blue-400 hover:underline">Next: {next.cardTitle} &rarr;</Link>
      </nav>
    </main>
  )
}
