'use client'

import SectionTitle from './SectionTitle'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { currentWork } from '@/lib/content'

const Currently = () => {
  return (
    <section className='mb-28 max-w-[68rem] w-full text-center sm:mb-40 scroll-mt-28' id='currently'>
      <SectionTitle>What I&apos;m working on</SectionTitle>
      <p className='text-gray-600 dark:text-white/80 mb-10 text-lg'>
        {currentWork.intro}
      </p>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-left'>
        {currentWork.cards.map((card, i) => (
          <motion.div
            key={card.title}
            className='bg-gray-100 border border-black/5 dark:bg-white/10 dark:border-white/10 rounded-xl p-6 flex flex-col h-full hover:bg-gray-200 dark:hover:bg-white/20 transition group'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <span className='text-xs font-bold uppercase tracking-wider text-coral-red mb-2'>{card.kicker}</span>
            <h3 className='text-xl font-bold mb-4'>{card.title}</h3>
            <p className='text-gray-600 dark:text-white/70 text-sm mb-6 flex-grow leading-relaxed'>{card.text}</p>
            <ul className='flex flex-wrap gap-2 mb-6'>
              {card.tags.map((tag) => (
                <li key={tag} className='bg-black/[0.7] px-2 py-1 text-[0.6rem] uppercase tracking-wider text-white rounded-full dark:text-white/70'>
                  {tag}
                </li>
              ))}
            </ul>
            <Link href={card.href} className='font-medium text-blue-600 dark:text-blue-400 group-hover:underline mt-auto inline-flex items-center'>
              {card.cta} &rarr;
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Currently
