-- Updated At Trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Score Band Logic
create or replace function public.compute_score_band(p_outreach_score integer)
returns public.score_band as $$
begin
  if p_outreach_score >= 80 then return 'hot'::public.score_band;
  elsif p_outreach_score >= 65 then return 'warm'::public.score_band;
  elsif p_outreach_score >= 50 then return 'monitor'::public.score_band;
  else return 'low_priority'::public.score_band;
  end if;
end;
$$ language plpgsql;

-- Scoring Function
create or replace function public.recalculate_contact_scores(p_contact_id uuid)
returns void as $$
declare
  v_rec record;
  v_priority_score smallint;
  v_relevance_score smallint;
  v_penalty_score smallint;
  v_outreach_score smallint;
begin
  select * into v_rec from public.contacts where id = p_contact_id;
  if not found or v_rec.score_locked then return; end if;

  v_priority_score := v_rec.thesis_strength_score + v_rec.timing_freshness_score + v_rec.tradability_market_fit_score + v_rec.outreach_readiness_score;
  v_relevance_score := v_rec.role_relevance_score + v_rec.inventory_proximity_score + v_rec.record_quality_score + v_rec.contactability_score;
  v_penalty_score := v_rec.duplicate_penalty_score + v_rec.prior_negative_penalty_score + v_rec.workflow_friction_penalty_score;
  
  v_outreach_score := greatest(0, least(100, v_priority_score + v_relevance_score - v_penalty_score));

  update public.contacts
  set 
    priority_score = v_priority_score,
    relevance_score = v_relevance_score,
    penalty_score = v_penalty_score,
    outreach_score = v_outreach_score,
    score_band = public.compute_score_band(v_outreach_score),
    score_explanation = jsonb_build_object(
      'priority', v_priority_score,
      'relevance', v_relevance_score,
      'penalty', v_penalty_score,
      'calculated_at', now()
    )
  where id = p_contact_id;
end;
$$ language plpgsql;

-- Trigger Function for Scoring
create or replace function public.trig_recalculate_contact_scores()
returns trigger as $$
begin
  if not new.score_locked then
    new.priority_score := new.thesis_strength_score + new.timing_freshness_score + new.tradability_market_fit_score + new.outreach_readiness_score;
    new.relevance_score := new.role_relevance_score + new.inventory_proximity_score + new.record_quality_score + new.contactability_score;
    new.penalty_score := new.duplicate_penalty_score + new.prior_negative_penalty_score + new.workflow_friction_penalty_score;
    new.outreach_score := greatest(0, least(100, new.priority_score + new.relevance_score - new.penalty_score));
    new.score_band := public.compute_score_band(new.outreach_score);
    new.score_explanation := jsonb_build_object(
      'priority', new.priority_score,
      'relevance', new.relevance_score,
      'penalty', new.penalty_score,
      'calculated_at', now()
    );
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists contacts_scoring_trigger on public.contacts;
create trigger contacts_scoring_trigger
before insert or update on public.contacts
for each row execute function public.trig_recalculate_contact_scores();

-- Sync Contact after Activity
create or replace function public.sync_contact_after_activity()
returns trigger as $$
begin
  update public.contacts
  set 
    last_contacted_at = case when new.activity_type in ('call','voicemail','email','inbound_reply') then new.activity_at else last_contacted_at end,
    last_outcome = coalesce(new.outcome, last_outcome),
    status = coalesce(new.status_after, status),
    next_action_type = coalesce(new.next_action_type_after, next_action_type),
    next_action_date = coalesce(new.next_action_date_after, next_action_date),
    has_referral = case when new.outcome = 'referred' or new.referral_name is not null then true else has_referral end
  where id = new.contact_id;

  update public.issuers
  set last_activity_at = new.activity_at
  where id = new.issuer_id;

  return new;
end;
$$ language plpgsql;

drop trigger if exists activity_sync_trigger on public.contact_activities;
create trigger activity_sync_trigger
after insert on public.contact_activities
for each row execute function public.sync_contact_after_activity();

-- Enforce Next Action Rule
create or replace function public.require_next_action_for_open_status()
returns trigger as $$
begin
  if new.is_active and 
     new.status not in ('dead', 'closed_won', 'wrong_contact', 'no_inventory', 'new') and 
     new.next_action_type = 'none' then
    raise exception 'Next action is required for active contacts in status: %', new.status;
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists next_action_enforcement_trigger on public.contacts;
create trigger next_action_enforcement_trigger
before insert or update on public.contacts
for each row execute function public.require_next_action_for_open_status();
