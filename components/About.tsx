'use client'

import React from 'react'
import SectionTitle from './SectionTitle'
import { motion } from 'framer-motion'
import { NavViewer } from '@/lib/navView'
import { aboutParagraphs, researchInterests } from '@/lib/content'
import { inline } from '@/lib/inline'

const About = () => {
  const {ref} = NavViewer('About',0.55)
 
  return (
    <motion.section className='mb-28 max-w-[52rem] text-center leading-8 scroll-mt-28'
      initial={{opacity:0, y:100}}
      whileInView={{opacity:1, y:0}}
      transition={{ delay:0.2 }}
      viewport={{once: true}}
      id='about'
      ref={ref}
    >
      <SectionTitle>About me</SectionTitle>
      
      <div className='text-gray-700 dark:text-gray-300 space-y-4 mb-10 text-left font-palanquin'>
        {aboutParagraphs.map((text) => <p key={text}>{inline(text)}</p>)}
        <p className='pt-4 font-bold'>
          Research interests: <span className='font-normal text-gray-500 dark:text-gray-400'>{researchInterests.join(' · ')}</span>
        </p>
      </div>

      <div className='mt-16'>
        <h3 className='text-2xl font-bold font-montserrat mb-8'>Path so far</h3>

        <ol className='flex flex-col items-center space-y-4 text-sm font-medium'>
          {[
            ['2014–18', 'BSc Agricultural Biotechnology, KNUST'],
            ['2018', 'Quality Assurance, Blue Skies'],
            ['2019', 'Frontend Engineering'],
            ['2024', 'AI & Energy Software, BoxPower'],
          ].map(([year, label]) => (
            <li key={label} className='flex flex-col items-center space-y-4'>
              <div className='bg-gray-100 dark:bg-gray-800 px-6 py-2 rounded-full border border-gray-200 dark:border-gray-700'>
                <span className='font-bold mr-2'>{year}</span> {label}
              </div>
              <div className='h-6 border-l-2 border-gray-300 dark:border-gray-700' aria-hidden='true'></div>
            </li>
          ))}
          {[
            ['Aug 2026', 'Trustworthy AI, OTH Regensburg'],
            ['Now', 'MSc Computer Science, UEL (exp. 2027)'],
          ].map(([year, label]) => (
            <li key={label} className='flex flex-col items-center space-y-4'>
              <div className='bg-blue-50 text-blue-900 dark:bg-blue-900/30 dark:text-blue-100 px-6 py-2 rounded-full border border-blue-200 dark:border-blue-800'>
                <span className='font-bold mr-2'>{year}</span> {label}
              </div>
              <div className='h-6 border-l-2 border-blue-300 dark:border-blue-700' aria-hidden='true'></div>
            </li>
          ))}
          <li className='bg-coral-red text-white px-8 py-3 rounded-full shadow-md font-bold'>
            Next: PhD research in efficient & trustworthy computer vision
          </li>
        </ol>
      </div>

    </motion.section>
  )
}

export default About