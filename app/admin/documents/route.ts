import { revalidatePath } from "next/cache";
import { adminDatabase } from "../session";
import { sameOrigin } from "@/lib/http";
import { bucket, documentType, downloadDocument, limit, validName } from "@/lib/documents";

export async function GET(request: Request) {
  const db = await adminDatabase();
  if (!db) return new Response(null, { status: 401 });
  return downloadDocument(db, "drafts", new URL(request.url).searchParams.get("file") ?? "");
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const db = await adminDatabase();
  if (!db) return new Response("Sign in again.", { status: 401 });
  if (Number(request.headers.get("content-length")) > limit + 65536) {
    return new Response("Maximum size is 4 MB.", { status: 413 });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return new Response("Invalid request.", { status: 400 });
  const storage = db.storage.from(bucket);
  const action = form.get("action");
  if (action === "show-button" || action === "hide-button") {
    const { error } = await db.from("document_settings").update({ show_button: action === "show-button" })
      .eq("id", 1).select("id").single();
    if (error) return new Response("Could not save button visibility.", { status: 503 });
  } else if (action === "upload") {
    const file = form.get("file");
    if (!(file instanceof File) || !file.size || file.size > limit)
      return new Response("Choose a file up to 4 MB.", { status: 400 });
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const bytes = Buffer.from(await file.arrayBuffer());
    const contentType = documentType(bytes, ext);
    if (!contentType) return new Response("File contents must match the PDF, ZIP or RAR extension.", { status: 400 });
    const title = String(form.get("title") || file.name.replace(/\.[^.]*$/, ""))
      .normalize("NFKD").replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0,100) || "document";
    const path = "drafts/" + crypto.randomUUID() + "_" + title + "." + ext;
    const { error } = await storage.upload(path, bytes, { contentType, cacheControl: "0" });
    if (error) return new Response("Upload failed. Check Supabase storage.", { status: 502 });
  } else {
    const name = String(form.get("name"));
    if (!validName.test(name) || (action !== "publish" && action !== "hide"))
      return new Response("Invalid document action.", { status: 400 });
    const [from, to] = action === "publish" ? ["drafts/", "published/"] : ["published/", "drafts/"];
    const { error } = await storage.move(from + name, to + name);
    if (error) return new Response("Could not move this document. Refresh and retry.", { status: 502 });
  }
  revalidatePath("/");
  revalidatePath("/admin");
  return new Response(null, { status: 204 });
}
