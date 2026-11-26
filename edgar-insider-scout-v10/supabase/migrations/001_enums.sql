do $$ begin
  if not exists (select 1 from pg_type where typname = 'contact_type') then
    create type public.contact_type as enum (
      'insider', 'director', 'officer', 'ten_percent_owner', 'fund',
      'llc_holder', 'company_contact', 'legal', 'ir', 'transfer_agent',
      'broker', 'referral', 'other'
    );
  end if;
  
  if not exists (select 1 from pg_type where typname = 'thesis_type') then
    create type public.thesis_type as enum ('aged_debt', 'restricted_block', 'both', 'unknown');
  end if;

  if not exists (select 1 from pg_type where typname = 'contact_status') then
    create type public.contact_status as enum (
      'new', 'queued', 'contacted', 'wrong_contact', 'referred',
      'no_inventory', 'possible_inventory', 'docs_pending',
      'follow_up_scheduled', 'dead', 'closed_won'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'lead_status') then
    create type public.lead_status as enum (
      'new', 'qualified', 'queued', 'active', 'possible_inventory',
      'docs_pending', 'dead', 'closed_won'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'next_action_type') then
    create type public.next_action_type as enum (
      'call', 'email', 'follow_up_call', 'follow_up_email',
      'request_docs', 'review_docs', 'research', 'wait', 'close', 'none'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'activity_type') then
    create type public.activity_type as enum (
      'call', 'voicemail', 'email', 'inbound_reply', 'note', 'referral',
      'docs_request', 'docs_received', 'status_change', 'score_change',
      'next_action_change'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'channel_type') then
    create type public.channel_type as enum ('phone', 'email', 'manual', 'system');
  end if;

  if not exists (select 1 from pg_type where typname = 'activity_outcome') then
    create type public.activity_outcome as enum (
      'no_answer', 'voicemail_left', 'email_sent', 'reply_received',
      'wrong_contact', 'referred', 'no_inventory', 'possible_inventory',
      'docs_pending', 'closed', 'other'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'seller_directness') then
    create type public.seller_directness as enum ('direct', 'indirect', 'unknown');
  end if;

  if not exists (select 1 from pg_type where typname = 'score_band') then
    create type public.score_band as enum ('hot', 'warm', 'monitor', 'low_priority');
  end if;

  if not exists (select 1 from pg_type where typname = 'saved_view_scope') then
    create type public.saved_view_scope as enum ('private', 'team', 'global');
  end if;
end $$;
