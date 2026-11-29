// How an explanation is checked against the image. A schematic of the scoring rule,
// not real model output: the example defect and phrase are illustrative.
const G = 12;
const mask = new Set<number>();
for (let y = 1; y <= 3; y++) for (let x = 1; x <= 4; x++) mask.add(y * G + x);

const precisions = ["16-bit", "INT8", "4-bit"];

export default function Grounding() {
  return (
    <figure className="border border-line bg-surface" data-reveal>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
        <span className="label">Fig. 3 · Scoring an explanation</span>
        <span className="label">Schematic</span>
      </div>
      <div className="grid gap-px bg-line sm:grid-cols-3">
        <div className="bg-surface p-5">
          <p className="label mb-4">01 · Ground truth mask</p>
          <div className="grid aspect-square w-full max-w-[11rem] gap-[2px]" style={{ gridTemplateColumns: `repeat(${G}, 1fr)` }} aria-hidden="true">
            {Array.from({ length: G * G }, (_, k) => (
              <span key={k} className={mask.has(k) ? "bg-accent" : "bg-raised"} />
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">Pixel-level defect region from MVTec AD.</p>
        </div>
        <div className="bg-surface p-5">
          <p className="label mb-4">02 · Model explanation</p>
          <p className="font-mono text-sm leading-relaxed">
            &ldquo;<span className="text-accent">crack</span>, <span className="text-accent">top-left</span>,{" "}
            <span className="text-accent">small</span>&rdquo;
          </p>
          <p className="mt-3 text-xs text-muted">Parsed into type, location and size claims.</p>
        </div>
        <div className="bg-surface p-5">
          <p className="label mb-4">03 · Deterministic rules</p>
          <ul className="space-y-2 font-mono text-xs">
            <li className="flex justify-between"><span>location ∩ mask</span><span className="text-muted">checked</span></li>
            <li className="flex justify-between"><span>size vs mask area</span><span className="text-muted">checked</span></li>
            <li className="flex justify-between"><span>vs chance baseline</span><span className="text-muted">compared</span></li>
          </ul>
          <p className="mt-3 text-xs text-muted">Scored per image, then compared across precision:</p>
          <div className="mt-2 flex gap-2">
            {precisions.map((p) => (
              <span key={p} className="border border-line-strong px-2 py-1 font-mono text-[0.65rem] text-muted">{p}</span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="border-t border-line px-4 py-4 text-sm text-muted sm:px-6">
        Illustrative example of the scoring rule. Quantization results are not yet available.
      </figcaption>
    </figure>
  );
}
