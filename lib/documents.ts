import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export const bucket = "company-documents";

export async function buttonVisibility(db: SupabaseClient): Promise<boolean | null> {
  const { data, error } = await db.from("document_settings").select("show_button").eq("id", 1).single();
  if (error?.code === "PGRST205") return null;
  if (error) throw new Error("Cannot read document settings");
  return data.show_button;
}
export const limit = 4 * 1024 * 1024;
export const validName = /^[a-f0-9-]{36}_[a-zA-Z0-9_-]{1,100}\.(pdf|zip|rar)$/;

export function documentType(bytes: Buffer, ext: string) {
  const magic = bytes.subarray(0, 8).toString("hex");
  if (ext === "pdf" && magic.startsWith("255044462d")) return "application/pdf";
  if (ext === "zip" && /^(504b0304|504b0506)/.test(magic)) return "application/zip";
  if (ext === "rar" && /^(526172211a0700|526172211a070100)/.test(magic)) return "application/vnd.rar";
  return null;
}

export async function listDocuments(db: SupabaseClient, folder: "published" | "drafts") {
  const files = [];
  for (let offset = 0; ; offset += 100) {
    const { data, error } = await db.storage.from(bucket).list(folder, {
      offset, limit: 100, sortBy: { column: "created_at", order: "desc" },
    });
    if (error) return null;
    for (const file of data) {
      if (validName.test(file.name)) files.push({
        name: file.name, size: Number(file.metadata?.size), published: folder === "published",
      });
    }
    if (data.length < 100) return files;
  }
}

export async function downloadDocument(db: SupabaseClient, folder: "published" | "drafts", name: string) {
  if (!validName.test(name)) return new Response("Invalid document", { status: 400 });
  const { data, error } = await db.storage.from(bucket).download(folder + "/" + name);
  if (error) return new Response("Document unavailable", { status: 404 });
  return new Response(data, { headers: {
    "Content-Type": "application/octet-stream",
    "Content-Disposition": 'attachment; filename="' + name.slice(37) + '"',
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
