import { CV_BUCKET } from "@/lib/supabase/admin";
import { adminDatabase } from "../../session";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const db = await adminDatabase();
  if (!db) return new Response("Admin sign-in required.", { status: 401 });
  const { id } = await params;
  const { data: row } = await db.from("job_applications")
    .select("cv_storage_path,cv_file_name").eq("id", id).maybeSingle();
  if (!row) return new Response("Application unavailable.", { status: 404 });
  const { data } = await db.storage.from(CV_BUCKET).download(row.cv_storage_path);
  if (!data) return new Response("CV unavailable.", { status: 502 });
  return new Response(data, { headers: {
    "Content-Type": "application/octet-stream",
    "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(row.cv_file_name).replaceAll("'", "%27")}`,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  } });
}
