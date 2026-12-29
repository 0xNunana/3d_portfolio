'use client'

import Link from 'next/link'
import { NavViewer } from '@/lib/navView'
import { directions, directionsIntro, doctoral, training, type ResearchDirection } from '@/lib/content'
import SectionTitle from './SectionTitle'

const card = 'rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-6 sm:p-8'
const label = 'text-sm font-semibold text-gray-900 dark:text-white mb-2'
const link = 'text-blue-700 dark:text-blue-400 underline underline-offset-4'

const Direction = ({ d, wide }: { d: ResearchDirection; wide: boolean }) => (
  <article className={`${card} ${wide ? 'md:col-span-2' : ''}`}>
    <h3 className="text-xl font-bold font-montserrat mb-2">{d.title}</h3>
    <p className="text-gray-600 dark:text-gray-400 mb-5 max-w-3xl">{d.summary}</p>
    <div className={wide ? 'grid md:grid-cols-2 gap-x-10 gap-y-5' : 'space-y-5'}>
      <div>
        <h4 className={label}>{d.workHeading ?? 'Work so far'}</h4>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          {d.work.map((w) => (
            <li key={w.text}>{w.text}. <Link href={w.path} className={`${link} whitespace-nowrap`}>{w.link}</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className={label}>{d.interestsHeading ?? 'Also exploring'}</h4>
        <p className="text-gray-700 dark:text-gray-300">{d.interests.join(' · ')}</p>
        {d.note && <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{d.note}</p>}
      </div>
    </div>
  </article>
)

const ResearchDirections = () => {
  const { ref } = NavViewer('Directions', 0.15)
  return (
    <section id="research-directions" ref={ref} className="mb-28 max-w-[68rem] w-full scroll-mt-28">
      {/* Old anchor, kept so existing links still land here. */}
      <span id="ai-safety" className="block scroll-mt-28" />
      <SectionTitle>Research Directions</SectionTitle>
      <p className="text-center text-gray-600 dark:text-white/80 text-lg max-w-3xl mx-auto mb-10">{directionsIntro}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {directions.map((d, i) => <Direction key={d.title} d={d} wide={i === directions.length - 1 && i % 2 === 0} />)}
      </div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-x-12 gap-y-10 text-left">
        <div id="doctoral-research" className="scroll-mt-28">
          <h3 className="text-2xl font-bold font-montserrat mb-4">{doctoral.title}</h3>
          <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            {doctoral.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p><span className="font-semibold text-gray-900 dark:text-white">Fields I am considering:</span> {doctoral.fields.join(' · ')}</p>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold font-montserrat mb-4">Related training</h3>
          <ul className="space-y-4">
            {training.map((e) => (
              <li key={e.name}>
                <span className="block font-medium text-gray-900 dark:text-white">{e.name}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-400">{e.detail}</span>
                {e.url && <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${e.name}`} className={`text-sm ${link}`}>View certificate</a>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ResearchDirections
