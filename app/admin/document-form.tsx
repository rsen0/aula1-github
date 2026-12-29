"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { button, input } from "./styles";

export function DocumentForm({ name, published, visible }: { name?: string; published?: boolean; visible?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const visibility = visible !== undefined;
  const action = visibility ? (visible ? "hide-button" : "show-button") : !name ? "upload" : published ? "hide" : "publish";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    const file = body.get("file");
    if (file instanceof File && file.size > 4194304) return setMessage("Maximum size is 4 MB.");
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/admin/documents", { method: "POST", body });
      if (response.status !== 204) {
        setMessage(response.status === 413 ? "Maximum size is 4 MB." : (await response.text()).slice(0,150) || "Could not save.");
        return;
      }
      form.reset();
      if (action === "upload") setMessage("Uploaded as a draft. Review the file before publishing.");
      router.refresh();
    } catch {
      setMessage("Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return <form onSubmit={submit} className={action === "upload" ? "grid gap-4 rounded-xl border border-line bg-paper p-5" : ""}>
    <input type="hidden" name="action" value={action} />
    {visibility ? null : name ? <input type="hidden" name="name" value={name} /> : <>
      <label className="grid gap-2">Document name (optional)
        <input name="title" className={input} maxLength={100} placeholder="Company overview" />
      </label>
      <label className="grid gap-2">PDF, ZIP or RAR up to 4 MB
        <input className={input} type="file" name="file" accept=".pdf,.zip,.rar" required />
      </label>
    </>}
    <button className={name ? input + " cursor-pointer" : button + " justify-self-start"} disabled={busy}>
      {busy ? "Saving..." : visibility ? (visible ? "Hide button" : "Show button") : !name ? "Upload draft" : published ? "Unpublish" : "Publish"}
    </button>
    <p role="status" className="empty:hidden">{message}</p>
  </form>;
}
