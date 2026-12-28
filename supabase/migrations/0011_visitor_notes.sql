alter table public.visitors
  add column if not exists note text not null default '' check (char_length(note) <= 4000),
  add column if not exists profile_url text check (char_length(profile_url) <= 1024 and profile_url ~ '^https?://'),
  add column if not exists profile_key text check (char_length(profile_key) <= 1024);

grant update (note, profile_url, profile_key) on public.visitors to service_role;
create index if not exists visitors_profile_idx on public.visitors (profile_key, created_at desc)
  where profile_key is not null;

create or replace view public.visitor_profiles with (security_invoker = true) as
select profile_key, count(*) as visit_count, max(created_at) as last_visit
from public.visitors where profile_key is not null
group by profile_key;
revoke all on public.visitor_profiles from public, anon, authenticated;
grant select on public.visitor_profiles to service_role;
notify pgrst, 'reload schema';
