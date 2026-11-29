import Link from "next/link";
import { research, type ResearchStatus } from "@/lib/content";
import SectionHead from "@/components/SectionHead";
import Pipeline from "@/components/viz/Pipeline";

export function StatusTag({ status }: { status: ResearchStatus }) {
  return (
    <span className="label inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className={`inline-block size-1.5 rounded-full ${status === "Completed" ? "bg-paper" : "pulse-dot bg-accent"}`}
      />
      <span className={status === "Completed" ? "" : "text-accent"}>{status}</span>
    </span>
  );
}

export default function ResearchIndex() {
  return (
    <section id="research" className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
      <SectionHead
        index="01"
        label="Research"
        title={["What does it cost to", "make vision models", "*efficient* and *trustworthy*?"]}
        aside={
          <p>
            Each study asks how to measure that cost honestly: beyond aggregate accuracy, on real hardware, and for the cases
            that matter most. Status is stated plainly. Nothing unfinished is presented as a result.
          </p>
        }
      />

      <ol className="border-t border-line">
        {research.map((r, i) => (
          <li key={r.slug} className="border-b border-line" data-reveal style={{ "--d": i } as React.CSSProperties}>
            <Link
              href={`/research/${r.slug}`}
              className="group grid gap-x-8 gap-y-4 py-10 transition-colors hover:bg-surface/60 lg:grid-cols-12 lg:py-12"
            >
              <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-start lg:justify-start">
                <span className="font-mono text-sm text-accent">{r.index}</span>
                <StatusTag status={r.status} />
              </div>
              <div className="lg:col-span-7">
                <p className="label mb-3">{r.kind} · {r.period}</p>
                <h3 className="text-2xl font-medium leading-tight tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-[2rem]">
                  {r.title}
                </h3>
                <p className="mt-4 max-w-2xl text-muted">{r.summary}</p>
              </div>
              <div className="flex flex-col justify-between gap-6 lg:col-span-3">
                <ul className="flex flex-wrap gap-x-3 gap-y-1 lg:flex-col">
                  {r.themes.slice(0, 4).map((t) => (
                    <li key={t} className="font-mono text-xs text-muted">{t}</li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 text-sm font-medium">
                  Read the study
                  <span aria-hidden="true" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <p className="label text-accent">Current focus</p>
          <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em]">From dataset to Pareto front</h3>
          <p className="mt-4 text-muted">
            The dissertation measures every cost of compression on the device that will run the model. Explore the design
            stage by stage.
          </p>
        </div>
        <div className="lg:col-span-8">
          <Pipeline />
        </div>
      </div>
    </section>
  );
}
