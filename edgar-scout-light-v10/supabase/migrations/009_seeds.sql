-- Seed Saved Views
insert into public.saved_views (name, slug, description, scope, is_default, filters)
values 
  ('Today’s Queue', 'todays-queue', 'High priority and active follow-ups for today', 'global', true, '{"next_action_due": "today"}'),
  ('New High Priority', 'new-high-priority', 'Uncontacted hot leads', 'global', false, '{"status": ["new"], "score_band": ["hot"]}'),
  ('Follow Up Today', 'follow-up-today', 'Contacts requiring follow-up action today', 'global', false, '{"next_action_due": "today"}'),
  ('Referred Contacts', 'referred-contacts', 'Contacts sourced through referrals', 'global', false, '{"has_referral": true}'),
  ('Possible Inventory', 'possible_inventory', 'Leads with high-probability inventory', 'global', false, '{"status": ["possible_inventory"]}'),
  ('No Response 7d', 'no-response-7d', 'Contacted leads with no activity in 7 days', 'global', false, '{"last_touched_before": "7 days ago"}'),
  ('Dead Leads', 'dead-leads', 'Inactive or dead leads', 'global', false, '{"status": ["dead"]}'),
  ('All Contacts', 'all-contacts', 'Complete database view', 'global', false, '{}');

-- Seed Outreach Templates
insert into public.outreach_templates (key, name, channel, subject_template, body_template, is_system)
values
  ('primary_phone_opener', 'Primary phone opener', 'phone', null, 'Hi, this is [Your Name]. I’m reaching out regarding [Issuer Name]. I track aged debt and restricted stock situations in public names, and I wanted to ask whether there may be any aged debt, legacy paper, or restricted blocks associated with the company that could be available now or in the near term. If you’re not the right person, I’d appreciate being pointed to whoever would know.', true),
  ('softer_director_opener', 'Softer version for directors', 'phone', null, 'Hi, this is [Your Name]. I had a quick question regarding [Issuer Name]. I follow aged paper and restricted stock situations, and I’m trying to determine whether there may be any existing holders or blocks that could be available. I’m not sure if you’d be the right person to ask, but if not, I’d appreciate being pointed in the right direction.', true),
  ('first_email', 'First email', 'email', 'Quick question on [Issuer Name] paper', 'Hi [Name], I’m reaching out regarding [Issuer Name]. I track aged debt and restricted stock situations in public issuers and wanted to ask whether there may be any aged debt, legacy paper, or restricted blocks associated with the company that could be available now or in the near term. If you’re not the right person, I’d appreciate being pointed to the appropriate contact.', true);
