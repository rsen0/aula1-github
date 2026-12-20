"use client";

import { useId, useState } from "react";

const nodes = [
  { id: "chain", label: "Chain head", x: 78, y: 168, detail: "New blocks, logs, and traces arrive as a cursor, not as a finished history." },
  { id: "ingest", label: "Ingest", x: 214, y: 78, detail: "Subscribe, backfill, and checkpoint so a gap stays visible." },
  { id: "decode", label: "Decode", x: 214, y: 258, detail: "ABI and topics turn a raw log into a record that still points at the source." },
  { id: "model", label: "Protocol model", x: 372, y: 168, detail: "Roles, proxies, parameters, and named dependencies attach to the change." },
  { id: "signal", label: "Signal", x: 528, y: 78, detail: "A classified change, with the reason stored beside it." },
  { id: "ops", label: "Operator", x: 528, y: 258, detail: "A read interface or notification for the team that already owns the system." },
] as const;

const edges: Array<[string, string]> = [
  ["chain", "ingest"],
  ["chain", "decode"],
  ["ingest", "model"],
  ["decode", "model"],
  ["model", "signal"],
  ["model", "ops"],
  ["signal", "ops"],
];

function point(id: string) {
  return nodes.find((node) => node.id === id)!;
}

export function ProtocolGraph() {
  const [active, setActive] = useState<(typeof nodes)[number]["id"]>("model");
  const titleId = useId();
  const selected = point(active);

  return (
    <figure className="w-full">
      <div className="overflow-hidden border border-line bg-[#0a1016]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Protocol observation graph</p>
          <p className="font-mono text-[10px] tracking-[0.12em] text-signal uppercase">Illustrative</p>
        </div>
        <svg viewBox="0 0 620 340" className="h-auto w-full" role="group" aria-labelledby={titleId}>
          <title id={titleId}>Illustrative path from chain data to an operator signal</title>
          <defs>
            <pattern id="otl-graph-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(126,180,208,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="620" height="340" fill="url(#otl-graph-grid)" />
          {edges.map(([from, to]) => {
            const a = point(from);
            const b = point(to);
            const on = active === from || active === to;
            return (
              <g key={`${from}-${to}`}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={on ? "graph-edge-active" : "graph-edge"} />
                <circle r="3" className="graph-packet">
                  <animateMotion dur="4.8s" repeatCount="indefinite" path={`M${a.x},${a.y} L${b.x},${b.y}`} />
                </circle>
              </g>
            );
          })}
          {nodes.map((node) => {
            const on = node.id === active;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={node.label}
                className="cursor-pointer"
                onClick={() => setActive(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActive(node.id);
                  }
                }}
              >
                <rect
                  x={node.x - 58}
                  y={node.y - 22}
                  width="116"
                  height="44"
                  rx="4"
                  fill={on ? "#13202b" : "#0c1218"}
                  stroke={on ? "#7eb4d0" : "#3a4d5e"}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={on ? "#e7eef4" : "#b3c0cb"}
                  fontSize="12"
                  fontFamily="var(--font-ibm-plex-mono), ui-monospace, monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              aria-pressed={node.id === active}
              onClick={() => setActive(node.id)}
              className={`border px-2.5 py-1 font-mono text-[11px] ${
                node.id === active ? "border-accent text-ink" : "border-line text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {node.label}
            </button>
          ))}
        </div>
        <p className="border-t border-line px-4 py-3 text-sm leading-6 text-body">{selected.detail}</p>
      </div>
      <figcaption className="mt-3 text-[13px] leading-5 text-muted">
        Design study of the intended observation path. Nodes are roles in the pipeline, not a deployed network.
      </figcaption>
    </figure>
  );
}
