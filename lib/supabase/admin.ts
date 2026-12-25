import "server-only";
import { createClient } from "@supabase/supabase-js";

export function getServiceClient() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) {
    console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
    return null;
  }
  if (key.startsWith("sb_publishable_")) {
    console.error("SUPABASE_SERVICE_ROLE_KEY contains a publishable key. Use a Supabase secret or service_role key.");
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export const CV_BUCKET = "career-documents";
