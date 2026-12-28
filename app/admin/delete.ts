"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { CV_BUCKET } from "@/lib/supabase/admin";
import { adminDatabase } from "./session";

const request = z.object({
  table: z.enum(["job_applications", "contact_messages", "partnership_inquiries", "newsletter_subscribers", "visitors", "job_descriptions"]),
  scope: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("visits"), items: z.array(z.object({
      id: z.uuid(),
      group: z.object({
        profile: z.string().min(1).max(1024), count: z.number().int().positive(),
        os: z.string().max(64), state: z.enum(["", "New", "Read"]), q: z.string().max(100),
      }).optional(),
    })).min(1).max(20) }),
    z.object({ kind: z.literal("selected"), ids: z.array(z.string()).min(1).max(1000) }),
    z.object({ kind: z.literal("all"), count: z.number().int().positive(), confirmation: z.literal("DELETE ALL") }),
  ]),
});

export async function deleteRecords(input: z.infer<typeof request>) {
  const db = await adminDatabase();
  if (!db) return "Sign in again before deleting records.";
  const parsed = request.safeParse(input);
  if (!parsed.success) return "Invalid deletion request.";
  const { table, scope } = parsed.data;
  const jobs = table === "job_descriptions";
  const applications = table === "job_applications";
  const key = jobs ? "title" : "id";
  const fields = applications ? "id,cv_storage_path" : key;
  const rows: { id: string; path?: string }[] = [];
  if (scope.kind === "selected") {
    const valid = jobs ? z.string().min(1).max(120) : z.uuid();
    if (scope.ids.some(id => !valid.safeParse(id).success)) return "Invalid selection.";
  }
  // Snapshot keys before deleting so new arrivals are never swept into later batches.
  if (scope.kind === "visits") {
    if (table !== "visitors") return "Invalid table.";
    for (const { id, group } of scope.items) {
      if (!group) {
        rows.push({ id });
        continue;
      }
      let loaded = 0;
      while (loaded < group.count) {
        const query = db.from("visitors").select("id", { count: "exact" })
          .eq("profile_key", group.profile).order("created_at", { ascending: false }).order("id")
          .range(loaded, loaded + 499);
        if (group.os) query.eq("operating_system", group.os);
        if (group.state) query.eq("is_read", group.state === "Read");
        if (group.q) query.ilike("page_url", "%" + group.q.replace(/[\\%_]/g, match => "\\" + match) + "%");
        const { data, count, error } = await query;
        if (error || count !== group.count || !data?.length || (!loaded && data[0].id !== id))
          return "Visits changed. Refresh and confirm your selection again.";
        rows.push(...data);
        loaded += data.length;
      }
    }
  }
  const expected = scope.kind === "visits" ? rows.length : scope.kind === "all" ? scope.count : scope.ids.length;
  while (rows.length < expected) {
    const query = db.from(table).select(fields, { count: "exact" }).order(key)
      .range(rows.length, rows.length + 499);
    if (scope.kind === "selected") query.in(key, scope.ids);
    const { data, count, error } = await query;
    if (error || count !== expected || !data?.length) return "Could not verify the records. Refresh the page and check your selection.";
    for (const row of data as unknown as Record<string, string>[]) {
      rows.push({ id: row[key], path: row.cv_storage_path });
    }
  }
  if (new Set(rows.map(row => row.id)).size !== expected) return "Records changed. Refresh and retry.";

  let deleted = 0;
  try {
    for (let i = 0; i < rows.length; i += 50) {
      const batch = rows.slice(i, i + 50);
      if (applications) {
        const paths = batch.map(row => row.path).filter((path): path is string => !!path);
        if (paths.length !== batch.length) return "Missing CV references. Check the application records.";
        const { error } = await db.storage.from(CV_BUCKET).remove(paths);
        if (error) return "CV cleanup failed. Some files may have been removed. Refresh and retry.";
      }
      const result = await db.from(table).delete({ count: "exact" }).in(key, batch.map(row => row.id));
      if (result.error || result.count !== batch.length) {
        return "Deletion incomplete. Refresh and check remaining records." + (applications ? " Some CVs may already be removed." : "");
      }
      deleted += batch.length;
    }
  } finally {
    revalidatePath("/admin");
    if (jobs) revalidatePath("/careers");
  }
  return "Permanently deleted " + deleted + (deleted === 1 ? " record." : " records.");
}
