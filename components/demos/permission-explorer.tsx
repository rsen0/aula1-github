"use client";

import { useState } from "react";

const roles = [
  {
    name: "DEFAULT_ADMIN_ROLE",
    holders: ["0xA1…19c", "Timelock"],
    can: ["Grant and revoke roles", "Authorize an upgrade path"],
  },
  {
    name: "PAUSER_ROLE",
    holders: ["Guardian"],
    can: ["Halt selected market actions"],
  },
  {
    name: "OPERATOR_ROLE",
    holders: ["Automation", "Ops multisig"],
    can: ["Call routine operational methods"],
  },
] as const;

export function PermissionExplorer() {
  const [index, setIndex] = useState(0);
  const role = roles[index];

  return (
    <figure className="my-8 border border-line">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
        <span>Permission explorer</span>
        <span>Demonstration</span>
      </figcaption>
      <div className="grid md:grid-cols-[14rem_1fr]">
        <ul className="border-b border-line md:border-r md:border-b-0">
          {roles.map((item, itemIndex) => (
            <li key={item.name} className="border-b border-line last:border-b-0">
              <button
                type="button"
                aria-pressed={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
                className={`w-full px-4 py-3 text-left font-mono text-[12px] ${
                  itemIndex === index ? "bg-sand text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="p-4 sm:p-5">
          <p className="text-sm text-ink">{role.name}</p>
          <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Holders in this sketch</p>
          <ul className="mt-2 space-y-1 text-sm text-body">
            {role.holders.map((holder) => (
              <li key={holder}>{holder}</li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">What the role can do</p>
          <ul className="mt-2 space-y-1 text-sm text-body">
            {role.can.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-4 py-2.5 text-[12.5px] leading-5 text-muted">
        Illustrative access-control sketch. Addresses are placeholders. This is not a live contract read.
      </p>
    </figure>
  );
}
