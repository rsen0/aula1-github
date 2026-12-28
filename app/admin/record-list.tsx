"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { deleteRecords } from "./delete";

type Table = Parameters<typeof deleteRecords>[0]["table"];
type Item = { id: string; label: string; group?: {
  profile: string; count: number; os: string; state: "" | "New" | "Read"; q: string;
} };

function recordCount(items: Item[]) {
  return items.reduce((sum, item) => sum + (item.group?.count ?? 1), 0);
}

export function RecordList({ children, table, title, items, total }: {
  children: ReactNode; table: Table; title: string; items: Item[]; total: number | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<string[]>([]);
  const [target, setTarget] = useState<Item[] | "all">([]);
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const checked = items.filter(item => selected.includes(item.id));
  const all = target === "all";
  const danger = "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-red-300 hover:bg-red-400/10 disabled:cursor-default disabled:opacity-40";

  function ask(records: Item[] | "all") {
    setTarget(records);
    setConfirmation("");
    dialog.current?.showModal();
  }

  async function remove() {
    if (busy || (all && (!total || confirmation !== "DELETE ALL"))) return;
    setBusy(true);
    try {
      const result = await deleteRecords({ table, scope: all
        ? { kind: "all", count: total!, confirmation: "DELETE ALL" }
        : target.some(item => item.group)
          ? { kind: "visits", items: target.map(({ id, group }) => ({ id, group })) }
          : { kind: "selected", ids: target.map(item => item.id) } });
      setMessage(result);
      select([]);
    } catch {
      setMessage("Deletion could not be confirmed. Refresh and check the remaining records.");
    } finally {
      dialog.current?.close();
      setBusy(false);
    }
  }

  return <div className="grid min-w-0 gap-3">
    <div className="flex flex-wrap items-center gap-2">
      {!!items.length && <>
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={checked.length === items.length}
            onChange={e => select(e.target.checked ? items.map(item => item.id) : [])} />
          Select page
        </label>
        <button className={danger} disabled={!checked.length || busy} onClick={() => ask(checked)}>
          Delete selected ({recordCount(checked)})
        </button>
      </>}
      {!!total && <button className={danger + " ml-auto"} disabled={busy} onClick={() => ask("all")}>
        <Trash2 size={16} /> Delete all ({total})
      </button>}
    </div>
    <p role="status" className="empty:hidden">{message}</p>
    {Children.map(children, (child, i) => {
      const item = items[i];
      if (!item) return child;
      return <div className="min-w-0 rounded-xl border border-line bg-paper" key={item.id}>
        <div className="flex items-center justify-between border-b border-line px-4">
          <label className="flex min-h-11 items-center gap-2">
            <input type="checkbox" aria-label={"Select " + item.label} checked={selected.includes(item.id)}
              onChange={e => select(e.target.checked ? [...selected, item.id] : selected.filter(id => id !== item.id))} />
            Select
          </label>
          <button className={danger} disabled={busy} aria-label={"Delete " + item.label} onClick={() => ask([item])}>
            <Trash2 size={16} /> {item.group ? "Delete group (" + item.group.count + ")" : "Delete"}
          </button>
        </div>
        {child}
      </div>;
    })}
    <dialog ref={dialog} aria-labelledby="delete-title" onCancel={e => { if (busy) e.preventDefault(); }}
      className="fixed inset-0 m-auto w-[min(92vw,30rem)] rounded-2xl border border-line bg-paper p-6 text-body backdrop:bg-black/70">
      <h2 id="delete-title" className="text-xl text-ink">Permanently delete {all ? total : recordCount(target)} from {title}?</h2>
      {all ? <p className="my-4 text-red-300">This includes every page and ignores all filters.</p>
        : <ul className="my-4 max-h-40 overflow-auto break-words">{target.map(item => <li key={item.id}>{item.label}</li>)}</ul>}
      {!all && target.some(item => item.group) && <p className="mb-3 text-signal">Only visits matching the current filters in the selected rows will be deleted, including their notes.</p>}
      <p>This cannot be undone. {table === "job_applications" && "Uploaded CVs will also be deleted."}
        {table === "job_descriptions" && "These roles will disappear from Careers. Existing applications will remain."}</p>
      {all && <label className="mt-4 grid gap-2">Type DELETE ALL to confirm
        <input className="rounded border border-line-strong bg-navy p-3" autoComplete="off" value={confirmation} onChange={e => setConfirmation(e.target.value)} />
      </label>}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button disabled={busy} className="cursor-pointer p-3" onClick={() => dialog.current?.close()}>Cancel</button>
        <button disabled={busy || (all && confirmation !== "DELETE ALL")} className="cursor-pointer rounded-lg bg-red-700 p-3 text-white disabled:opacity-40" onClick={remove}>
          {busy ? "Deleting..." : "Delete permanently"}
        </button>
      </div>
    </dialog>
  </div>;
}
