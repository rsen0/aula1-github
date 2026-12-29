import { getServiceClient } from "@/lib/supabase/admin";
import { downloadDocument, listDocuments } from "@/lib/documents";

export async function GET(request: Request) {
  const db = getServiceClient();
  if (!db) return new Response(null, { status: 503 });
  const requested = new URL(request.url).searchParams.get("file");
  if (requested !== null) return downloadDocument(db, "published", requested);
  const files = await listDocuments(db, "published");
  if (!files) return new Response(null, { status: 503 });
  if (!files.length) return new Response("No published document.", { status: 404 });
  return downloadDocument(db, "published", files[0].name);
}
