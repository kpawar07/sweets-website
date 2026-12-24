-- Murlidhar Sweets — Contact Enquiries Schema & Security Policies
-- Apply via Supabase CLI (`supabase db push`) or the Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text check (email is null or (char_length(email) <= 160 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$')),
  enquiry_type text not null check (
    enquiry_type in (
      'General Enquiry',
      'Product Enquiry',
      'Wedding Orders',
      'Corporate Gifting',
      'Festive Gifting',
      'Bulk Orders',
      'Feedback',
      'Other'
    )
  ),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  consent boolean not null check (consent = true),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'in_progress', 'resolved', 'closed')
  ),
  source text not null default 'website' check (char_length(source) <= 60),
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for fast owner review in Supabase Dashboard
create index if not exists idx_contact_enquiries_status
  on public.contact_enquiries (status);

create index if not exists idx_contact_enquiries_created_at
  on public.contact_enquiries (created_at desc);

create index if not exists idx_contact_enquiries_enquiry_type
  on public.contact_enquiries (enquiry_type);

-- Automatically refresh updated_at on row modification
create or replace function public.set_contact_enquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_contact_enquiries_updated_at on public.contact_enquiries;
create trigger trg_contact_enquiries_updated_at
  before update on public.contact_enquiries
  for each row
  execute function public.set_contact_enquiries_updated_at();

-- Strict Row Level Security (RLS)
alter table public.contact_enquiries enable row level security;

-- Deny all direct anonymous / authenticated client reads, updates, and deletes.
-- Inserts are performed securely through the `submit-enquiry` Edge Function
-- using the service-role key after server-side validation, Turnstile check & rate limiting.
revoke all on public.contact_enquiries from anon, authenticated;

comment on table public.contact_enquiries is
  'Customer enquiries submitted through the Murlidhar Sweets showcase website. Managed via the authenticated Supabase Dashboard.';
