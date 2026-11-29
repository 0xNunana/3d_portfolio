import { education, publications, site, skills, training } from "@/lib/content";
import SectionHead from "@/components/SectionHead";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHead index="04" label="Education & training" title={["Trained across", "*two* sciences."]} />

      <div className="border-t border-line">
        {education.map((e, i) => (
          <article key={e.degree} className="grid gap-x-8 gap-y-4 border-b border-line py-10 lg:grid-cols-12" data-reveal style={{ "--d": i } as React.CSSProperties}>
            <p className="font-mono text-xs text-muted lg:col-span-2 lg:pt-2">{e.period}</p>
            <div className="lg:col-span-4">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.school}</p>
            </div>
            <div className="lg:col-span-6">
              <p className="text-muted">{e.note}</p>
              {e.results.length > 0 && (
                <dl className="mt-6 space-y-3">
                  {e.results.map((r) => (
                    <div key={r.subject} className="grid grid-cols-[1fr_3rem] items-center gap-4 sm:grid-cols-[14rem_1fr_3rem]">
                      <dt className="text-sm">{r.subject}</dt>
                      <div className="relative hidden h-px bg-line sm:block" aria-hidden="true">
                        <div className="grow-x absolute inset-y-[-1px] left-0 bg-accent" style={{ width: `${r.grade}%` }} />
                      </div>
                      <dd className="text-right font-mono text-sm">{r.grade}%</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="label mb-4">Professional development</p>
          <ul className="border-t border-line">
            {training.map((t) => (
              <li key={t.name} className="flex items-baseline justify-between gap-6 border-b border-line py-3 text-sm">
                <span>
                  {t.name}
                  <span className="block text-muted">{t.org}</span>
                </span>
                <span className="font-mono text-xs text-muted">{t.year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <p className="label mb-4">Toolkit</p>
          <dl className="border-t border-line">
            {skills.map((s) => (
              <div key={s.group} className="border-b border-line py-4">
                <dt className="text-sm">{s.group}</dt>
                <dd className="mt-1 font-mono text-xs leading-relaxed text-muted">{s.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Publications() {
  return (
    <section id="publications" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHead
        index="05"
        label="Publications"
        title={["Peer review,", "*before* computer science."]}
        aside={
          <a href={site.scholar} target="_blank" rel="noopener noreferrer" className="text-paper underline decoration-line-strong hover:decoration-accent">
            All publications on Google Scholar ↗
          </a>
        }
      />
      <ol className="border-t border-line">
        {publications.map((p) => (
          <li key={p.doi} className="grid gap-x-8 gap-y-4 border-b border-line py-10 lg:grid-cols-12" data-reveal>
            <p className="font-mono text-xs text-muted lg:col-span-2 lg:pt-2">{p.year}</p>
            <div className="lg:col-span-7">
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl">{p.title}.</h3>
              <p className="mt-3 text-sm text-muted">
                {p.authors.map((a, i) => (
                  <span key={a}>
                    {a === p.self ? <strong className="font-medium text-paper">{a}</strong> : a}
                    {i < p.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-2 text-sm">
                <em>{p.venue}</em>, {p.details} · {p.date}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 lg:col-span-3">
              <p className="text-sm text-muted">{p.note}</p>
              <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="break-all font-mono text-xs text-accent hover:underline">
                doi.org/{p.doi}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
