"use client";

import { usePathname } from "next/navigation";

type Plate = {
  kicker: string;
  title: string;
  kind: "pipeline" | "planes" | "bands" | "vault" | "lattice" | "lifecycle" | "bridge" | "arc" | "horizon" | "notes" | "steps" | "converge";
};

function plateFor(path: string): Plate {
  if (path.startsWith("/platform")) return { kicker: "Record path", title: "Observe, decode, place, deliver", kind: "pipeline" };
  if (path.startsWith("/technology")) return { kicker: "System planes", title: "Sources, processing, interfaces", kind: "planes" };
  if (path.startsWith("/solutions/defi")) return { kicker: "Protocol surface", title: "Roles, parameters, dependencies", kind: "bands" };
  if (path.startsWith("/solutions/digital-asset")) return { kicker: "Asset path", title: "Movement, control, context", kind: "vault" };
  if (path.startsWith("/solutions/blockchain-infrastructure")) return { kicker: "Operator lattice", title: "Nodes, data, access", kind: "lattice" };
  if (path.startsWith("/solutions/tokenization")) return { kicker: "Asset lifecycle", title: "Issue, transfer, restrict, retire", kind: "lifecycle" };
  if (path.startsWith("/solutions/web3")) return { kicker: "Integration", title: "Contract change to engineering record", kind: "bridge" };
  if (path.startsWith("/solutions")) return { kicker: "Operating surfaces", title: "Where the record is used", kind: "arc" };
  if (path.startsWith("/company/partnerships")) return { kicker: "Working model", title: "Shared protocol context", kind: "horizon" };
  if (path.startsWith("/company")) return { kicker: "Company stance", title: "Engineering before announcement", kind: "horizon" };
  if (path.startsWith("/insights")) return { kicker: "Notes", title: "Assumptions kept visible", kind: "notes" };
  if (path.startsWith("/careers")) return { kicker: "Engineering areas", title: "Work the company expects to need", kind: "steps" };
  if (path.startsWith("/contact")) return { kicker: "Inquiry path", title: "A technical conversation", kind: "converge" };
  return { kicker: "Observation", title: "Change, placed in context", kind: "pipeline" };
}

function Pipeline() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <path d="M28 90 H332" className="plate-line" />
      {[28, 104, 180, 256, 332].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy="90" r="7" className="plate-node" />
          <text x={x} y="122" textAnchor="middle" className="plate-label">
            {["In", "Decode", "Model", "Signal", "Out"][index]}
          </text>
        </g>
      ))}
      <circle r="4" className="plate-packet">
        <animateMotion dur="4.8s" repeatCount="indefinite" path="M28 90 H332" />
      </circle>
    </svg>
  );
}

function Planes() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {[36, 78, 120].map((y, index) => (
        <g key={y} className="plate-drift" style={{ animationDelay: `${index * 0.4}s` }}>
          <rect x="48" y={y} width="264" height="28" rx="2" className="plate-frame" />
          <circle cx="72" cy={y + 14} r="3.5" className="plate-node" />
          <circle cx="180" cy={y + 14} r="3.5" className="plate-node" />
          <circle cx="288" cy={y + 14} r="3.5" className="plate-node" />
        </g>
      ))}
    </svg>
  );
}

function Bands() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {[40, 70, 100, 130].map((y, index) => (
        <g key={y}>
          <line x1={40 + index * 18} y1={y} x2="320" y2={y} className="plate-line" />
          <circle cx={40 + index * 18} cy={y} r="4" className="plate-node" />
          <circle cx="320" cy={y} r="4" className="plate-node" />
        </g>
      ))}
      <circle r="4" className="plate-packet">
        <animateMotion dur="5.2s" repeatCount="indefinite" path="M40 40 H320" />
      </circle>
    </svg>
  );
}

function Vault() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <rect x="118" y="38" width="124" height="104" rx="4" className="plate-frame" />
      <path d="M40 90 H118 M242 90 H320" className="plate-line" />
      <circle cx="40" cy="90" r="5" className="plate-node" />
      <circle cx="320" cy="90" r="5" className="plate-node" />
      <circle r="4" className="plate-packet">
        <animateMotion dur="4.4s" repeatCount="indefinite" path="M40 90 H320" />
      </circle>
    </svg>
  );
}

