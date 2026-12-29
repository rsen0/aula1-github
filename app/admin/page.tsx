import { DocumentLink } from "@/components/ui/document-link";
import { buttonVisibility, listDocuments } from "@/lib/documents";
import { DocumentForm } from "./document-form";
﻿import { JobEditor } from "./job-editor";
import { input, button } from "./styles";
import { BriefcaseBusiness, Mail, Handshake, Users, FileText, Globe, FolderOpen, ChevronDown, Inbox } from "lucide-react";
import { Suspense } from "react";
import { adminDatabase, adminIds } from "./session";
import { login, logout, updateStatus } from "./actions";
import { loadDescriptions } from "@/lib/job-descriptions";
import { statuses } from "./statuses";
import { RecordDetails } from "./record-details";
import { ProfileGroup } from "./visitor-note";
import { RecordList } from "./record-list";

export const metadata = { title: "Site administration", robots: { index: false, follow: false } };

const tables = [
  { title: "Applications", name: "job_applications", searchField: "email", category: "position_interest" },
  { title: "Messages", name: "contact_messages", searchField: "work_email", category: "inquiry_category" },
  { title: "Partnerships", name: "partnership_inquiries", searchField: "work_email", category: "collaboration_area" },
  { title: "Subscribers", name: "newsletter_subscribers", searchField: "email", category: "source" },
  { title: "Visitors", name: "visitors", searchField: "page_url", category: "browser" },
] as const;
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function Page(props: Props) {
  return (
    <section className="admin-dashboard mx-auto max-w-6xl px-5 py-8 text-sm text-body">
      <Suspense fallback={<p>Checking access…</p>}><Dashboard {...props} /></Suspense>
    </section>
  );
}

