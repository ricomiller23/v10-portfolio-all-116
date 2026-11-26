create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  issuer_id uuid not null references public.issuers(id) on delete cascade,
  external_contact_source_id text,
  contact_name text not null,
  normalized_contact_name text generated always as (lower(regexp_replace(contact_name, '[^a-zA-Z0-9]+', '', 'g'))) stored,
  role_title text,
  contact_type public.contact_type not null default 'other',
  source text,
  phone text,
  email text,
  preferred_channel public.channel_type not null default 'email',
  timezone text,
  assigned_owner_user_id uuid references auth.users(id),
  thesis_type public.thesis_type not null default 'unknown',
  thesis_summary text,
  why_this_issuer text,
  why_this_contact text,
  why_now text,
  ask_objective text,
  success_criteria text,
  thesis_strength_score smallint not null default 0 check (thesis_strength_score between 0 and 20),
  timing_freshness_score smallint not null default 0 check (timing_freshness_score between 0 and 10),
  tradability_market_fit_score smallint not null default 0 check (tradability_market_fit_score between 0 and 10),
  outreach_readiness_score smallint not null default 0 check (outreach_readiness_score between 0 and 10),
  role_relevance_score smallint not null default 0 check (role_relevance_score between 0 and 20),
  inventory_proximity_score smallint not null default 0 check (inventory_proximity_score between 0 and 10),
  record_quality_score smallint not null default 0 check (record_quality_score between 0 and 5),
  contactability_score smallint not null default 0 check (contactability_score between 0 and 5),
  duplicate_penalty_score smallint not null default 0 check (duplicate_penalty_score between 0 and 10),
  prior_negative_penalty_score smallint not null default 0 check (prior_negative_penalty_score between 0 and 15),
  workflow_friction_penalty_score smallint not null default 0 check (workflow_friction_penalty_score between 0 and 5),
  priority_score smallint not null default 0 check (priority_score between 0 and 50),
  relevance_score smallint not null default 0 check (relevance_score between 0 and 40),
  penalty_score smallint not null default 0 check (penalty_score between 0 and 30),
  outreach_score smallint not null default 0 check (outreach_score between 0 and 100),
  score_band public.score_band not null default 'low_priority',
  score_explanation jsonb not null default '{}'::jsonb,
  score_locked boolean not null default false,
  status public.contact_status not null default 'new',
  lead_status public.lead_status not null default 'new',
  last_contacted_at timestamptz,
  last_outcome public.activity_outcome,
  next_action_type public.next_action_type not null default 'none',
  next_action_date timestamptz,
  next_action_notes text,
  has_referral boolean not null default false,
  referred_by_contact_id uuid references public.contacts(id) on delete set null,
  duplicate_of_contact_id uuid references public.contacts(id) on delete set null,
  is_reachable boolean not null default false,
  is_active boolean not null default true,
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contacts_issuer_id_idx on public.contacts (issuer_id);
create index if not exists contacts_assigned_owner_user_id_idx on public.contacts (assigned_owner_user_id);
create index if not exists contacts_status_idx on public.contacts (status);
create index if not exists contacts_lead_status_idx on public.contacts (lead_status);
create index if not exists contacts_thesis_type_idx on public.contacts (thesis_type);
create index if not exists contacts_outreach_score_idx on public.contacts (outreach_score desc);
create index if not exists contacts_next_action_date_idx on public.contacts (next_action_date);
create index if not exists contacts_last_contacted_at_idx on public.contacts (last_contacted_at desc);

create index if not exists contacts_open_queue_idx on public.contacts (outreach_score desc, next_action_date asc nulls last)
where is_active = true and status not in ('dead', 'closed_won');

create unique index if not exists contacts_dedupe_hint_idx
on public.contacts (issuer_id, normalized_contact_name, coalesce(email, ''), coalesce(phone, ''))
where duplicate_of_contact_id is null;
