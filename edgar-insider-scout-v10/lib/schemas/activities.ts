import { z } from "zod";
import { ContactStatusEnum, NextActionTypeEnum, ChannelTypeEnum } from "./contacts";

export const ActivityTypeEnum = z.enum([
  'call', 'voicemail', 'email', 'inbound_reply', 'note', 'referral', 
  'docs_request', 'docs_received', 'status_change', 'score_change', 
  'next_action_change'
]);

export const ActivityOutcomeEnum = z.enum([
  'no_answer', 'voicemail_left', 'email_sent', 'reply_received', 
  'wrong_contact', 'referred', 'no_inventory', 'possible_inventory', 
  'docs_pending', 'closed', 'other'
]);

export const SellerDirectnessEnum = z.enum(['direct', 'indirect', 'unknown']);

export const CreateActivitySchema = z.object({
  activity_type: ActivityTypeEnum,
  channel: ChannelTypeEnum.default('manual'),
  activity_at: z.string().datetime().optional(),
  outcome: ActivityOutcomeEnum.optional(),
  summary: z.string().min(1),
  inventory_mentioned: z.boolean().default(false),
  inventory_type: z.string().optional(),
  seller_directness: SellerDirectnessEnum.default('unknown'),
  approximate_size: z.string().optional(),
  restrictions_discussed: z.string().optional(),
  docs_mentioned: z.boolean().default(false),
  referral_name: z.string().optional(),
  referral_contact_info: z.string().optional(),
  referral_notes: z.string().optional(),
  follow_up_required: z.boolean().default(false),
  follow_up_date: z.string().datetime().nullable().optional(),
  status_after: ContactStatusEnum.optional(),
  next_action_type_after: NextActionTypeEnum.optional(),
  next_action_date_after: z.string().datetime().nullable().optional()
});
