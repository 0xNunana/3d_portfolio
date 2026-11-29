'use client'

import React from 'react'
import SectionTitle from './SectionTitle'
import { skillsData, type SkillLevel } from '@/lib/data'
import { NavViewer } from '@/lib/navView'
import { motion } from 'framer-motion'

const fadeInVariant ={
    initial:{
        opacity:0,
        y:50
    },
    animate:(index:number)=>({
        opacity:1,
        y:0,
        transition:{
          delay:0.1 * index
        }
    }),
}

const levelStyles: Record<SkillLevel, string> = {
  production: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700',
  research: 'bg-white text-gray-700 border-gray-300 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600',
  learning: 'bg-transparent text-gray-500 border-dashed border-gray-300 dark:text-gray-400 dark:border-gray-600',
}

const legend: { level: SkillLevel; label: string }[] = [
  { level: 'production', label: 'Used in production work' },
  { level: 'research', label: 'Used in research / MSc projects' },
  { level: 'learning', label: 'Currently developing' },
]

const Skills = () => {
    const {ref}=NavViewer('Skills',0.5)
    const categories = Object.keys(skillsData);

  return (
   <section ref={ref} id='skills' className='mb-28 max-w-[64rem] w-full scroll-mt-28 text-center sm:mb-40'>
    <SectionTitle>Technical Skills</SectionTitle>

    <ul className='flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 text-sm text-gray-600 dark:text-gray-400' aria-label='Skill legend'>
      {legend.map(({ level, label }) => (
        <li key={level} className='flex items-center gap-2'>
          <span className={`inline-block h-4 w-6 rounded border ${levelStyles[level]}`} aria-hidden='true' />
          {label}
        </li>
      ))}
    </ul>

    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 text-left'>
      {categories.map((category, index) => (
        <motion.div
          key={category}
          variants={fadeInVariant}
          initial='initial'
          whileInView='animate'
          viewport={{ once: true }}
          custom={index}
          className='bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm'
        >
          <h3 className='font-bold font-montserrat text-lg mb-4 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2'>
            {category}
          </h3>
          <ul className='flex flex-wrap gap-2'>
            {skillsData[category].map((skill) => (
              <li
                key={skill.name}
                title={legend.find((l) => l.level === skill.level)?.label}
                className={`px-3 py-1 text-sm rounded-lg border ${levelStyles[skill.level]}`}
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
   </section>
  )
}

export default Skills
