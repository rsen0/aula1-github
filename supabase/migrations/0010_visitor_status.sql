alter table public.visitors add column if not exists is_read boolean not null default false;
grant update (is_read) on public.visitors to service_role;
create index if not exists visitors_os_created_idx on public.visitors (operating_system, created_at desc, id);
create index if not exists visitors_read_created_idx on public.visitors (is_read, created_at desc, id);
notify pgrst, 'reload schema';
