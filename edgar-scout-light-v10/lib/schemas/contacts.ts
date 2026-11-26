import { z } from "zod";

export const ContactTypeEnum = z.enum([
  'insider', 'director', 'officer', 'ten_percent_owner', 'fund', 
  'llc_holder', 'company_contact', 'legal', 'ir', 'transfer_agent', 
  'broker', 'referral', 'other'
]);

export const ThesisTypeEnum = z.enum(['aged_debt', 'restricted_block', 'both', 'unknown']);

export const ContactStatusEnum = z.enum([
  'new', 'queued', 'contacted', 'wrong_contact', 'referred', 
  'no_inventory', 'possible_inventory', 'docs_pending', 
  'follow_up_scheduled', 'dead', 'closed_won'
]);

export const LeadStatusEnum = z.enum([
  'new', 'qualified', 'queued', 'active', 'possible_inventory', 
  'docs_pending', 'dead', 'closed_won'
]);

export const NextActionTypeEnum = z.enum([
  'call', 'email', 'follow_up_call', 'follow_up_email', 
  'request_docs', 'review_docs', 'research', 'wait', 'close', 'none'
]);

export const ScoreBandEnum = z.enum(['hot', 'warm', 'monitor', 'low_priority']);

export const ChannelTypeEnum = z.enum(['phone', 'email', 'manual', 'system']);

export const CreateContactSchema = z.object({
  issuer_id: z.string().uuid(),
  contact_name: z.string().min(1),
  role_title: z.string().optional(),
  contact_type: ContactTypeEnum.optional(),
  source: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  preferred_channel: ChannelTypeEnum.optional(),
  timezone: z.string().optional(),
  assigned_owner_user_id: z.string().uuid().nullable().optional(),
  thesis_type: ThesisTypeEnum.optional(),
  thesis_summary: z.string().optional(),
  why_this_issuer: z.string().optional(),
  why_this_contact: z.string().optional(),
  why_now: z.string().optional(),
  ask_objective: z.string().optional(),
  success_criteria: z.string().optional(),
  notes: z.string().optional(),
  next_action_type: NextActionTypeEnum.optional(),
  next_action_date: z.string().datetime().nullable().optional(),
  next_action_notes: z.string().optional()
});

export const UpdateContactSchema = CreateContactSchema.partial().extend({
  score_locked: z.boolean().optional(),
  status: ContactStatusEnum.optional(),
  lead_status: LeadStatusEnum.optional(),
  is_reachable: z.boolean().optional(),
  is_active: z.boolean().optional(),
});
