alter table public.job_applications
  add column if not exists review_status text not null default 'New'
  check (review_status in ('New', 'Reviewing', 'Interview', 'Hired', 'Declined'));
