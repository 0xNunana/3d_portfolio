'use client'

import React from 'react'
import SectionTitle from './SectionTitle'
import { motion } from 'framer-motion'
import { NavViewer } from '@/lib/navView'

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
        <p>
          I&apos;m a software engineer with more than six years of experience, and my path into the field was not a straight line.
        </p>
        <p>
          I studied Agricultural Biotechnology at KNUST (2014–2018). My undergraduate research project, a controlled comparison of hatchery practices and chick development, was published in <em>Veterinary World</em> in 2019. That was my first experience of designing experiments and taking work through peer review.
        </p>
        <p>
          I moved into software through quality assurance, then spent several years as a frontend engineer building logistics, booking and mobile applications. Since 2024 I have worked at BoxPower, building AI-assisted document tools with multimodal LLMs alongside energy and microgrid software.
        </p>
        <p>
          I&apos;m now completing an MSc in Computer Science at the University of East London (expected 2027, funded by UNICAF). My research is on efficient and trustworthy computer vision: what compressing models for edge hardware actually costs, and whether a model&apos;s outputs and explanations can be trusted. I want to continue this work at doctoral level.
        </p>
        <p className='pt-4 font-bold'>
          Research interests: <span className='font-normal text-gray-500 dark:text-gray-400'>Medical computer vision · Efficient and hardware-aware deep learning · Model compression and quantization · Trustworthy and explainable AI · Robust evaluation</span>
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