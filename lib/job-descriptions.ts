import "server-only";
import { z } from "zod";
import { careerRoles, type ManagedRole } from "@/lib/careers";
import { engineeringAreas } from "@/lib/site";
import { getServiceClient } from "@/lib/supabase/admin";

export const description = z.object({
  title: z.string().trim().min(1).max(120),
  category: z.enum(["technical", "non-technical"]),
  is_visible: z.boolean(),
  summary: z.string().trim().min(1).max(500),
  work: z.string().trim().min(1).max(5000),
  focus: z.array(z.string().trim().min(1).max(500)).min(1).max(12),
  background: z.string().trim().min(1).max(3000),
});

export async function loadDescriptions(db = getServiceClient(), includeHidden = false) {
  const roles: ManagedRole[] = [];
  if (!db) return { available: false, roles };
  // Older installations can still serve existing rows until migration 0008 runs.
  const result = await db.from("job_descriptions").select("*").order("title")
    .abortSignal(AbortSignal.timeout(5000));
  let available = !result.error;
  for (const row of result.data ?? []) {
    if (!("is_visible" in row) || !("category" in row)) available = false;
    if (!includeHidden && row.is_visible === false) continue;
    const parsed = description.safeParse({
      category: engineeringAreas.some(title => title === row.title) ? "technical" : "non-technical",
      is_visible: true,
      ...row,
    });
    if (!parsed.success) continue;
    const role = parsed.data;
    const original = careerRoles.find(item => item.title === role.title);
    roles.push({ ...role, figure: original?.figure ?? (role.category === "technical" ? "record" : "operations") });
  }
  const order = new Map<string, number>(careerRoles.map((item, index) => [item.title, index]));
  roles.sort((a, b) => a.category === b.category
    ? (order.get(a.title) ?? Infinity) - (order.get(b.title) ?? Infinity)
    : a.category === "technical" ? -1 : 1);
  return { available, roles };
}
