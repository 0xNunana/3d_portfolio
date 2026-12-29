'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { BsArrowRight } from 'react-icons/bs'
import { HiDownload } from 'react-icons/hi'

import { NavViewer } from '@/lib/navView'
import { CV_PATH, CV_UPDATED, RESEARCH_CV_PATH, RESEARCH_CV_UPDATED, SOFTWARE_CV_PATH, SOFTWARE_CV_UPDATED, siteConfig } from '@/lib/data'
import { profile } from '@/lib/content'

const textLink = 'py-2 underline underline-offset-4 decoration-gray-300 hover:decoration-coral-red dark:decoration-gray-600'
const monthOf = (date: string) => new Date(date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })

const Intro = () => {
  const { ref } = NavViewer('Home')
  return (
    <section className='mb-20 max-w-[50rem] sm:mb-14 text-center scroll-mt-40' id='home' ref={ref}>
      <div className='flex items-center justify-center'>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.2,
            type: 'spring',
          }}
        >
          <Image src='/me.jpg' alt='Portrait of Paul Yao Kudaya' width={300} height={300} quality='95' priority={true} className='h-32 w-32 sm:h-36 sm:w-36 rounded-full
          object-cover border-[0.35rem] border-white shadow-xl dark:border-gray-800'/>
        </motion.div>
      </div>

      {/* The name lives inside the h1 so searches for "Paul Yao Kudaya" match the page's main heading. */}
      <motion.h1 className='mb-3 mt-6 px-4'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className='block text-sm font-semibold uppercase tracking-[0.15em] text-coral-ink dark:text-coral-red'>
          Paul Yao Kudaya
        </span>
        <span className='mt-2 block font-bold font-palanquin text-3xl !leading-[1.25] sm:text-5xl'>
          {profile.headline}
        </span>
      </motion.h1>

      <motion.p className='mb-6 px-4 text-sm sm:text-base font-medium text-gray-600 dark:text-gray-400'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        {profile.tagline}
      </motion.p>

      <motion.p className='mb-4 px-4 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {profile.pitch}
      </motion.p>

      <motion.p className='mb-10 px-4 text-sm text-gray-600 dark:text-gray-400 max-w-3xl mx-auto'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        {profile.academicContext}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className='flex flex-col sm:flex-row items-center justify-center gap-3 text-lg font-medium mb-4'>
        <a href='#research' className='group hover:scale-105 active:scale-100 transition bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-7 py-3 flex items-center gap-2 rounded-full'>
          Explore research <BsArrowRight className='group-hover:translate-x-2 transition' />
        </a>
        <a
          href={RESEARCH_CV_PATH}
          title={`Research engineering CV (PDF), updated ${monthOf(RESEARCH_CV_UPDATED)}`}
          className='group hover:scale-105 active:scale-100 transition bg-white text-gray-900 dark:bg-gray-800 dark:text-white px-7 py-3 flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-700'
        >
          Research engineering CV <HiDownload className='group-hover:translate-y-1 transition' />
        </a>
      </motion.div>
      <motion.div
        className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-medium text-gray-700 dark:text-gray-300'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <a href='#publications' className={textLink}>Publications</a>
        <a href={CV_PATH} title={`Academic CV (PDF), updated ${monthOf(CV_UPDATED)}`} className={textLink}>Academic CV</a>
        <a href={SOFTWARE_CV_PATH} title={`Software engineering CV (PDF), updated ${monthOf(SOFTWARE_CV_UPDATED)}`} className={textLink}>Software engineering CV</a>
        <a href={siteConfig.github} target='_blank' rel='noopener noreferrer' className={textLink}>GitHub</a>
        <a href='#contact' className={textLink}>Contact</a>
      </motion.div>
    </section>
  )
}

export default Intro