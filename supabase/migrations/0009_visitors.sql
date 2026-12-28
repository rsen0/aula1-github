create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  page_url text not null check (char_length(page_url) between 1 and 2048),
  operating_system text not null check (char_length(operating_system) between 1 and 64),
  browser text not null check (char_length(browser) between 1 and 120),
  device text not null check (device in ('Desktop', 'Mobile', 'Tablet', 'Unknown')),
  language text not null check (char_length(language) between 1 and 64),
  time_zone text not null check (char_length(time_zone) between 1 and 100),
  created_at timestamptz not null default now()
);

create index if not exists visitors_created_at_idx on public.visitors (created_at desc, id);
alter table public.visitors enable row level security;
revoke all on table public.visitors from anon, authenticated;
grant select, insert, delete on table public.visitors to service_role;
notify pgrst, 'reload schema';
