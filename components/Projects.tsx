"use client";

import Link from 'next/link'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import { projectsData } from '@/lib/data'
import { boxpower } from '@/lib/caseStudies'
import { NavViewer } from '@/lib/navView'

const Projects = () => {
  const { ref } = NavViewer('Engineering', 0.3)

  return (
    <section className='mb-28 sm:mb-40 scroll-mt-28 w-full max-w-[68rem]' id='engineering' ref={ref}>
      <SectionTitle>Selected Commercial Engineering</SectionTitle>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
        Websites and applications built for clients. My main production work is described in{' '}
        <Link href={boxpower.path} className="underline underline-offset-4 hover:text-coral-red">Production multimodal AI systems</Link>.
      </p>
      <div className='flex flex-col items-center'>
        {projectsData.map((pro) => (
          <a key={pro.title} href={pro.href} target='_blank' rel='noopener noreferrer' className='group w-full flex justify-center'>
            <ProjectCard {...pro} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
