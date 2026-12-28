"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { profileLink } from "@/lib/profile-link";
import { adminDatabase } from "./session";

export async function savedProfiles(search: string, page: number) {
  const db = await adminDatabase();
  if (!db || typeof search !== "string" || search.length > 200 ||
      !Number.isSafeInteger(page) || page < 0) return null;
  const query = db.from("visitor_profiles")
    .select("profile_key,visit_count", { count: "exact" })
    .order("last_visit", { ascending: false }).order("profile_key")
    .range(page * 10, page * 10 + 9);
  if (search.trim()) query.ilike("profile_key", "%" + search.trim().replace(/[\\%_]/g, "\\$&") + "%");
  const { data, count, error } = await query;
  return error ? null : { rows: data, count: count ?? 0 };
}

export async function profileVisits(key: string, exclude: string | null, page: number, filters?: { os: string; state: string; q: string }) {
  const db = await adminDatabase();
  if (!db || typeof key !== "string" || key.length > 1024 || !Number.isSafeInteger(page) || page < 0 ||
      (exclude !== null && !z.uuid().safeParse(exclude).success)) return null;
  const query = db.from("visitors").select("id,page_url,time_zone,operating_system,created_at,note", { count: "exact" })
    .eq("profile_key", key).order("created_at", { ascending: false }).order("id").range(page * 10, page * 10 + 9);
  if (filters?.os) query.eq("operating_system", filters.os);
  if (filters?.state) query.eq("is_read", filters.state === "Read");
  if (filters?.q) query.ilike("page_url", "%" + filters.q.replace(/[\\%_]/g, "\\$&") + "%");
  if (exclude) query.neq("id", exclude);
  const { data, count, error } = await query;
  return error ? null : { rows: data, count: count ?? 0 };
}

export async function saveVisitorNote(id: string, note: string, link: string) {
  const db = await adminDatabase();
  if (!db) return "Sign in again before saving.";
  if (!z.uuid().safeParse(id).success || typeof note !== "string" || note.length > 4000 || typeof link !== "string")
    return "Check your note and try again.";
  const profile = profileLink(link, note);
  if (profile === false) return "Enter a valid HTTP or HTTPS profile link.";
  const { error } = await db.from("visitors").update({
    note: note.trim(), profile_url: profile?.original ?? null, profile_key: profile?.key ?? null,
  }).eq("id", id).select("id").single();
  if (error) return "Could not save this note. Refresh and retry.";
  revalidatePath("/admin");
  return null;
}
