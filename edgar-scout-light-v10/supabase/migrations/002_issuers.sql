create schema if not exists auth;
create table if not exists auth.users (id uuid primary key default gen_random_uuid(), email text);

create table if not exists public.issuers (
  id uuid primary key default gen_random_uuid(),
  cik text not null unique,
  ticker text,
  issuer_name text not null,
  normalized_issuer_name text generated always as (lower(regexp_replace(issuer_name, '[^a-zA-Z0-9]+', '', 'g'))) stored,
  market_tier text,
  thesis_type public.thesis_type not null default 'unknown',
  trigger_reason text,
  latest_filing_url text,
  latest_signal_score numeric(6,2) not null default 0,
  tradability_fit_score numeric(6,2) not null default 0,
  lead_status public.lead_status not null default 'new',
  open_contacts_count integer not null default 0,
  positive_contacts_count integer not null default 0,
  last_activity_at timestamptz,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists issuers_ticker_idx on public.issuers (ticker);
create index if not exists issuers_lead_status_idx on public.issuers (lead_status);
create index if not exists issuers_thesis_type_idx on public.issuers (thesis_type);
create index if not exists issuers_latest_signal_score_idx on public.issuers (latest_signal_score desc);
