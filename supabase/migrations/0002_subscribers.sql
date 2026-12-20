-- Insights subscriptions. Apply after 0001_init.sql.
-- The service role key is the only credential that should write this table.
-- Do not place that key in NEXT_PUBLIC_ variables or client code.

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 200),
  source text not null default 'insights' check (source in ('footer', 'insights', 'article')),
  created_at timestamptz not null default now(),
  constraint newsletter_subscribers_email_key unique (email)
);

create index if not exists newsletter_subscribers_created_at_idx
  on public.newsletter_subscribers (created_at desc);

alter table public.newsletter_subscribers enable row level security;

-- No policies are created for anon or authenticated.
-- With RLS enabled and no policies, those roles cannot read or write.
-- The service role bypasses RLS and is used only by the subscribe route handler.
revoke all on table public.newsletter_subscribers from anon, authenticated;
