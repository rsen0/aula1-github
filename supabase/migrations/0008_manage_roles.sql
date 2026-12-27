begin;

alter table public.job_descriptions
  add column if not exists category text check (category in ('technical', 'non-technical')),
  add column if not exists is_visible boolean not null default true;

update public.job_descriptions set category = case when title in (
  'Senior Blockchain Engineer', 'Smart Contract Engineer', 'Blockchain Infrastructure Engineer',
  'Backend Engineer', 'Security Research Engineer', 'DevOps and Infrastructure Engineer',
  'Technical Architect', 'General engineering interest'
) then 'technical' else 'non-technical' end
where category is null;

alter table public.job_descriptions alter column category set not null;

-- Preserve historical application titles when a role is hidden, renamed or removed.
alter table public.job_applications
  drop constraint if exists job_applications_position_interest_check,
  add constraint job_applications_position_interest_check
    check (char_length(btrim(position_interest)) between 1 and 120),
  add column if not exists operating_system text;

create or replace function public.check_visible_position() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform 1 from public.job_descriptions
    where title = new.position_interest and is_visible for share;
  if not found then
    raise exception 'Position unavailable' using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists check_visible_position on public.job_applications;
create trigger check_visible_position before insert or update of position_interest
on public.job_applications for each row execute function public.check_visible_position();

notify pgrst, 'reload schema';
commit;
