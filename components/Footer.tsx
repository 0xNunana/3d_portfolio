import React from 'react'
import { BsGithub, BsLinkedin } from 'react-icons/bs'
import { MdEmail } from 'react-icons/md'
import { SiGooglescholar } from 'react-icons/si'
import { siteConfig } from '@/lib/data'
import { profile } from '@/lib/content'

const Footer = () => {
  return (
    <footer className='mb-10 px-4 text-center text-gray-600 dark:text-gray-400'>
        <div className="flex justify-center gap-4 mb-4">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
            <BsGithub size={20} />
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-600 transition">
            <BsLinkedin size={20} />
          </a>
          <a href={siteConfig.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" className="text-gray-400 hover:text-blue-600 transition">
            <SiGooglescholar size={20} title="" aria-hidden="true" role="presentation" />
          </a>
          <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="text-gray-400 hover:text-coral-red transition">
            <MdEmail size={22} />
          </a>
        </div>
        <div className='mb-2 font-semibold text-gray-700 dark:text-gray-300 font-montserrat'>
          Paul Yao Kudaya &copy; {new Date().getFullYear()}
        </div>
        <p className='text-xs'>
          {profile.tagline}
        </p>
    </footer>
  )
}

export default Footer