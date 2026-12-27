"use client";

import { useState } from "react";
import type { ManagedRole } from "@/lib/careers";
import { saveDescription } from "./actions";
import { input, button } from "./styles";

export function JobEditor({ role, available }: { role?: ManagedRole; available: boolean }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <details className="rounded-xl border border-line bg-paper p-5">
      <summary className="cursor-pointer text-base text-ink">
        {role ? <>
          {role.title}
          <span className="ml-3 inline-block rounded-full bg-sand-2 px-3 py-1 text-xs text-body">
            {role.category === "technical" ? "Technical" : "Non-technical"}
          </span>
          <span className={role.is_visible ? "ml-3 text-sm text-emerald-300" : "ml-3 text-sm text-signal"}>
            {role.is_visible ? "Visible" : "Hidden"}
          </span>
          <span className="mt-1 block text-sm text-body">{role.summary}</span>
        </> : <strong className="text-accent">+ Add job description</strong>}
      </summary>
      <form onChange={() => setMessage("")} onSubmit={async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        setBusy(true);
        setMessage("");
        try {
          const result = await saveDescription(data);
          if (!role && result.message) form.reset();
          setMessage(result.error ?? result.message);
        } catch {
          setMessage("Could not save. Check your connection and try again.");
        } finally {
          setBusy(false);
        }
      }}>
        {role && <input type="hidden" name="original" value={role.title} />}
        <fieldset disabled={!available || busy} className="mt-5 grid gap-4 disabled:opacity-60">
          <label className="grid gap-2">Job title<input className={input} name="title" defaultValue={role?.title} maxLength={120} required /></label>
          <label className="grid gap-2">Category
            <select className={input} name="category" defaultValue={role?.category ?? "technical"}>
              <option value="technical">Technical</option>
              <option value="non-technical">Non-technical</option>
            </select>
          </label>
          <label className="flex items-center gap-3 text-ink">
            <input type="checkbox" name="is_visible" defaultChecked={role?.is_visible ?? false} />
            Show on the careers page and application form
          </label>
          <label className="grid gap-2">Summary<textarea className={input} name="summary" defaultValue={role?.summary} maxLength={500} required /></label>
          <label className="grid gap-2">Description<textarea className={input} rows={5} name="work" defaultValue={role?.work} maxLength={5000} required /></label>
          <label className="grid gap-2">Focus areas (one per line, up to 12 lines of 500 characters each)<textarea className={input} rows={5} name="focus" defaultValue={role?.focus.join("\n")} required /></label>
          <label className="grid gap-2">Background<textarea className={input} rows={3} name="background" defaultValue={role?.background} maxLength={3000} required /></label>
          <button className={button + " justify-self-start"}>{busy ? "Saving..." : role ? "Save changes" : "Create role"}</button>
        </fieldset>
        <p role="status" className="mt-2 text-accent">{message}</p>
      </form>
    </details>
  );
}
