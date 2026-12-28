"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function VisitorTracking() {
  const path = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (path === "/admin" || path.startsWith("/admin/")) {
      last.current = null;
      return;
    }
    if (last.current === path || !window.osCheck) return;
    last.current = path;
    void fetch("/api/visitors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...window.osCheck, path }),
      keepalive: true,
      referrerPolicy: "no-referrer",
    }).catch(() => {});
  }, [path]);

  return null;
}
