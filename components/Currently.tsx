'use client'


import SectionTitle from './SectionTitle'
import { motion } from 'framer-motion'
import Link from 'next/link'

const cards = [
  {
    kicker: 'MSc Research',
    title: 'Hardware-Aware Edge Computer Vision',
    text: 'Measuring how quantization and pruning change accuracy, latency, memory and energy for compact vision models on a laptop GPU and a Raspberry Pi 5, including effects on minority classes that aggregate accuracy hides.',
    tags: ['PyTorch', 'ONNX Runtime', 'TensorRT', 'INT8', 'Edge AI'],
    href: '#research',
    cta: 'Dissertation details',
  },
  {
    kicker: 'Independent Research · Released',
    title: 'Quantised VLMs for Anomaly Detection',
    text: 'Paper and code released: INT8 and NF4 quantisation change what small vision-language models say about industrial defects in different ways, checked against pixel-level masks.',
    tags: ['Vision-Language Models', 'MVTec AD', 'VisA', 'Quantization'],
    href: '#research',
    cta: 'Findings and paper',
  },
  {
    kicker: 'Production Engineering',
    title: 'AI Document Tools at BoxPower',
    text: 'Building an AI-assisted platform that turns screenshots, dashboards and project data into client proposals and technical documents, alongside microgrid and energy-profile tooling.',
    tags: ['Next.js', 'Multimodal LLMs', 'Vercel AI SDK', 'Tool Calling'],
    href: '#experience',
    cta: 'View experience',
  },
]

const Currently = () => {
  return (
    <section className='mb-28 max-w-[68rem] w-full text-center sm:mb-40 scroll-mt-28' id='currently'>
      <SectionTitle>What I&apos;m working on</SectionTitle>
      <p className='text-gray-600 dark:text-white/80 mb-10 text-lg'>
        Two research projects on efficient, trustworthy vision models, one of them now released, and one production AI product.
      </p>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-left'>
        {cards.map((card, i) => (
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
