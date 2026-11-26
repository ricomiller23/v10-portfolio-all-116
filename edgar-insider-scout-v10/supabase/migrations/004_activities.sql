create table if not exists public.contact_activities (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts(id) on delete cascade,
  issuer_id uuid not null references public.issuers(id) on delete cascade,
  activity_type public.activity_type not null,
  channel public.channel_type not null default 'manual',
  activity_at timestamptz not null default now(),
  outcome public.activity_outcome,
  summary text not null,
  inventory_mentioned boolean not null default false,
  inventory_type text,
  seller_directness public.seller_directness not null default 'unknown',
  approximate_size text,
  restrictions_discussed text,
  docs_mentioned boolean not null default false,
  referral_name text,
  referral_contact_info text,
  referral_notes text,
  follow_up_required boolean not null default false,
  follow_up_date timestamptz,
  status_before public.contact_status,
  status_after public.contact_status,
  next_action_type_after public.next_action_type,
  next_action_date_after timestamptz,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index if not exists contact_activities_contact_id_at_idx on public.contact_activities (contact_id, activity_at desc);
create index if not exists contact_activities_issuer_id_at_idx on public.contact_activities (issuer_id, activity_at desc);
create index if not exists contact_activities_outcome_idx on public.contact_activities (outcome);
create index if not exists contact_activities_follow_up_idx on public.contact_activities (follow_up_date) where follow_up_required = true;
