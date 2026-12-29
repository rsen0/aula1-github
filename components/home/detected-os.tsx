"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function DetectedOs() {
  const os = useSyncExternalStore(subscribe, () => window.osCheck?.os ?? "Unknown", () => null);
  return os ? <span className="text-xs font-normal text-accent">Your OS: {os}</span> : null;
}
