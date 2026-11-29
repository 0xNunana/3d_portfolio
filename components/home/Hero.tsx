import Link from "next/link";
import { site } from "@/lib/content";
import LatticeScene from "@/components/hero/LatticeScene";
import Magnetic from "@/components/Magnetic";

const roles = ["Software Engineer", "Applied AI", "Computer Vision"];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto flex min-h-[100svh] max-w-[90rem] flex-col px-5 pb-10 pt-24 sm:px-8 lg:px-12"
    >
      {/* Meta row */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 fade-in">
        <p className="label flex items-center gap-2">
          <span className="pulse-dot inline-block size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {site.availability}
        </p>
        <p className="label">{site.location} · GMT</p>
      </div>

      {/* The object. Sits behind the type on large screens and above it on small ones. */}
      <div
        className="relative mx-auto mt-6 aspect-[6/5] w-full max-w-xl lg:absolute lg:right-6 lg:top-[9%] lg:mt-0 lg:aspect-auto lg:h-[58%] lg:w-[56%] lg:max-w-none xl:right-12"
      >
        <LatticeScene />
      </div>

      <div className="relative z-10 mt-auto pt-8 lg:pt-0">
        <h1 id="hero-title" className="display text-[clamp(3.6rem,14vw,12.5rem)] leading-[0.84]">
          <span className="settle" style={{ "--d": 0 } as React.CSSProperties}>
            <span>Paul Yao</span>
          </span>
          <span className="settle" style={{ "--d": 1 } as React.CSSProperties}>
            <span>
              Kudaya<span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-12">
          <ul className="flex flex-col gap-1 lg:col-span-4" aria-label="Disciplines">
            {roles.map((r, i) => (
              <li key={r} className="fade-in flex items-baseline gap-3 text-lg font-medium tracking-[-0.02em] sm:text-xl" style={{ "--d": i + 2 } as React.CSSProperties}>
                <span className="label text-faint">0{i + 1}</span>
                {r}
              </li>
            ))}
          </ul>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="fade-in max-w-2xl text-xl leading-snug tracking-[-0.015em] text-paper sm:text-2xl" style={{ "--d": 4 } as React.CSSProperties}>
              I build production software and investigate{" "}
              <span className="serif-accent text-[1.12em]">efficient, trustworthy</span> machine learning for real-world
              applications.
            </p>
            <p className="fade-in mt-4 max-w-2xl text-muted" style={{ "--d": 5 } as React.CSSProperties}>
              Six years shipping software, currently multimodal-LLM document tools at BoxPower. MSc Computer Science at the
              University of East London, researching what it costs to compress vision models for edge hardware.
            </p>

            <div className="fade-in mt-8 flex flex-wrap items-center gap-3" style={{ "--d": 6 } as React.CSSProperties}>
              <Magnetic>
                <Link
                  href="/#research"
                  className="group inline-flex h-12 items-center gap-3 bg-accent px-6 text-sm font-medium text-accent-ink transition-colors hover:bg-paper"
                >
                  View research
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </Magnetic>
              <Link
                href="/#engineering"
                className="inline-flex h-12 items-center border border-line-strong px-6 text-sm font-medium transition-colors hover:border-paper"
              >
                Explore engineering
              </Link>
              <a href={site.cv} download className="inline-flex h-12 items-center px-3 text-sm text-muted underline decoration-line-strong hover:text-paper hover:decoration-accent">
                Download CV
              </a>
              <Link href="/#contact" className="inline-flex h-12 items-center px-3 text-sm text-muted underline decoration-line-strong hover:text-paper hover:decoration-accent">
                Contact me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
