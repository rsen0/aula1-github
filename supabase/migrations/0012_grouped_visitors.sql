-- Filter first, then paginate groups instead of individual visits.
create or replace function public.grouped_visitors(search_text text, os_filter text, read_filter boolean)
returns table (latest jsonb, visit_count bigint, new_count bigint, last_visit timestamptz, latest_id uuid)
language sql stable security invoker set search_path = '' as $$
  with ranked as (
    select v as visit,
           row_number() over (partition by coalesce(v.profile_key, v.id::text)
                              order by v.created_at desc, v.id) as seq,
           count(*) over g as total,
           count(*) filter (where not v.is_read) over g as unread
    from public.visitors v
    where (search_text = '' or strpos(lower(v.page_url), lower(search_text)) > 0)
      and (os_filter = '' or v.operating_system = os_filter)
      and (read_filter is null or v.is_read = read_filter)
    window g as (partition by coalesce(v.profile_key, v.id::text))
  )
  select to_jsonb(visit), total, unread, (visit).created_at, (visit).id
  from ranked where seq = 1;
$$;
revoke all on function public.grouped_visitors(text,text,boolean) from public, anon, authenticated;
grant execute on function public.grouped_visitors(text,text,boolean) to service_role;
notify pgrst, 'reload schema';