function Lattice() {
  const nodes = [
    [70, 50],
    [180, 40],
    [290, 58],
    [96, 128],
    [200, 140],
    [286, 118],
  ];
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {nodes.map(([x, y], index) =>
        nodes.slice(index + 1).map(([x2, y2]) => (
          <line key={`${x}-${x2}-${y2}`} x1={x} y1={y} x2={x2} y2={y2} className="plate-line" />
        )),
      )}
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className="plate-node" />
      ))}
    </svg>
  );
}

function Lifecycle() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <circle cx="180" cy="90" r="58" className="plate-ring" />
      {[0, 90, 180, 270].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return <circle key={angle} cx={180 + Math.cos(rad) * 58} cy={90 + Math.sin(rad) * 58} r="6" className="plate-node" />;
      })}
      <circle r="4" className="plate-packet">
        <animateMotion dur="6s" repeatCount="indefinite" path="M238 90 A58 58 0 1 1 237.9 90" />
      </circle>
    </svg>
  );
}

function Bridge() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <rect x="28" y="58" width="92" height="64" className="plate-frame" />
      <rect x="240" y="58" width="92" height="64" className="plate-frame" />
      <path d="M120 90 H240" className="plate-line" />
      <circle r="4" className="plate-packet">
        <animateMotion dur="3.8s" repeatCount="indefinite" path="M120 90 H240" />
      </circle>
      <text x="74" y="96" textAnchor="middle" className="plate-label">
        Change
      </text>
      <text x="286" y="96" textAnchor="middle" className="plate-label">
        Record
      </text>
    </svg>
  );
}

function Arc() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <path d="M36 132 C 90 28, 270 28, 324 132" className="plate-line" fill="none" />
      {[36, 108, 180, 252, 324].map((x, index) => (
        <circle key={x} cx={x} cy={index === 0 || index === 4 ? 132 : 52 + Math.abs(index - 2) * 18} r="5" className="plate-node" />
      ))}
    </svg>
  );
}

function Horizon() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <path d="M24 118 H336" className="plate-line" />
      <path d="M48 118 C 90 70, 140 70, 180 118 C 220 70, 270 70, 312 118" className="plate-line" fill="none" />
      <circle cx="180" cy="118" r="5" className="plate-node" />
      <circle className="plate-packet" r="3.5">
        <animateMotion dur="7s" repeatCount="indefinite" path="M48 118 C 90 70, 140 70, 180 118 C 220 70, 270 70, 312 118" />
      </circle>
    </svg>
  );
}

function Notes() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {[46, 78, 110, 142].map((y, index) => (
        <g key={y}>
          <rect x="56" y={y - 10} width={220 - index * 18} height="8" className="plate-bar" />
          <circle cx="40" cy={y - 6} r="3.5" className="plate-node" />
        </g>
      ))}
    </svg>
  );
}

function Steps() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <rect key={index} x={48 + index * 28} y={128 - index * 26} width="72" height="22" className="plate-frame" />
      ))}
      <circle r="4" className="plate-packet">
        <animateMotion dur="5s" repeatCount="indefinite" path="M84 139 H112 V113 H140 V87 H168 V61 H196" />
      </circle>
    </svg>
  );
}

function Converge() {
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      {[36, 72, 108, 144].map((y) => (
        <path key={y} d={`M36 ${y} L250 90`} className="plate-line" />
      ))}
      <circle cx="268" cy="90" r="8" className="plate-node" />
      <circle r="3.5" className="plate-packet">
        <animateMotion dur="4.2s" repeatCount="indefinite" path="M36 36 L250 90" />
      </circle>
    </svg>
  );
}

const figures = {
  pipeline: Pipeline,
  planes: Planes,
  bands: Bands,
  vault: Vault,
  lattice: Lattice,
  lifecycle: Lifecycle,
  bridge: Bridge,
  arc: Arc,
  horizon: Horizon,
  notes: Notes,
  steps: Steps,
  converge: Converge,
};

export function IntroPlate() {
  const plate = plateFor(usePathname());
  const Figure = figures[plate.kind];

  return (
    <aside className="intro-plate relative overflow-hidden border border-line bg-[#0a1218]/80">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">{plate.kicker}</p>
        <span className="live-dot" aria-hidden="true" />
      </div>
      <div className="h-[180px] px-2 py-3">
        <Figure />
      </div>
      <p className="border-t border-line px-4 py-2.5 text-[13px] text-body">{plate.title}</p>
    </aside>
  );
}
