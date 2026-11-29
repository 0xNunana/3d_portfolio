"use client";

import { useState } from "react";

// The dissertation's experimental design as an explorable pipeline. It shows the method,
// not results: no experiment has finished yet, so no numbers are drawn.
const stages = [
  { key: "data", label: "Datasets", items: ["CIFAR-100", "DermaMNIST", "ISIC 2018 (held out)"], note: "A general benchmark and an imbalanced medical one, so minority-class effects are visible." },
  { key: "models", label: "Models", items: ["MobileNetV3-Small", "EfficientNet-B0", "MobileViT-XXS*"], note: "Compact architectures built for constrained devices. *Conditional third model." },
  { key: "precision", label: "Precision", items: ["FP32", "FP16", "INT8"], note: "Post-training quantization against a full-precision reference, with structured pruning as a secondary technique." },
  { key: "hardware", label: "Hardware", items: ["Laptop GPU", "Raspberry Pi 5"], note: "Exported through ONNX Runtime (CPU, CUDA) and TensorRT, then measured on device rather than estimated from FLOPs." },
  { key: "analysis", label: "Analysis", items: ["Accuracy", "Latency", "Throughput", "Memory", "Size", "Energy"], note: "Multiple seeds per configuration, minority-class versus aggregate effects, and Pareto-efficiency analysis." },
] as const;

export default function Pipeline() {
  const [active, setActive] = useState(2);
  const stage = stages[active];

  return (
    <figure className="border border-line bg-surface" data-reveal>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
        <span className="label">Fig. 1 · Experimental pipeline</span>
        <span className="label text-accent">Method only · results pending</span>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-5" role="tablist" aria-label="Pipeline stages">
        {stages.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`stage-${s.key}`}
              aria-selected={on}
              aria-controls="stage-panel"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative border-line p-4 text-left transition-colors sm:p-5 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-r ${
                on ? "bg-raised" : "hover:bg-raised/60"
              }`}
            >
              <span className={`label ${on ? "text-accent" : ""}`}>0{i + 1}</span>
              <span className="mt-2 block text-base font-medium tracking-tight">{s.label}</span>
              <span className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
                {s.items.map((it) => (
                  <span key={it} className={`font-mono text-[0.7rem] ${on ? "text-paper" : "text-muted"}`}>
                    {it}
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${on ? "scale-x-100" : "scale-x-0"}`}
              />
              {i < stages.length - 1 && (
                <svg aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 sm:block" width="16" height="16" viewBox="0 0 16 16">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1" className="text-faint" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-${stage.key}`} className="border-t border-line px-4 py-5 sm:px-6" aria-live="polite">
        <p className="max-w-3xl text-sm leading-relaxed text-muted">
          <span className="text-paper">{stage.label}.</span> {stage.note}
        </p>
      </div>
    </figure>
  );
}
