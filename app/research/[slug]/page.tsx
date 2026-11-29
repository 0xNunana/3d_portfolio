import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { research, site } from "@/lib/content";
import { StatusTag } from "@/components/home/ResearchIndex";
import Pipeline from "@/components/viz/Pipeline";
import BalancedAccuracy from "@/components/viz/BalancedAccuracy";
import Grounding from "@/components/viz/Grounding";

type Params = { slug: string };

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Software Engineer, Applied AI and Computer Vision` };

export function generateStaticParams(): Params[] {
  return research.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = research.find((x) => x.slug === slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.summary,
    alternates: { canonical: `/research/${r.slug}` },
    // A page-level openGraph object replaces the inherited one, so the shared card is named here.
    openGraph: { type: "article", url: `/research/${r.slug}`, title: r.title, description: r.summary, images: [ogImage] },
    twitter: { card: "summary_large_image", title: r.title, description: r.summary, images: [ogImage] },
  };
}

const viz = {
  pipeline: Pipeline,
  "balanced-accuracy": BalancedAccuracy,
  grounding: Grounding,
} as const;

export default async function ResearchPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = research.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const r = research[i];
  const next = research[(i + 1) % research.length];
  const Figure = viz[r.viz];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ResearchProject",
    name: r.title,
    description: r.summary,
    url: `${site.url}/research/${r.slug}`,
    member: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <article className="page-enter mx-auto max-w-[90rem] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="label mb-10 flex gap-2">
        <Link href="/" className="hover:text-paper">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#research" className="hover:text-paper">Research</Link>
        <span aria-hidden="true">/</span>
        <span className="text-paper">{r.index}</span>
      </nav>

      <header className="border-t border-line pt-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-mono text-sm text-accent">{r.index}</span>
          <StatusTag status={r.status} />
          <span className="label">{r.kind}</span>
          <span className="label">{r.period}</span>
        </div>
        <h1 className="display mt-10 max-w-6xl text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95]">
          <span className="settle"><span>{r.title}</span></span>
        </h1>
        <p className="serif-accent mt-6 max-w-3xl text-2xl text-muted sm:text-3xl fade-in">{r.subtitle}</p>
      </header>

      <section aria-labelledby="question" className="mt-20 grid gap-8 border-t border-line pt-8 lg:grid-cols-12" data-reveal>
        <h2 id="question" className="label lg:col-span-3">Research question</h2>
        <p className="text-2xl leading-snug tracking-[-0.02em] sm:text-3xl lg:col-span-9">{r.question}</p>
      </section>

      <div className="mt-20">
        <Figure />
      </div>

      <div className="mt-20 grid gap-16 lg:grid-cols-12">
        <div className="space-y-16 lg:col-span-8">
          <Block title="Motivation">
            <p className="measure text-lg leading-relaxed text-muted">{r.motivation}</p>
          </Block>

          <Block title="Method">
            <dl className="border-t border-line">
              {r.method.map((m) => (
                <div key={m.label} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-mono text-xs text-accent sm:pt-1">{m.label}</dt>
                  <dd className="text-muted">{m.text}</dd>
                </div>
              ))}
            </dl>
          </Block>

          {r.results ? (
            <Block title="Result">
              <p className="text-3xl font-medium tracking-[-0.03em]">{r.results.headline}</p>
              <p className="measure mt-3 text-muted">{r.results.detail}</p>
            </Block>
          ) : (
            <Block title="Progress">
              <ol className="space-y-3">
                {r.progress.map((p, k) => (
                  <li key={p} className="grid grid-cols-[2rem_1fr] text-muted">
                    <span className="font-mono text-xs text-accent">0{k + 1}</span>
                    {p}
                  </li>
                ))}
              </ol>
            </Block>
          )}

          <Block title="Limitations">
            <ul className="space-y-2 text-muted">
              {r.limitations.map((l) => (
                <li key={l} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 bg-faint" />
                  {l}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <aside className="space-y-10 lg:col-span-4" aria-label="Study details">
          <div className="border border-line p-6" data-reveal>
            <p className="label text-accent">My contribution</p>
            <p className="mt-3 leading-relaxed">{r.contribution}</p>
            {r.credit && <p className="mt-4 text-sm text-muted">{r.credit}</p>}
          </div>
          <div data-reveal>
            <p className="label mb-3">Themes</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
              {r.themes.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          {r.links.length > 0 && (
            <div data-reveal>
              <p className="label mb-3">Links</p>
              <ul className="border-t border-line">
                {r.links.map((l) => (
                  <li key={l.href} className="border-b border-line">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="flex justify-between py-3 hover:text-accent">
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <Link href={`/research/${next.slug}`} className="group mt-28 block border-t border-line pt-6">
        <span className="label">Next study · {next.index}</span>
        <span className="mt-4 flex items-end justify-between gap-6">
          <span className="display text-[clamp(1.8rem,4vw,3.5rem)] leading-tight transition-colors group-hover:text-accent">
            {next.title}
          </span>
          <span aria-hidden="true" className="text-4xl transition-transform duration-500 ease-out-expo group-hover:translate-x-2">→</span>
        </span>
      </Link>
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-reveal>
      <h2 className="label mb-5">{title}</h2>
      {children}
    </section>
  );
}
