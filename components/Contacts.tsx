'use client'

import React, { useState } from 'react'
import SectionTitle from './SectionTitle'
import { NavViewer } from '@/lib/navView'
import {motion} from 'framer-motion'
import { sendEmail } from '@/lib/actions'
import SubmitBtn from './Submit'
import toast from 'react-hot-toast'
import { BsGithub, BsLinkedin } from 'react-icons/bs'
import { SiGooglescholar } from 'react-icons/si'
import { siteConfig } from '@/lib/data'
import { profile } from '@/lib/content'

const Contacts = () => {
    const {ref}=NavViewer('Contact')
    // A form action resets its fields, so a failed message is kept here and put back.
    const [draft,setDraft]=useState({email:'',message:''})

  return (
  <motion.section id='contact' 
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{
        duration:1,
        delay:0.1
    }}
    viewport={{
        once:true
    }}
    className='mb-20 sm:mb-40 scroll-mt-28 w-full max-w-[42rem] mx-auto text-center' ref={ref}>
      <SectionTitle>Contact</SectionTitle>
      
      <div className='text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed space-y-4'>
        <p>{profile.availability}</p>
        <p>{profile.timing}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-10">
        <a href={`mailto:${siteConfig.email}`} className="text-gray-600 hover:text-coral-red dark:text-gray-400 dark:hover:text-coral-red transition underline font-medium">
          {siteConfig.email}
        </a>
        <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition flex items-center gap-2">
          <BsGithub /> GitHub
        </a>
        <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition flex items-center gap-2">
          <BsLinkedin /> LinkedIn
        </a>
        <a href={siteConfig.scholar} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition flex items-center gap-2">
          <SiGooglescholar title="" aria-hidden="true" role="presentation" /> Google Scholar
        </a>
      </div>

      <form className='flex flex-col text-left' 
        action={async (formData) => {
          const {error}=await sendEmail(formData).catch(() => ({ error: 'Your message could not be sent. Please email me instead.' }));
          if (error) {
            setDraft({ email: String(formData.get('senderEmail') ?? ''), message: String(formData.get('senderMessage') ?? '') })
            toast.error(error)
            return;
          }
          setDraft({ email: '', message: '' })
          toast.success('Email Sent Successfully')
        }}>
          {/* Hidden from people; automated senders tend to fill it in. */}
          <div className='hidden' aria-hidden='true'><input type='text' name='website' tabIndex={-1} autoComplete='off' /></div>
          <label htmlFor='senderEmail' className='sr-only'>Your email</label>
          <input type='email' required maxLength={500} id='senderEmail' 
            name='senderEmail'
            defaultValue={draft.email}
            autoComplete='email'
            className='h-14 border border-black/10 rounded-xl px-4 focus-visible:outline-2 focus-visible:outline-blue-600 focus:border-coral-red dark:focus:border-coral-red dark:bg-gray-800/50 dark:border-gray-700 dark:text-white transition' 
            placeholder='Your Email'
          />
          <label htmlFor='senderMessage' className='sr-only'>Your message</label>
          <textarea required id='senderMessage' maxLength={5000} 
            name='senderMessage'
            defaultValue={draft.message}
            className='h-52 my-3 border border-black/10 rounded-xl px-4 py-4 focus-visible:outline-2 focus-visible:outline-blue-600 focus:border-coral-red dark:focus:border-coral-red dark:bg-gray-800/50 dark:border-gray-700 dark:text-white transition' 
            placeholder='Your Message'
          />
        <div className="self-end mt-2">
          <SubmitBtn/>
        </div>
      </form>
  </motion.section>
  )
}

export default Contacts;
