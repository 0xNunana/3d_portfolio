// Architecture of the BoxPower document platform, as described in the CV.
// Drawn as a flow, not a screenshot: the product itself is proprietary.
const inputs = ["Screenshots", "Dashboards", "Project data"];
const outputs = ["Client proposals", "Technical documents"];

export default function DocPipeline() {
  return (
    <figure className="border border-line bg-surface" data-reveal>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
        <span className="label">System sketch · AI document platform</span>
        <span className="label">Proprietary · no screenshots</span>
      </div>
      <div className="grid items-stretch gap-4 p-4 sm:grid-cols-[1fr_auto_1.2fr_auto_1fr] sm:gap-0 sm:p-6">
        <Column title="Inputs" items={inputs} />
        <Arrow />
        <div className="flex flex-col justify-center border border-accent/40 bg-raised p-4">
          <p className="label text-accent">Model + tools</p>
          <p className="mt-2 text-sm font-medium">GPT-4o vision</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Reads images and structured data, then calls tools to draft and edit sections.
          </p>
          <p className="mt-3 font-mono text-[0.7rem] text-muted">Vercel AI SDK · tool calling</p>
        </div>
        <Arrow />
        <div className="flex flex-col gap-2">
          <div className="border border-line p-3">
            <p className="label">Editor</p>
            <p className="mt-1 text-sm">Syncfusion document editor</p>
          </div>
          <Column title="Outputs" items={outputs} bare />
        </div>
      </div>
    </figure>
  );
}

function Column({ title, items, bare = false }: { title: string; items: readonly string[]; bare?: boolean }) {
  return (
    <div className={bare ? "" : "flex flex-col justify-center"}>
      <p className="label mb-2">{title}</p>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i} className="border border-line px-3 py-2 text-sm">{i}</li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 16" className="mx-auto h-4 w-12 rotate-90 self-center text-accent sm:rotate-0">
      <line x1="2" y1="8" x2="40" y2="8" stroke="currentColor" strokeWidth="1" className="flow" />
      <path d="M38 4l6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
