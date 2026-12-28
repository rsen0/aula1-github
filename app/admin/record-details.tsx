"use client";

import { useState } from "react";
import { VisitorNote } from "./visitor-note";
import { setVisitRead } from "./actions";

export function RecordDetails({ visit, summary, children }: {
  visit?: { id: string; read: boolean; note?: string; link: string };
  summary: React.ReactNode;
  children: React.ReactNode;
}) {
  const [opened, setOpened] = useState(false);
  const [read, setRead] = useState(visit?.read);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function change(next: boolean) {
    if (!visit || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      if (await setVisitRead(visit.id, next)) setRead(next);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="group min-w-0" onToggle={event => {
      if (event.currentTarget.open) setOpened(true);
      if (event.currentTarget.open && read === false) void change(true);
    }}>
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-2 p-4 hover:bg-sand md:grid-cols-[2fr_1.5fr_auto_auto] md:gap-5">
        {summary}
        {visit && <span className={"col-start-1 w-fit rounded-full px-3 py-1 text-xs md:col-start-1 " +
          (read ? "bg-sand-2 text-body" : "bg-accent text-navy")}>{read ? "Read" : "New"}</span>}
      </summary>
      {visit && <div className="flex flex-wrap items-center gap-3 px-5 pb-3">
        <button type="button" disabled={busy} className="text-accent underline" onClick={() => change(!read)}>
          {busy ? "Saving..." : read ? "Mark as new" : "Mark as read"}
        </button>
        {failed && <span role="alert">Could not update this visit. Please retry.</span>}
      </div>}
      {opened && visit && typeof visit.note === "string" && <div className="px-5">
        <VisitorNote id={visit.id} initialNote={visit.note} initialLink={visit.link} />
      </div>}
      {children}
    </details>
  );
}
