import { site } from "@/lib/content";
import ContactForm from "./ContactForm";

const links = [
  { label: "GitHub", href: site.github, handle: "0xnunana" },
  { label: "LinkedIn", href: site.linkedin, handle: "paul-yao-kudaya" },
  { label: "Google Scholar", href: site.scholar, handle: "Paul Yao Kudaya" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="flex items-center gap-4 border-t border-line pt-4" data-reveal>
        <span className="label text-accent">06</span>
        <span className="label">Contact</span>
      </div>

      <div className="mt-10 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6" data-reveal>
          <h2 className="display text-[clamp(3rem,9vw,8rem)]">
            Let&apos;s <span className="serif-accent text-accent">talk</span>.
          </h2>
          <p className="mt-8 max-w-md text-lg text-muted">
            I&apos;m open to PhD positions and research collaborations in computer vision, medical AI and efficient or
            trustworthy AI, and to applied AI and software engineering roles.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block break-all text-2xl font-medium tracking-[-0.02em] underline decoration-line-strong decoration-1 underline-offset-8 transition-colors hover:decoration-accent sm:text-3xl"
          >
            {site.email}
          </a>
          <ul className="mt-10 border-t border-line">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4">
                  <span>{l.label}</span>
                  <span className="flex items-center gap-3 font-mono text-xs text-muted group-hover:text-paper">
                    {l.handle}
                    <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-6" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
