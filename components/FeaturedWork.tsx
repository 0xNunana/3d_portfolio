'use client'

import { NavViewer } from '@/lib/navView'
import { builtStudies, plannedStudies } from '@/lib/caseStudies'
import { researchIntro } from '@/lib/content'
import CaseStudyCard from './CaseStudyCard'
import SectionTitle from './SectionTitle'

const FeaturedWork = () => {
  const { ref } = NavViewer('Research', 0.2)
  return (
    <section id="research" ref={ref} className="mb-28 max-w-[68rem] w-full scroll-mt-28">
      {/* Old anchor, kept so existing links still land here. */}
      <span id="currently" className="block scroll-mt-28" />
      <SectionTitle>Featured Work</SectionTitle>
      <p className="text-center text-gray-600 dark:text-white/80 text-lg max-w-3xl mx-auto mb-10">{researchIntro}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {builtStudies.map((s, i) => <CaseStudyCard key={s.path} study={s} lead={i === 0} wide={i === 0 || (i % 2 === 1 && i === builtStudies.length - 1)} />)}
      </div>
      <h3 className="mt-12 mb-5 text-xl font-bold font-montserrat">In development, not yet built</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plannedStudies.map((s) => <CaseStudyCard key={s.path} study={s} wide />)}
      </div>
    </section>
  )
}

export default FeaturedWork
