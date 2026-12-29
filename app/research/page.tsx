import CaseStudyCard from '@/components/CaseStudyCard'
import Publications from '@/components/Publications'
import { pageMetadata } from '@/lib/caseStudyRoute'
import { researchGroups } from '@/lib/caseStudies'
import { researchIntro } from '@/lib/content'
import { researchJsonLd } from '@/lib/jsonLd'

const description =
  'Computer vision, efficient deep learning and model evaluation research by Paul Yao Kudaya: released, completed and in-progress projects.'

export const metadata = pageMetadata('/research', 'Computer Vision & Trustworthy AI Research', description)

export default function ResearchIndex() {
  return (
    <main className="flex flex-col items-center px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd(description)) }} />
      <header className="text-center mb-12 max-w-3xl">
        <h1 className="text-4xl font-bold font-montserrat mb-4">Research</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">{researchIntro}</p>
      </header>
      <div className="mb-28 max-w-[68rem] w-full">
        {researchGroups.map((group, n) => (
          <section key={group.heading} className={n > 0 ? 'mt-12' : ''}>
            <h2 className="mb-5 text-2xl font-bold font-montserrat">{group.heading}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {group.studies.map((s) => <CaseStudyCard key={s.path} study={s} lead={s.statusKind === 'released'} wide={group.studies.length === 1} />)}
            </div>
          </section>
        ))}
      </div>
      <Publications />
    </main>
  )
}
