// DermaMNIST validation balanced accuracy, from the project report (see CV).
// Chance level for balanced accuracy is 1 / number of classes = 1/7, which is arithmetic,
// not a result; it is drawn so the reader can judge the numbers honestly.
const rows = [
  { label: "Chance (1 / 7 classes)", value: 1 / 7, tone: "chance" },
  { label: "Initial model", value: 0.255, tone: "base" },
  { label: "After longer training", value: 0.309, tone: "best" },
] as const;

const MAX = 0.5;
const ticks = [0, 0.1, 0.2, 0.3, 0.4, 0.5];

export default function BalancedAccuracy() {
  return (
    <figure className="border border-line bg-surface" data-reveal>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
        <span className="label">Fig. 2 · Validation balanced accuracy</span>
        <span className="label">Scale 0 – 0.5</span>
      </div>
      <div className="px-4 py-6 sm:px-6">
        <div className="space-y-5">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[8.5rem_1fr_3.5rem] items-center gap-3 sm:grid-cols-[11rem_1fr_4rem]">
              <span className="text-xs text-muted sm:text-sm">{r.label}</span>
              <div className="relative h-7 border-l border-line-strong">
                <div
                  className={`grow-x absolute inset-y-0 left-0 ${
                    r.tone === "best" ? "bg-accent" : r.tone === "base" ? "bg-paper/70" : "bg-[repeating-linear-gradient(135deg,var(--color-faint)_0_2px,transparent_2px_6px)]"
                  }`}
                  style={{ width: `${(r.value / MAX) * 100}%` }}
                />
              </div>
              <span className={`text-right font-mono text-sm ${r.tone === "best" ? "text-accent" : "text-paper"}`}>
                {r.value.toFixed(3)}
              </span>
            </div>
          ))}
        </div>
        <div className="ml-[9.25rem] mr-[4.25rem] mt-3 flex justify-between sm:ml-[11.75rem] sm:mr-[4.75rem]" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} className="font-mono text-[0.625rem] text-faint">{t.toFixed(1)}</span>
          ))}
        </div>
      </div>
      <figcaption className="border-t border-line px-4 py-4 text-sm leading-relaxed text-muted sm:px-6">
        <span className="text-paper">+5.4 percentage points</span> after error analysis showed the model was undertrained.
        Balanced accuracy averages recall over the seven classes, so a model that mostly predicts the majority class
        cannot score well. These values are modest by design of the metric, and well above chance.
      </figcaption>
    </figure>
  );
}
