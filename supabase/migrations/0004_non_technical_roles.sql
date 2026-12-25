alter table public.job_applications
  drop constraint if exists job_applications_position_interest_check,
  add constraint job_applications_position_interest_check check (
    position_interest in (
      'Senior Blockchain Engineer',
      'Smart Contract Engineer',
      'Blockchain Infrastructure Engineer',
      'Backend Engineer',
      'Security Research Engineer',
      'DevOps and Infrastructure Engineer',
      'Technical Architect',
      'General engineering interest',
      'Partnerships Manager',
      'Marketing and Communications Specialist',
      'Operations Coordinator',
      'Talent Acquisition Specialist',
      'Customer Success Manager',
      'Product Designer',
      'Financial Analyst',
      'Compliance Specialist'
    )
  );
