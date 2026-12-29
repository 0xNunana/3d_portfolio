"use client";
import React from "react";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { experiencesData } from "@/lib/data";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent, { timelineOppositeContentClasses } from "@mui/lab/TimelineOppositeContent";
import { timelineItemClasses } from "@mui/lab/TimelineItem";
import { NavViewer } from "@/lib/navView";

const Experience = () => {
  const { ref } = NavViewer("Experience", 0.3);
  return (
    <section id="experience" className="scroll-mt-28 mb-28 sm:mb-40 max-w-[64rem] w-full" ref={ref}>
      <SectionTitle>Experience</SectionTitle>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-10">Six-plus years of professional software engineering, after a year in quality assurance.</p>

      {/* One-sided timeline: narrow date column on the left (sm+), cards take the remaining width. */}
      <Timeline
        position="right"
        sx={{
          p: 0,
          m: 0,
          [`& .${timelineOppositeContentClasses.root}`]: {
            flex: { xs: 0, sm: 0.22 },
            display: { xs: "none", sm: "block" },
            pl: 0,
          },
          [`& .${timelineItemClasses.root}:before`]: {
            flex: { xs: 0, sm: "unset" },
            p: { xs: 0, sm: "unset" },
          },
        }}
      >
        {experiencesData.map((exp, index) => (
          <TimelineItem key={index} className='animate-fade-in delay-1000'>
            <TimelineOppositeContent
              sx={{ mt: 3.5 }}
              variant="body2"
              color="text.secondary"
              className='dark:text-white/70 font-medium'
            >
              {exp.date}
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineConnector className="bg-gray-200 dark:bg-gray-700" sx={{ flexGrow: 0, height: 24 }} />
              <div className='rounded-full border-2 border-coral-red bg-white text-coral-ink dark:text-coral-red text-xl h-10 w-10 flex justify-center items-center dark:bg-gray-900 z-10'>
                {exp.icon}
              </div>
              <TimelineConnector className="bg-gray-200 dark:bg-gray-700" />
            </TimelineSeparator>
            <TimelineContent sx={{ pr: 0, py: 1.5 }}>
              <div className="bg-gray-50 border border-gray-200 p-5 sm:p-6 rounded-xl text-left shadow-sm dark:bg-gray-800/50 dark:border-gray-700">
                <p className="sm:hidden text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{exp.date}</p>
                <h3 className='text-xl font-montserrat font-bold dark:text-white'>
                  {exp.title}
                </h3>
                <h4 className='font-semibold text-coral-ink dark:text-coral-red mb-3'>{exp.location}</h4>
                <p className='text-gray-600 dark:text-gray-300 text-sm leading-relaxed'>
                  {exp.description}
                </p>
                {exp.highlights.length > 0 && (
                  <ul className='mt-3 space-y-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300 list-disc pl-4 marker:text-coral-red'>
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {exp.caseStudy && (
                  <Link href={exp.caseStudy} className='mt-4 inline-block text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline'>
                    Read the case study &rarr;
                  </Link>
                )}
              </div>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </section>
  );
};

export default Experience;
