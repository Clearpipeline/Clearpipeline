create table if not exists lead_requests (
  id uuid primary key default gen_random_uuid(),
  agency_name text not null,
  website_url text not null,
  work_email text not null,
  niche text not null,
  notes text,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists lead_requests_created_at_idx on lead_requests (created_at desc);
create index if not exists lead_requests_ip_hash_created_at_idx on lead_requests (ip_hash, created_at desc);
create index if not exists lead_requests_work_email_created_at_idx on lead_requests (work_email, created_at desc);
