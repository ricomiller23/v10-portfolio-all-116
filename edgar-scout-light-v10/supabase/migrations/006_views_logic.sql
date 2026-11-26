create or replace view public.contact_queue_view as
select 
  c.id as contact_id,
  c.issuer_id,
  i.issuer_name,
  i.ticker,
  i.cik,
  c.contact_name,
  c.role_title,
  c.contact_type,
  c.thesis_type,
  c.outreach_score,
  c.score_band,
  c.status,
  c.lead_status,
  c.last_contacted_at,
  c.last_outcome,
  c.next_action_type,
  c.next_action_date,
  c.assigned_owner_user_id,
  c.why_this_contact,
  c.has_referral,
  c.is_reachable
from public.contacts c
join public.issuers i on c.issuer_id = i.id
where c.is_active = true;

create or replace view public.contacts_metrics_view as
select
  count(*) as contacts_in_queue,
  count(*) filter (where score_band = 'hot') as high_priority_contacts,
  count(*) filter (where next_action_date::date <= current_date) as follow_ups_due_today,
  count(*) filter (where last_outcome in ('possible_inventory', 'docs_pending', 'closed') and last_contacted_at >= now() - interval '7 days') as positive_replies_this_week,
  count(*) filter (where status = 'possible_inventory') as possible_inventory_count,
  avg(extract(day from now() - last_contacted_at)) as avg_days_since_last_touch
from public.contacts
where is_active = true and status not in ('dead', 'closed_won');

create or replace view public.issuer_rollup_view as
select
  i.id as issuer_id,
  i.issuer_name,
  count(c.id) as total_contacts,
  count(c.id) filter (where c.last_contacted_at is not null) as contacted_contacts,
  count(c.id) filter (where c.last_outcome in ('possible_inventory', 'docs_pending', 'closed')) as positive_contacts,
  count(c.id) filter (where c.has_referral = true) as referred_contacts,
  count(c.id) filter (where c.next_action_date::date <= current_date) as open_follow_ups,
  max(c.last_contacted_at) as last_activity_at,
  max(c.outreach_score) as max_outreach_score
from public.issuers i
left join public.contacts c on i.id = c.issuer_id
group by i.id, i.issuer_name;
