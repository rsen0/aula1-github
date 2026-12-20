"use client";

import { useState } from "react";

const rows = [
  { event: "RoleGranted", contract: "Market controller", context: "Access control", raw: "topics: role, account, sender" },
  { event: "Upgraded", contract: "Vault proxy", context: "Upgrade path", raw: "implementation pointer replaced" },
  { event: "ParameterSet", contract: "Parameter store", context: "Governance", raw: "key and new value retained" },
] as const;

export function EventLog() {
  const [index, setIndex] = useState(0);
  const row = rows[index];

  return (
    <figure className="border border-line">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
        <span>Event log viewer</span>
        <span>Demonstration</span>
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              <th className="px-4 py-3 font-medium">Event</th>
              <th className="px-4 py-3 font-medium">Contract</th>
              <th className="px-4 py-3 font-medium">Context</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, itemIndex) => (
              <tr key={item.event} className="border-t border-line">
                <td className="px-4 py-3">
                  <button
                    type="button"
                    aria-pressed={itemIndex === index}
                    onClick={() => setIndex(itemIndex)}
                    className={`font-mono text-[12px] ${itemIndex === index ? "text-accent-deep" : "text-body hover:text-ink"}`}
                  >
                    {item.event}
                  </button>
                </td>
                <td className="px-4 py-3 text-ink">{item.contract}</td>
                <td className="px-4 py-3 text-body">{item.context}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-4 py-3 text-sm leading-6 text-body">
        {row.event} on {row.contract}. {row.raw}. Sample row, not a production event.
      </p>
    </figure>
  );
}
