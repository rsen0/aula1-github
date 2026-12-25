import type { ReactNode } from "react";
import { Handshake, Megaphone, ClipboardList, Users, Headset, PenTool, ChartColumn, ShieldCheck } from "lucide-react";
import type { CareerFigure } from "@/lib/careers";

const ink = "#9ec0db";
const text = "#e7f0f6";
const copper = "#c4844a";
const mono = "var(--font-ibm-plex-mono), ui-monospace, monospace";

function Packet({ path, dur = "7s" }: { path: string; dur?: string }) {
  return (
    <circle r="3.4" fill={copper}>
      <animateMotion dur={dur} repeatCount="indefinite" path={path} />
    </circle>
  );
}

function Box({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="#102433" stroke={ink} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fill={text} fontSize="12" fontFamily={mono}>
        {label}
      </text>
    </g>
  );
}

function CursorFigure() {
  return (
    <>
      <Box x={28} y={86} w={70} h={40} label="block" />
      <Box x={124} y={86} w={70} h={40} label="block" />
      <Box x={228} y={86} w={70} h={40} label="head" />
      <line x1="98" y1="106" x2="124" y2="106" stroke={ink} className="otl-flow" />
      <line x1="194" y1="106" x2="214" y2="106" stroke={ink} strokeDasharray="2 5" />
      <line x1="222" y1="106" x2="228" y2="106" stroke={ink} />
      <text x="208" y="78" textAnchor="middle" fill={copper} fontSize="11" fontFamily={mono}>
        gap
      </text>
      <Packet path="M63,106 H159" dur="6s" />
    </>
  );
}

function ContractFigure() {
  return (
    <>
      <Box x={24} y={78} w={84} h={44} label="proxy" />
      <Box x={196} y={78} w={100} h={44} label="impl" />
      <line x1="108" y1="100" x2="196" y2="100" stroke={ink} className="otl-flow" />
      <Box x={118} y={146} w={72} h={36} label="role" />
      <line x1="154" y1="146" x2="154" y2="122" stroke={ink} />
      <Packet path="M66,100 H246" dur="6.5s" />
    </>
  );
}

function IngestFigure() {
  return (
    <>
      <Box x={28} y={36} w={88} h={36} label="live" />
      <Box x={28} y={148} w={88} h={36} label="backfill" />
      <Box x={196} y={90} w={100} h={40} label="cursor" />
      <path d="M116 54 H150 L196 110" fill="none" stroke={ink} className="otl-flow" />
      <path d="M116 166 H150 L196 110" fill="none" stroke={ink} className="otl-flow" />
      <Packet path="M72,54 H150 L196,110" dur="6s" />
    </>
  );
}

function RecordFigure() {
  return (
    <>
      <Box x={18} y={88} w={78} h={40} label="event" />
      <Box x={120} y={88} w={84} h={40} label="record" />
      <Box x={226} y={88} w={76} h={40} label="read" />
      <line x1="96" y1="108" x2="120" y2="108" stroke={ink} className="otl-flow" />
      <line x1="204" y1="108" x2="226" y2="108" stroke={ink} className="otl-flow" />
      <Packet path="M57,108 H264" dur="7s" />
    </>
  );
}

function SignalFigure() {
  return (
    <>
      <circle cx="118" cy="110" r="28" fill="#102433" stroke={ink} />
      <text x="118" y="114" textAnchor="middle" fill={text} fontSize="11" fontFamily={mono}>
        change
      </text>
      <Box x={188} y={88} w={100} h={44} label="reason" />
      <line x1="146" y1="110" x2="188" y2="110" stroke={ink} className="otl-flow" />
      <Packet path="M118,110 H238" dur="5.5s" />
    </>
  );
}

function OpsFigure() {
  return (
    <>
      <ellipse cx="160" cy="112" rx="78" ry="46" fill="none" stroke={ink} className="otl-flow" />
      <Box x={118} y={90} w={84} h={40} label="lag" />
      <Packet path="M160,66 A78,46 0 1 1 159,66" dur="8s" />
    </>
  );
}

function BoundaryFigure() {
  return (
    <>
      <rect x="36" y="36" width="248" height="40" rx="8" fill="none" stroke={ink} strokeOpacity="0.35" />
      <text x="160" y="61" textAnchor="middle" fill={ink} fontSize="12" fontFamily={mono}>
        signing · out of scope
      </text>
      <rect x="36" y="90" width="248" height="40" rx="8" fill="#102433" stroke={ink} />
      <text x="160" y="115" textAnchor="middle" fill={text} fontSize="12" fontFamily={mono}>
        observation
      </text>
      <rect x="36" y="144" width="248" height="40" rx="8" fill="none" stroke={ink} strokeOpacity="0.35" />
      <text x="160" y="169" textAnchor="middle" fill={ink} fontSize="12" fontFamily={mono}>
        custody · out of scope
      </text>
      <Packet path="M56,110 H264" dur="7s" />
    </>
  );
}

function PathFigure() {
  return (
    <>
      <Box x={16} y={88} w={64} h={36} label="chain" />
      <Box x={96} y={88} w={64} h={36} label="ingest" />
      <Box x={176} y={88} w={64} h={36} label="record" />
      <Box x={248} y={88} w={58} h={36} label="signal" />
      <line x1="80" y1="106" x2="96" y2="106" stroke={ink} className="otl-flow" />
      <line x1="160" y1="106" x2="176" y2="106" stroke={ink} className="otl-flow" />
      <line x1="240" y1="106" x2="248" y2="106" stroke={ink} className="otl-flow" />
      <Packet path="M48,106 H277" dur="8s" />
    </>
  );
}

const figures: Record<CareerFigure, () => ReactNode> = {
  cursor: CursorFigure,
  contract: ContractFigure,
  ingest: IngestFigure,
  record: RecordFigure,
  signal: SignalFigure,
  ops: OpsFigure,
  boundary: BoundaryFigure,
  path: PathFigure,
  partnerships: () => <Handshake x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  communications: () => <Megaphone x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  operations: () => <ClipboardList x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  recruiting: () => <Users x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  success: () => <Headset x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  design: () => <PenTool x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  finance: () => <ChartColumn x={108} y={58} size={104} color={ink} strokeWidth={1} />,
  compliance: () => <ShieldCheck x={108} y={58} size={104} color={ink} strokeWidth={1} />,
};

export function RoleFigure({ figure, label }: { figure: CareerFigure; label: string }) {
  const Draw = figures[figure];
  return (
    <div className="role-stage relative overflow-hidden rounded-2xl border border-white/10">
      <svg viewBox="0 0 320 220" className="h-auto w-full" role="img" aria-label={label}>
        <Draw />
      </svg>
    </div>
  );
}
