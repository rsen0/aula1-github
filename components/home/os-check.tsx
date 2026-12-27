"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function OsCheck() {
  const info = useSyncExternalStore(subscribe, () => window.osCheck, () => null);
  const details = {
    "Detected OS": info?.os,
    Browser: info?.browser,
    Device: info?.device,
    Language: info?.language,
    "Location (time zone)": info?.timeZone,
  };
  return (
    <dl className="mt-3 w-full max-w-sm rounded border border-current px-3 py-2 font-mono text-xs text-body">
      {Object.entries(details).map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-3 py-0.5">
          <dt>{label}</dt>
          <dd className="break-all font-medium text-ink">{value ?? "Checking…"}</dd>
        </div>
      ))}
    </dl>
  );
}
