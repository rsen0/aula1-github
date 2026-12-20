"use client";

import { useState } from "react";

const protocols = [
  {
    name: "Lending market",
    detail: "Roles, parameters, oracles",
    signals: [
      { name: "Role granted", where: "Access control", when: "Sample", reason: "A new account received an admin-adjacent role on the market controller." },
      { name: "Parameter queued", where: "Governance", when: "Sample", reason: "A collateral factor was queued. The previous value is kept beside the new one." },
      { name: "Oracle bound", where: "Dependency", when: "Sample", reason: "The market now points at a different price source." },
    ],
  },
  {
    name: "Treasury",
    detail: "Signers and asset paths",
    signals: [
      { name: "Path departure", where: "Movement", when: "Sample", reason: "A known treasury address sent value outside the declared venue set." },
      { name: "Allowance opened", where: "Control", when: "Sample", reason: "An approval remains available after the related operation." },
    ],
  },
  {
    name: "Governance",
    detail: "Queue and execution",
    signals: [
      { name: "Call scheduled", where: "Timelock", when: "Sample", reason: "An execution was queued with a delay the team can still review." },
      { name: "Implementation replaced", where: "Proxy", when: "Sample", reason: "The implementation pointer moved. The previous address is retained." },
    ],
  },
] as const;

export function ConsoleStudy() {
  const [protocolIndex, setProtocolIndex] = useState(0);
  const [signalIndex, setSignalIndex] = useState(0);
  const protocol = protocols[protocolIndex];
  const signal = protocol.signals[Math.min(signalIndex, protocol.signals.length - 1)];

  return (
    <figure className="w-full">
      <div className="relative overflow-hidden border border-line bg-paper">
        <span className="scan-line" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-sm font-medium text-ink">Monitoring workspace</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Design study</span>
        </div>
        <div className="grid lg:grid-cols-[15rem_1fr_16rem]">
          <ul className="border-b border-line lg:border-r lg:border-b-0">
            {protocols.map((item, index) => (
              <li key={item.name} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  aria-pressed={index === protocolIndex}
                  onClick={() => {
                    setProtocolIndex(index);
                    setSignalIndex(0);
                  }}
                  className={`w-full px-5 py-4 text-left ${index === protocolIndex ? "bg-sand" : "hover:bg-sand/70"}`}
                >
                  <p className="text-sm font-medium text-ink">{item.name}</p>
                  <p className="mt-1 text-[13px] text-muted">{item.detail}</p>
                </button>
              </li>
            ))}
          </ul>
          <ul className="border-b border-line lg:border-r lg:border-b-0">
            {protocol.signals.map((item, index) => (
              <li key={item.name} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  aria-pressed={index === signalIndex}
                  onClick={() => setSignalIndex(index)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left ${
                    index === signalIndex ? "bg-sand" : "hover:bg-sand/70"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-medium text-ink">{item.name}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{item.where}</span>
                  </span>
                  <span className="text-[13px] text-muted">{item.when}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="px-5 py-4">
            <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Selected record</p>
            <p className="mt-3 text-sm font-medium text-ink">{signal.name}</p>
            <p className="mt-2 text-[13px] leading-6 text-body">{signal.reason}</p>
            <p className="mt-4 font-mono text-[11px] text-muted">Not connected to a chain.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-[13px] text-muted">
        Interface direction for the monitoring workspace. Sample records only. Not a connected system.
      </figcaption>
    </figure>
  );
}
