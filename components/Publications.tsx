import React from 'react'
import { publicationsData, siteConfig } from '@/lib/data'
import SectionTitle from './SectionTitle'

const Publications = () => (
  <section id="publications" className="mb-28 max-w-[68rem] w-full scroll-mt-28">
    <SectionTitle>Publications &amp; Releases</SectionTitle>
    <ul className="space-y-6 text-left">
      {publicationsData.map((pub) => (
        <li key={pub.doi} className="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{pub.status}</p>
          <p className="text-lg font-semibold leading-snug mb-2">{pub.title}.</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {pub.authors.map((a, i) => (
              <React.Fragment key={a}>
                {a === pub.self ? <strong className="text-gray-900 dark:text-white">{a}</strong> : a}
                {i < pub.authors.length - 1 ? ', ' : ''}
              </React.Fragment>
            ))}
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-3"><em>{pub.venue}</em>, {pub.details} · {pub.date}</p>
          <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 hover:underline break-all">
            doi.org/{pub.doi}
          </a>
          {pub.note && (
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">{pub.note}</p>
          )}
        </li>
      ))}
    </ul>
    <p className="text-center mt-6">
      <a href={siteConfig.scholar} target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 hover:underline">
        Google Scholar profile &rarr;
      </a>
    </p>
  </section>
)

export default Publications
