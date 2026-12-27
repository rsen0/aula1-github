-- Only server-side requests authenticated by the admin dashboard use this role.
grant delete on table public.job_applications, public.contact_messages,
  public.partnership_inquiries, public.newsletter_subscribers,
  public.job_descriptions to service_role;
