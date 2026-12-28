"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { description } from "@/lib/job-descriptions";
import { getServiceClient } from "@/lib/supabase/admin";
import { statuses } from "./statuses";
import { adminDatabase, adminIds, cookieName } from "./session";

export async function login(form: FormData) {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const auth = getServiceClient()?.auth;
  if (!auth || !adminIds().length || !email || !password) redirect("/admin?failed=1");
  const { data, error } = await auth.signInWithPassword({ email, password });
  if (error || !data.session || !adminIds().includes(data.user.id)) redirect("/admin?failed=1");

  (await cookies()).set(cookieName, data.session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: Math.min(3600, data.session.expires_in),
  });
  redirect("/admin");
}

export async function saveDescription(form: FormData) {
  const db = await adminDatabase();
  if (!db) redirect("/admin");
  const parsed = description.safeParse({
    ...Object.fromEntries(form),
    is_visible: form.has("is_visible"),
    focus: String(form.get("focus") ?? "").split(/\r?\n/).map(line => line.trim()).filter(Boolean),
  });
  if (!parsed.success) return { error: "Complete every field and check the focus area limits." };
  const original = String(form.get("original") ?? "");
  const jobs = db.from("job_descriptions");
  const { error } = original
    ? await jobs.update(parsed.data).eq("title", original).select("title").single()
    : await jobs.insert(parsed.data);
  if (error) return { error: error.code === "23505" ? "This title already exists." : "Could not save. Check migration 0008 and try again." };
  revalidatePath("/admin");
  revalidatePath("/careers");
  return { message: parsed.data.is_visible ? "Published to Careers." : "Saved as hidden." };
}

export async function logout() {
  (await cookies()).set(cookieName, "", { path: "/admin", maxAge: 0 });
  redirect("/admin");
}

export async function updateStatus(form: FormData) {
  const db = await adminDatabase();
  if (!db) redirect("/admin");
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!statuses.includes(status)) redirect("/admin?save=failed");
  const { error } = await db.from("job_applications").update({ review_status: status })
    .eq("id", id).select("id").single();
  const params = new URLSearchParams({
    page: String(form.get("page")),
    status: String(form.get("filter") ?? ""),
    q: String(form.get("q")).slice(0, 100),
    save: error ? "failed" : "ok",
  });
  redirect("/admin?" + params);
}


export async function setVisitRead(id: string, read: boolean) {
  const db = await adminDatabase();
  if (!db || typeof read !== "boolean" || typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id)) return false;
  const { error } = await db.from("visitors").update({ is_read: read }).eq("id", id).select("id").single();
  return !error;
}
