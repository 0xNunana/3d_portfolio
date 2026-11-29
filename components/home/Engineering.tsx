import Image from "next/image";
import { clientWork, experience } from "@/lib/content";
import SectionHead from "@/components/SectionHead";
import DocPipeline from "@/components/viz/DocPipeline";

export default function Engineering() {
  const [lead, ...rest] = experience;

  return (
    <section id="engineering" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHead
        index="02"
        label="Engineering"
        title={["Production systems,", "*shipped* and maintained."]}
        aside={<p>Six-plus years of professional software, from quality assurance to multimodal AI products used by engineers and clients.</p>}
      />

      {/* Lead role */}
      <article className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12" aria-labelledby="lead-role">
        <div className="lg:col-span-5" data-reveal>
          <p className="label">{lead.period} · {lead.place}</p>
          <h3 id="lead-role" className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
            {lead.company}
          </h3>
          <p className="mt-1 text-lg text-muted">{lead.role}</p>
          <p className="mt-6 text-lg leading-relaxed">{lead.summary}</p>
          <ul className="mt-8 space-y-5">
            {lead.highlights.map((h, i) => (
              <li key={h} className="grid grid-cols-[2rem_1fr] text-muted">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="leading-relaxed">{h}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-xs leading-relaxed text-faint">{lead.stack.join(" · ")}</p>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <DocPipeline />
        </div>
      </article>

      {/* Earlier roles as a ledger */}
      <div className="mt-24">
        <p className="label mb-6" data-reveal>Earlier roles</p>
        <ol className="border-t border-line">
          {rest.map((e, i) => (
            <li key={e.company} className="grid gap-x-8 gap-y-3 border-b border-line py-8 lg:grid-cols-12" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <p className="font-mono text-xs text-muted lg:col-span-2 lg:pt-1.5">{e.period}</p>
              <div className="lg:col-span-4">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{e.company}</h3>
                <p className="text-sm text-muted">{e.role} · {e.place}</p>
              </div>
              <ul className="space-y-2 text-muted lg:col-span-6">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      {/* Client work */}
      <div className="mt-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="label">Selected client work</p>
            <p className="mt-2 max-w-xl text-muted">Independent builds for businesses: payments, subscriptions and admin tooling in production.</p>
          </div>
        </div>
        <div className="grid gap-px bg-line md:grid-cols-3">
          {clientWork.map((p, i) => (
            <article key={p.name} className="group flex flex-col bg-ink" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="block overflow-hidden border-b border-line">
                <Image
                  src={p.image}
                  alt={`Screenshot of the ${p.name} website`}
                  width={1853}
                  height={924}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="aspect-[16/10] w-full object-cover object-top opacity-80 grayscale transition duration-700 ease-out-expo group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
                />
              </a>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="label">{p.kind}</p>
                <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
                <p className="mt-4 font-mono text-[0.7rem] text-faint">{p.stack.join(" · ")}</p>
                <div className="mt-5 flex gap-5 text-sm">
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong hover:decoration-accent">
                    Visit site<span className="sr-only"> for {p.name}</span> ↗
                  </a>
                  {p.source && (
                    <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-line-strong hover:text-paper">
                      Source<span className="sr-only"> code for {p.name}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
