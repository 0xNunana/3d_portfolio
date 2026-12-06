'use client'

import { motion } from 'framer-motion'
import { links } from '@/lib/data'
import { useActiveContext } from './ActiveContextProvider'

const Header = () => {
  const { activeNav, setActiveNav } = useActiveContext()

  return (
    <header className='z-[999] relative '>
      {/* Entrance animations here are CSS, not framer-motion, so the menu shows on first paint
          even on slow or old Safari where JavaScript starts late or not at all. */}
      <div
        className="animate-drop-in pointer-events-none fixed -translate-x-1/2 border-coral-red top-0 left-1/2 h-[6.5rem] w-full rounded-none border border-opacity-20 bg-white bg-opacity-80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] sm:top-6 sm:h-[3.25rem] sm:w-[48rem] sm:rounded-full dark:bg-gray-950 dark:border-black/40 dark:bg-opacity-75"
      ></div>

      {/* Explicit z-index: Safari/WebKit can paint the blurred, transformed background above the nav and swallow taps. */}
      <nav className='z-10 flex fixed top-10 left-1/2 h-12 -translate-x-1/2 py-2 sm:top-[1.7rem] sm:h-[initial] sm:py-1 '>
        <ul className='flex w-[22rem] flex-wrap items-center justify-center gap-y-1 text-[0.9rem] font-medium text-gray-500 sm:w-[initial] sm:flex-nowrap sm:gap-5'>
          {links.map((link, index) => (
            <li key={index} className='animate-drop-in flex relative items-center justify-center h-3/4'>
              {/* Plain <a> for same-page anchors: native jump, no router involvement, works even before hydration. */}
              <a
                href={link.hash}
                className={`flex w-full px-3 py-2 justify-center items-center hover:text-gray-950 dark:hover:text-white transition ${activeNav === link.name ? 'text-gray-950 dark:text-white' : ''}`}
                onClick={() => setActiveNav(link.name)}
              >
                {link.name}
                {link.name === activeNav && (
                  <motion.span
                    layoutId='activeNav'
                    transition={{ type: 'spring' }}
                    className='bg-gray-200 dark:bg-gray-800 rounded-full absolute inset-0 -z-10'
                  ></motion.span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header