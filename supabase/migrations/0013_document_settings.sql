create table if not exists public.document_settings (
  id smallint primary key check (id = 1),
  show_button boolean not null default true
);

alter table public.document_settings enable row level security;
revoke all on public.document_settings from anon, authenticated;
grant select, update (show_button) on public.document_settings to service_role;
insert into public.document_settings (id) values (1) on conflict (id) do nothing;
notify pgrst, 'reload schema';
