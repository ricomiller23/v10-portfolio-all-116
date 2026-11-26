create table if not exists public.saved_views (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  description text,
  scope public.saved_view_scope not null default 'private',
  owner_user_id uuid references auth.users(id),
  is_default boolean not null default false,
  sort_by text not null default 'outreach_score',
  sort_direction text not null default 'desc',
  filters jsonb not null default '{}'::jsonb,
  columns jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists saved_views_owner_slug_idx on public.saved_views (owner_user_id, slug);

create table if not exists public.outreach_templates (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  name text not null,
  channel public.channel_type not null,
  subject_template text,
  body_template text not null,
  is_system boolean not null default false,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  color text,
  created_at timestamptz default now()
);

create table if not exists public.contact_tag_links (
  contact_id uuid not null references public.contacts(id) on delete cascade,
  tag_id uuid not null references public.contact_tags(id) on delete cascade,
  primary key (contact_id, tag_id)
);
