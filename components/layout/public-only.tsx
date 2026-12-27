"use client";

import { useSelectedLayoutSegment } from "next/navigation";

export function PublicOnly({ children }: { children: React.ReactNode }) {
  const segment = useSelectedLayoutSegment();
  return segment === "admin" ? null : children;
}
