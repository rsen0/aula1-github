import { z } from "zod";
import { clientKey, sameOrigin } from "@/lib/http";
import { staticPaths } from "@/lib/navigation";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { getServiceClient } from "@/lib/supabase/admin";

const visit = z.object({
  path: z.string().max(512).refine(path =>
    staticPaths.includes(path) || /^\/insights\/[a-z0-9-]+$/.test(path)),
  os: z.string().trim().min(1).max(64),
  browser: z.string().trim().min(1).max(120),
  device: z.enum(["Desktop", "Mobile", "Tablet", "Unknown"]),
  language: z.string().trim().min(1).max(64),
  timeZone: z.string().trim().min(1).max(100),
}).strict();

export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  if (!rateLimit("visits:" + clientKey(request), 90, 60000).ok) return new Response(null, { status: 429 });
  if (!request.headers.get("content-type")?.startsWith("application/json") ||
      Number(request.headers.get("content-length")) > 4096) return new Response(null, { status: 400 });
  const result = visit.safeParse(await request.json().catch(() => null));
  if (!result.success) return new Response(null, { status: 400 });
  const db = getServiceClient();
  if (!db) return new Response(null, { status: 503 });
  const { path, os, browser, device, language, timeZone } = result.data;
  const { error } = await db.from("visitors").insert({
    page_url: new URL(path, site.url).href,
    operating_system: os,
    browser, device, language,
    time_zone: timeZone,
  });
  if (error) console.error("Visitor insert failed", error.code);
  return new Response(null, { status: error ? 503 : 204 });
}
