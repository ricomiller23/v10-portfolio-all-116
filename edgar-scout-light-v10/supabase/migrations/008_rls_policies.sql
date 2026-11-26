alter table public.issuers enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_activities enable row level security;
alter table public.saved_views enable row level security;
alter table public.outreach_templates enable row level security;
alter table public.contact_tags enable row level security;
alter table public.contact_tag_links enable row level security;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    -- Basic Authenticated Access (Single-user internal focus but structured for growth)
    if not exists (select 1 from pg_policies where policyname = 'Authenticated users can manage issuers') then
      create policy "Authenticated users can manage issuers" on public.issuers
        for all to authenticated using (true) with check (true);
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Authenticated users can manage contacts') then
      create policy "Authenticated users can manage contacts" on public.contacts
        for all to authenticated using (true) with check (true);
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Authenticated users can manage activities') then
      create policy "Authenticated users can manage activities" on public.contact_activities
        for all to authenticated using (true) with check (true);
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Users can manage their own saved views or global ones') then
      create policy "Users can manage their own saved views or global ones" on public.saved_views
        for all to authenticated using (
          owner_user_id = auth.uid() or scope in ('global', 'team')
        ) with check (
          owner_user_id = auth.uid() or scope in ('global', 'team')
        );
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Users can manage templates') then
      create policy "Users can manage templates" on public.outreach_templates
        for all to authenticated using (true) with check (true);
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Users can manage tags') then
      create policy "Users can manage tags" on public.contact_tags
        for all to authenticated using (true) with check (true);
    end if;

    if not exists (select 1 from pg_policies where policyname = 'Users can manage tag links') then
      create policy "Users can manage tag links" on public.contact_tag_links
        for all to authenticated using (true) with check (true);
    end if;
  end if;
end $$;