async function Dashboard({ searchParams }: Props) {
  const params = await searchParams;
  const db = await adminDatabase();
  if (!db) return (
    <form action={login} className="mx-auto grid max-w-sm gap-5 rounded-2xl border border-line bg-paper p-7">
      <h1 className="text-2xl text-ink">OrionTrustLabs admin</h1>
      {!adminIds().length ? <p>Admin access has not been configured.</p> : <>
        <label className="grid gap-2">Email<input className={input} name="email" type="email" autoComplete="username" required /></label>
        <label className="grid gap-2">Password<input className={input} name="password" type="password" autoComplete="current-password" required /></label>
        {params.failed && <p role="alert">Sign-in failed. Check your credentials and admin access.</p>}
        <button className={button}>Sign in</button>
      </>}
    </form>
  );

  const table = tables.find(t => t.name === params.table) ?? tables[0];
  const jobs = params.table === "jobs";
  const documents = params.table === "documents";
  const icons = [BriefcaseBusiness, Mail, Handshake, Users, Globe, FileText, FolderOpen];
  const totals = await Promise.all(tables.map(t => db.from(t.name).select("id", { count: "exact", head: true })));
  const navigation = <>
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-medium tracking-widest text-accent uppercase">OrionTrustLabs · Admin</p>
        <h1 className="mt-2 text-3xl font-medium text-ink">{documents ? "Documents" : jobs ? "Job descriptions" : table.title}</h1>
      </div>
      <form action={logout}><button className="min-h-11 cursor-pointer rounded-lg border border-line-strong px-4 whitespace-nowrap hover:bg-sand">Sign out</button></form>
    </div>
    <nav aria-label="Admin sections" className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...tables, {title:"Job descriptions", name:"jobs"}, {title:"Documents", name:"documents"}].map((item, index) => {
        const Icon = icons[index];
        return <a key={item.name} href={"/admin?table=" + item.name}
          aria-current={item.name === (documents ? "documents" : jobs ? "jobs" : table.name) ? "page" : undefined}
          className="flex items-center gap-2 rounded-xl border border-line bg-paper p-3 hover:border-accent aria-current:border-accent aria-current:bg-sand-2 aria-current:text-ink lg:last:col-span-1">
          <Icon aria-hidden size={17} className="shrink-0 text-accent" />
          {item.title}
          {totals[index] && <span className="ml-auto rounded-md bg-navy px-2 py-1 text-xs tabular-nums">{totals[index].count ?? "—"}</span>}
        </a>;
      })}
    </nav>
  </>;

  if (documents) {
    const [drafts, published, visible] = await Promise.all([
      listDocuments(db, "drafts"), listDocuments(db, "published"), buttonVisibility(db).catch(() => null),
    ]);
    return <div className="grid min-w-0 gap-6">
      {navigation}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-paper p-5">
        <div className="grid gap-2">
          <h2 className="text-lg text-ink">Homepage Documentation button</h2>
          {visible === null ? <p role="alert">Check Supabase and apply 0013_document_settings.sql to enable this control.</p> :
            <p className="text-accent">{!visible ? "Hidden" : published?.length ? "Visible" : "Enabled when a document is published"}</p>}
          <p>Hiding the button keeps direct downloads available. Unpublish a file to disable its public link.</p>
        </div>
        {visible !== null && <DocumentForm visible={visible} />}
      </section>
      <DocumentForm />
      <a className="text-accent underline" href="/" target="_blank" rel="noopener">View homepage</a>
      {[drafts, published].map((files, index) => (
        <section key={index} className="grid min-w-0 gap-3">
          <h2 className="text-xl text-ink">{index ? "Published" : "Private drafts"}</h2>
          {!files ? <p role="alert">Could not load the company-documents bucket.</p> :
            !files.length ? <p>No documents here yet.</p> : files.map(file => (
              <div key={file.name} className="flex min-w-0 flex-col gap-4 rounded-xl border border-line p-4 md:flex-row md:items-center">
                <DocumentLink {...file} />
                <DocumentForm name={file.name} published={file.published} />
              </div>
            ))}
        </section>
      ))}
    </div>;
  }

  if (jobs) {
    const { roles, available } = await loadDescriptions(db, true);
    const search = typeof params.role === "string" ? params.role.trim() : "";
    const matches = roles.filter(role => role.title.toLowerCase().includes(search.toLowerCase()));
    return <div className="grid min-w-0 gap-5">
      {navigation}
      <form action="/admin" className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="table" value="jobs" />
        <input type="search" aria-label="Find a role" className={input + " min-w-0 max-w-xs flex-1"} name="role" placeholder="Find a role" defaultValue={search} />
        <button className={button}>Search</button>
        {search && <a className="text-accent" href="/admin?table=jobs">Clear</a>}
        <a href="/careers" target="_blank" rel="noopener" className="ml-auto text-accent underline">View careers ↗</a>
      </form>
      {available ? <JobEditor available /> : <p role="alert" className="rounded-lg bg-sand p-4 text-signal">Read-only preview. Check Supabase and apply 0008_manage_roles.sql to enable editing.</p>}
      <p>{matches.length} of {roles.length} roles. {roles.filter(role => role.is_visible).length} visible on Careers.</p>
      <RecordList table="job_descriptions" title="Job descriptions" total={available ? roles.length : null}
        items={available ? matches.map(role => ({ id: role.title, label: role.title })) : []}>
        {matches.map(role => <JobEditor key={role.title} role={role} available={available} />)}
      </RecordList>
    </div>;
  }
  const page = Math.min(100000, Math.max(1, Math.floor(Number(params.page)) || 1));
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const visitors = table.name === "visitors";
  const profiles = visitors && params.view === "profiles";
  const individual = visitors && params.view === "visits";
  const visitId = individual && typeof params.visit === "string" && /^[a-f0-9-]{36}$/i.test(params.visit) ? params.visit : "";
  const grouped = visitors && !profiles && !individual;
  const visitorTabs = visitors && <nav aria-label="Visitor views" className="flex gap-5">
    <a className="aria-current:text-accent aria-current:underline" aria-current={grouped ? "page" : undefined} href="/admin?table=visitors">Grouped visits</a>
    <a className="aria-current:text-accent aria-current:underline" aria-current={individual ? "page" : undefined} href="/admin?table=visitors&view=visits">Page views</a>
    <a className="aria-current:text-accent aria-current:underline" aria-current={profiles ? "page" : undefined} href="/admin?table=visitors&view=profiles">Profiles</a>
  </nav>;
  if (profiles) {
    const offset = (page - 1) * 20;
    const { data, count, error } = await db.from("visitor_profiles").select("*", { count: "exact" })
      .order("last_visit", { ascending: false }).order("profile_key").range(offset, offset + 19);
    const url = "/admin?table=visitors&view=profiles&page=";
    return <div className="grid min-w-0 gap-4">
      {navigation}
      {visitorTabs}
      <p>Visits grouped by the profile links you saved. Expand a link to see its notes and page views.</p>
      {error ? <p role="alert">Check Supabase and apply 0011_visitor_notes.sql to enable profiles.</p>
        : !data.length ? <p>No linked visits yet. Open a page view to save a profile link.</p>
        : data.map(row => <ProfileGroup key={row.profile_key} profile={row.profile_key} count={row.visit_count} latest={row.last_visit} />)}
      <nav className="flex gap-4 text-accent">
        {page > 1 && <a href={url + (page-1)}>Previous</a>}
        {(count ?? 0) > offset + 20 && <a href={url + (page+1)}>Next</a>}
      </nav>
    </div>;
  }
  const searchLabel = visitors ? "Search by page URL" : "Search by email";
  const systems = ["Windows", "macOS", "Linux", "Android", "iOS", "iPadOS", "ChromeOS", "Windows Phone", "Unknown"];
  const os = visitors && typeof params.os === "string" && systems.includes(params.os) ? params.os : "";
  const state = visitors && (params.state === "New" || params.state === "Read") ? params.state : "";
  const size = 20;
  const status = table === tables[0] && typeof params.status === "string" && statuses.includes(params.status) ? params.status : "";
  const offset = (page - 1) * size;
  const query = db.from(table.name).select("*", { count: "exact" })
    .order("created_at", { ascending: false }).order("id").range(offset, offset + size - 1);
  if (q) query.ilike(table.searchField, "%" + q.replace(/[\\%_]/g, "\\$&") + "%");
  if (status) query.eq("review_status", status);
  if (os) query.eq("operating_system", os);
  if (state) query.eq("is_read", state === "Read");
  if (visitId) query.eq("id", visitId);
  const groups = grouped ? await db.rpc("grouped_visitors", {
    search_text: q, os_filter: os, read_filter: state ? state === "Read" : null,
  }, { count: "exact" }).order("last_visit", { ascending: false }).order("latest_id").range(offset, offset + size - 1) : null;
  const groupedReady = !!groups && !groups.error;
  const { data, count, error } = groupedReady ? {
    data: (groups.data as {latest: Record<string, string>; visit_count: number; new_count: number}[])
      .map(group => ({ ...group.latest, visit_count: group.visit_count, new_count: group.new_count })),
    count: groups.count, error: null,
  } : await query;
  const href = (n: number, filter = status, search = q, system = os, review: string = state) => "/admin?" + new URLSearchParams({ table: table.name, view: individual ? "visits" : "", q: search, status: filter, os: system, state: review, page: String(n) });
  return (
    <div className="grid min-w-0 gap-6">
      {navigation}
      {visitorTabs}
      {visitId && <a className="text-accent underline" href="/admin?table=visitors">Back to grouped visits</a>}
      {visitors && data?.some(row => !("note" in row)) && <p role="alert">Apply 0011_visitor_notes.sql to enable notes and profile links.</p>}
      {grouped && <p>{groupedReady
        ? "Visits with the same saved profile link share one row. Unlinked visits appear individually. Expand a group and choose Manage visit to edit or delete a single visit."
        : "Showing individual visits. Apply 0012_grouped_visitors.sql to enable grouping."}</p>}
      {visitors && <>
        {[{ label: "All operating systems", values: systems, active: os, system: true },
          { label: "All visits", values: ["New", "Read"], active: state, system: false }].map(group => (
          <nav key={group.label} aria-label={group.system ? "Operating system" : "Read status"} className="flex flex-wrap gap-2">
            {["", ...group.values].map(value => (
              <a key={value} href={group.system ? href(1, status, q, value) : href(1, status, q, os, value)}
                aria-current={group.active === value ? "true" : undefined}
                className="rounded-full border border-line-strong px-4 py-2 hover:border-accent aria-current:bg-accent aria-current:text-navy">
                {value || group.label}
              </a>
            ))}
          </nav>
        ))}
        {(data?.some(row => typeof row.is_read !== "boolean") || error?.code === "42703") &&
          <p role="alert">Apply 0010_visitor_status.sql to enable New and Read status.</p>}
      </>}
      {table === tables[0] && <nav aria-label="Filter by review status" className="flex flex-wrap gap-2">
        {["", ...statuses].map(value => <a key={value} href={href(1, value)}
          aria-current={status === value ? "true" : undefined}
          className="rounded-full border border-line-strong px-4 py-2 hover:border-accent aria-current:bg-accent aria-current:text-navy">
          {value || "All statuses"}
        </a>)}
      </nav>}
      <form action="/admin" className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="table" value={table.name} />
        {individual && <input type="hidden" name="view" value="visits" />}
        <input type="hidden" name="os" value={os} />
        <input type="hidden" name="state" value={state} />
        <input type="hidden" name="status" value={status} />
        <input className={input + " min-w-0 max-w-xs flex-1"} type="search" name="q" defaultValue={q} maxLength={100} aria-label={searchLabel} placeholder={searchLabel} />
        <button className={button}>Search</button>
        {q && <a className="px-2 text-accent" href={href(1,status,"")}>Clear</a>}
      </form>
      {params.save && <p role="status">{params.save === "ok" ? "Review status saved." : "Could not save status. Refresh and try again."}</p>}
      {error ? <p role="alert">Could not load {table.title}. Check the Supabase connection and migrations.</p> :
        <RecordList key={table.name} table={table.name} title={table.title} total={visitId ? null : totals[tables.indexOf(table)].count}
          items={groupedReady ? (data ?? []).map(row => ({
            id: row.id,
            label: row.profile_key ? row.profile_key + " (" + row.visit_count + " visits)" : row.time_zone + " ? " + row.page_url + " ? " + row.created_at,
            group: row.profile_key ? { profile: row.profile_key, count: row.visit_count, os, state, q } : undefined,
          })) : (data ?? []).map(row => ({ id: row.id, label: [row.full_name, row[table.searchField], row[table.category], row.created_at].filter(Boolean).join(" · ") }))}>
        {!data?.length ? <div className="rounded-xl border border-dashed border-line-strong p-10 text-center">
          <Inbox aria-hidden className="mx-auto mb-3 text-accent" />
          <p className="text-lg text-ink">{q ? "No matching records" : "No records on this page"}</p>
          <p className="mt-2">{q ? "Try a shorter search or clear the search." : "New records appear here, newest first."}</p>
        </div> :
          data.map(row => groupedReady && row.profile_key ? (
            <ProfileGroup key={row.profile_key} profile={row.profile_key} count={row.visit_count}
              latest={row.created_at} zone={row.time_zone} unread={row.new_count}
              filters={{ os, state, q }} />
          ) : (
            <RecordDetails key={row.id}
              visit={visitors && typeof row.is_read === "boolean" ? { id: row.id, read: row.is_read, note: row.note, link: row.profile_url ?? "" } : undefined}
              summary={<>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <strong className="block text-base text-ink">
                    {visitors ? <><span className="sr-only">Time zone: </span>{row.time_zone || "Unknown time zone"}</> : row.full_name}
                  </strong>
                  {visitors && <span className="block text-accent">{row.operating_system} / {row.device}</span>}
                  {row[table.searchField]}
                  {visitors && (row.note || row.profile_url) && <span className="mt-1 block truncate text-signal">{row.profile_url || row.note}</span>}
                </span>
                <span className="col-start-1 md:col-auto">{row[table.category]}{row.review_status && <span className="mt-1 block w-fit rounded bg-sand-2 px-2 py-1 text-xs text-signal">{row.review_status}</span>}</span>
                <span className="col-start-1 text-xs md:col-auto">
                  {table === tables[0] && <span className="mb-1 block text-sm text-accent">OS: {row.operating_system || "Not recorded"}</span>}
                  <time className="text-muted" dateTime={row.created_at}>{new Date(row.created_at).toISOString().slice(0,16).replace("T"," ")} UTC</time>
                </span>
                <ChevronDown aria-hidden className="col-start-2 row-start-1 text-accent group-open:rotate-180 md:col-auto md:row-auto" size={18} />
              </>}>
              <div className="border-t border-line bg-navy/50 p-5">
                <dl className="grid gap-4 sm:grid-cols-2">
                  {Object.entries(row).filter(([key,value]) => value != null && !["cv_storage_path","id","created_at","review_status","is_read","note","profile_url","profile_key","visit_count","new_count"].includes(key)).map(([key,value]) =>
                    <div className={String(value).length > 80 ? "sm:col-span-2" : ""} key={key}>
                      <dt className="mb-1 text-xs text-muted capitalize">{key.replaceAll("_"," ")}</dt>
                      <dd className="whitespace-pre-wrap text-ink [overflow-wrap:anywhere]">{String(value)}</dd>
                    </div>)}
                </dl>
                {visitors ? <a href={row.page_url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-accent underline">Open page</a> : <a className="mt-5 inline-block text-accent underline" href={"mailto:" + encodeURIComponent(row[table.searchField]).replace("%40","@")}>Reply by email</a>}
                    {table === tables[0] && <>
                      <a className="my-4 block text-accent underline" download href={"/admin/cv/" + row.id}>Download CV</a>
                      {row.review_status && <form action={updateStatus} className="flex max-w-md flex-wrap items-center gap-2">
                        <input type="hidden" name="id" value={row.id} />
                        <input type="hidden" name="page" value={page} />
                        <input type="hidden" name="q" value={q} />
                        <input type="hidden" name="filter" value={status} />
                        <select aria-label="Review status" name="status" defaultValue={row.review_status} className={input + " flex-1"}>
                          {statuses.map(s => <option key={s}>{s}</option>)}
                        </select>
                        <button className={button}>Save status</button>
                      </form>}
                    </>}
              </div>
            </RecordDetails>
          ))}
        </RecordList>}
      <div className="flex gap-5">
        {page > 1 && <a href={href(page-1)} className="text-accent">Previous</a>}
        <span>Page {page} · {count ?? 0} results</span>
        {(count ?? 0) > offset + size && <a href={href(page+1)} className="text-accent">Next</a>}
      </div>
    </div>
  );
}

