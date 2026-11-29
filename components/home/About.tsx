import Image from "next/image";
import { interests, path } from "@/lib/content";
import SectionHead from "@/components/SectionHead";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHead index="03" label="About" title={["From the lab bench", "to the *inference engine*."]} />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <div className="relative overflow-hidden border border-line">
            <Image
              src="/me.jpg"
              alt="Portrait of Paul Yao Kudaya"
              width={1024}
              height={1279}
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="aspect-[4/5] w-full object-cover grayscale"
            />
          </div>
          <p className="label mt-3">Paul Yao Kudaya · Accra, Ghana</p>
        </div>

        <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7 lg:col-start-6" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <p className="text-2xl leading-snug tracking-[-0.02em] text-paper">
            I&apos;m a Ghanaian software engineer with more than six years of experience, and my path into the field was not a
            straight line.
          </p>
          <p>
            I studied Agricultural Biotechnology at KNUST. My undergraduate research project, a controlled comparison of
            hatchery practices and chick development, was published in <em>Veterinary World</em> in 2019. It was my first
            experience of designing experiments and taking work through peer review.
          </p>
          <p>
            I moved into software through quality assurance, then spent several years as a frontend engineer on logistics,
            booking and mobile applications. Since 2024 I have built multimodal-LLM document tools and energy software at
            BoxPower, working remotely from Accra for a company in California.
          </p>
          <p>
            I&apos;m now completing an MSc in Computer Science at the University of East London. My research is on efficient
            and trustworthy computer vision: what compressing models for edge hardware actually costs, and whether a
            model&apos;s outputs and explanations can be trusted. I want to continue this work at doctoral level.
          </p>

          <div className="pt-6">
            <p className="label mb-3">Research interests</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-base text-paper">
              {interests.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-1 bg-accent" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Path */}
      <ol className="mt-24 grid border-t border-line sm:grid-cols-2 lg:grid-cols-6">
        {path.map((p, i) => {
          const next = p.year === "Next";
          return (
            <li
              key={p.year}
              className="border-b border-line py-6 pr-6 lg:border-b-0 lg:border-r lg:pl-5 lg:first:pl-0 lg:last:border-r-0"
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
            >
              <p className={`font-mono text-sm ${next ? "text-accent" : "text-paper"}`}>{p.year}</p>
              <p className={`mt-2 text-sm ${next ? "text-paper" : "text-muted"}`}>{p.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
