import "server-only";
import { cookies } from "next/headers";
import { getServiceClient } from "@/lib/supabase/admin";

export const cookieName = "site-admin";

export function adminIds() {
  return (process.env.ADMIN_USER_IDS ?? "").split(",").map(id => id.trim()).filter(Boolean);
}

export async function adminDatabase() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !adminIds().length) return null;
  const db = getServiceClient();
  if (!db) return null;
  const { data, error } = await db.auth.getUser(token);
  return !error && data.user && adminIds().includes(data.user.id) ? db : null;
}
