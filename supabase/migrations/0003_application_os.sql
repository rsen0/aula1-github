alter table public.job_applications
  add column if not exists operating_system text;
