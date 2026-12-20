"use client";

import { useState } from "react";

const layers = [
  { id: "01", title: "Networks", text: "Public chain data: logs, traces, blocks, and selected state." },
  { id: "02", title: "Ingestion", text: "Subscription, backfill, and checkpoints so a gap is visible." },
  { id: "03", title: "Processing", text: "Decode, deduplicate, and normalize into a stable record." },
  { id: "04", title: "Intelligence", text: "Attach roles, proxies, dependencies, and parameters." },
  { id: "05", title: "Risk", text: "Classify the changes that matter operationally, with the reason." },
  { id: "06", title: "Interfaces", text: "Read access and alert delivery for engineering teams." },
] as const;

export function ArchitectureExplorer() {
  const [index, setIndex] = useState(0);
  const layer = layers[index];

  return (
    <div>
      <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Architecture layers">
        {layers.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            onClick={() => setIndex(itemIndex)}
            className={`shrink-0 border px-3 py-2 text-left ${
              itemIndex === index ? "border-accent bg-sand text-ink" : "border-line text-mist hover:border-line-strong"
            }`}
          >
            <span className="block font-mono text-[11px] text-mist-dim">{item.id}</span>
            <span className="mt-1 block text-sm">{item.title}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 border border-white/10 bg-navy-2 p-5 md:grid-cols-[8rem_1fr]">
        <p className="font-mono text-[12px] text-mist-dim">Layer {layer.id}</p>
        <div>
          <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{layer.title}</h3>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-7 text-mist">{layer.text}</p>
          <p className="mt-4 font-mono text-[11px] text-mist-dim">Architectural direction. Not a running deployment.</p>
        </div>
      </div>
    </div>
  );
}
