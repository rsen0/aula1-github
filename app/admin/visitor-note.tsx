"use client";

import { useEffect, useState } from "react";
import { profileLink } from "@/lib/profile-link";
import { profileVisits, savedProfiles, saveVisitorNote } from "./visitor-actions";
import { button, input } from "./styles";

type Filters = { os: string; state: string; q: string };

function Matches({ profile, exclude = null, filters }: { filters?: Filters; profile: string; exclude?: string | null }) {
  const [page, setPage] = useState(0);
  const [result, setResult] = useState<Awaited<ReturnType<typeof profileVisits>>>();
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      profileVisits(profile, exclude, page, filters).then(data => {
        if (active) setResult(data);
      }).catch(() => { if (active) setResult(null); });
    }, 350);
    return () => { active = false; clearTimeout(timer); };
  }, [profile, exclude, page, filters]);

  function go(next: number) {
    setResult(undefined);
    setPage(next);
  }
  if (result === undefined) return <p role="status">Checking for matching visits...</p>;
  if (!result) return <p role="alert">Could not check matching visits.</p>;
  if (!result.count) return <p role="status">No other visits with this profile link.</p>;
  return <div className="grid gap-2">
    {exclude && <p role="status" className="text-signal">Already linked to {result.count} other {result.count === 1 ? "visit" : "visits"}. Saving keeps each note separate.</p>}
    <ul className="divide-y divide-line">
      {result.rows.map(row => <li key={row.id} className="grid gap-1 py-3 text-sm [overflow-wrap:anywhere]">
        <div className="flex flex-wrap gap-x-4">
          <strong className="text-ink">{row.time_zone}</strong>
          <span>{row.operating_system}</span>
          <time>{new Date(row.created_at).toISOString().slice(0,16).replace("T"," ")} UTC</time>
          {!exclude && <a className="text-accent underline" href={"/admin?table=visitors&view=visits&visit=" + row.id}>Manage visit</a>}
        </div>
        <a className="text-accent hover:underline" target="_blank" rel="noopener noreferrer" href={row.page_url}>{row.page_url}</a>
        {row.note && <p className="whitespace-pre-wrap">{row.note}</p>}
      </li>)}
    </ul>
    <div className="flex gap-4">
      {page > 0 && <button type="button" onClick={() => go(page-1)}>Previous visits</button>}
      {(page+1)*10 < result.count && <button type="button" onClick={() => go(page+1)}>More visits</button>}
    </div>
  </div>;
}

export function ProfileGroup({ profile, count, latest, zone, unread, filters }: { zone?: string; unread?: number; filters?: Filters; profile: string; count: number; latest: string }) {
  const [open, setOpen] = useState(false);
  return <details onToggle={event => setOpen(event.currentTarget.open)} className="rounded-lg border border-line bg-paper p-4">
    <summary className="cursor-pointer text-ink [overflow-wrap:anywhere]">
      {zone && <strong className="mr-3">{zone}</strong>}
      <a href={profile} target="_blank" rel="noopener noreferrer" className="text-accent underline">{profile}</a>
      <span className="ml-2 text-accent">{count} {count === 1 ? "visit" : "visits"}</span>
      {!!unread && <span className="ml-2 rounded-full bg-accent px-2 py-1 text-xs text-navy">{unread} new</span>}
      <span className="ml-2 text-xs text-muted">Latest {latest.slice(0,10)}</span>
    </summary>
    {open && <Matches profile={profile} filters={filters} />}
  </details>;
}

function SavedLinks({ choose }: { choose: (url: string) => void }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [result, setResult] = useState<Awaited<ReturnType<typeof savedProfiles>>>();
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      savedProfiles(search, page).then(data => {
        if (active) setResult(data);
      }).catch(() => { if (active) setResult(null); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [search, page]);

  function go(next: number) {
    setResult(undefined);
    setPage(next);
  }

  return <div className="mt-3 grid gap-2 rounded-lg border border-line p-3">
    <input type="search" className={input} placeholder="Search saved profile links" aria-label="Search saved profile links"
      maxLength={200} value={search} onKeyDown={e => { if (e.key === "Enter") e.preventDefault(); }}
      onChange={e => { setSearch(e.target.value); go(0); }} />
    {result === undefined ? <p>Loading links...</p> : !result ? <p role="alert">Could not load links.</p>
      : !result.count ? <p>{search ? "No matching links." : "No saved links yet."}</p> : <>
        <ul className="max-h-72 divide-y divide-line overflow-y-auto">
          {result.rows.map(row => <li key={row.profile_key} className="flex items-center gap-3 py-2">
            <a className="min-w-0 flex-1 text-accent underline [overflow-wrap:anywhere]" target="_blank"
              rel="noopener noreferrer" href={row.profile_key}>{row.profile_key}</a>
            <span className="text-xs">{row.visit_count} {row.visit_count === 1 ? "visit" : "visits"}</span>
            <button type="button" className="rounded border border-line-strong px-3 py-2 text-ink"
              onClick={() => choose(row.profile_key)}>Use link</button>
          </li>)}
        </ul>
        <div className="flex gap-4">
          {page > 0 && <button type="button" onClick={() => go(page-1)}>Previous</button>}
          <span>{page*10+1}–{page*10+result.rows.length} of {result.count}</span>
          {(page+1)*10 < result.count && <button type="button" onClick={() => go(page+1)}>Next</button>}
        </div>
      </>}
  </div>;
}

export function VisitorNote({ id, initialNote, initialLink }: { id: string; initialNote: string; initialLink: string }) {
  const [showLinks, setShowLinks] = useState(false);
  const [note, setNote] = useState(initialNote);
  const inferred = profileLink("", initialNote);
  const [link, setLink] = useState(inferred && inferred.original === initialLink ? "" : initialLink);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const profile = profileLink(link, note);
  return <form className="mb-5 grid gap-3 border-b border-line pb-5" onChange={() => setMessage("")}
    onSubmit={async event => {
      event.preventDefault();
      setBusy(true);
      try {
        setMessage(await saveVisitorNote(id, note, link) ?? "Note saved.");
      } catch {
        setMessage("Could not save your note. Please retry.");
      } finally {
        setBusy(false);
      }
    }}>
    <label className="grid gap-1">Private note
      <textarea className={input} rows={3} maxLength={4000} value={note} disabled={busy}
        placeholder="Write a note or paste a profile link" onChange={event => setNote(event.target.value)} />
    </label>
    <label className="grid gap-1">Profile link
      <input type="url" className={input} maxLength={1024} value={link} disabled={busy}
        placeholder="Uses the first link in your note unless you enter one here" onChange={event => setLink(event.target.value)} />
    </label>
    <div>
      <button type="button" className="text-accent underline" disabled={busy} aria-expanded={showLinks}
        onClick={() => setShowLinks(!showLinks)}>
        {showLinks ? "Hide saved links" : "Browse saved profile links"}
      </button>
      {showLinks && !busy && <SavedLinks choose={url => {
        setLink(url);
        setMessage("");
        setShowLinks(false);
      }} />}
    </div>
    {profile === false && <p role="alert">Enter a valid HTTP or HTTPS link.</p>}
    {profile && <>
      <a target="_blank" rel="noopener noreferrer" className="text-accent underline [overflow-wrap:anywhere]" href={profile.original}>{profile.original}</a>
      <Matches key={profile.key} profile={profile.key} exclude={id} />
    </>}
    <div className="flex items-center gap-3">
      <button disabled={busy || profile === false} className={button}>{busy ? "Saving..." : "Save note"}</button>
      <span role="status">{message}</span>
    </div>
  </form>;
}
