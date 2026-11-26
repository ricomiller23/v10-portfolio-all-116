import { pgTable, text, timestamp, boolean, integer, jsonb, uuid, varchar, index, uniqueIndex } from 'drizzle-orm/pg-core';

// 1. PROJECT / DEAL LIFECYCLE & TERMS
export const projectStates = ['setup', 'pre_launch', 'launched', 'closing', 'archived'] as const;
export type ProjectState = (typeof projectStates)[number];

export const dealTerms = pgTable('deal_terms', {
  id: uuid('id').primaryKey().defaultRandom(),
  dealName: varchar('deal_name', { length: 255 }).notNull(),
  dealCodename: varchar('deal_codename', { length: 100 }).notNull().unique(),
  state: varchar('state', { length: 30, enum: projectStates }).notNull().default('setup'),
  headlineTevCents: integer('headline_tev_cents').notNull(),
  cashAtCloseCents: integer('cash_at_close_cents').notNull(),
  sellerRolloverBasisPoints: integer('seller_rollover_bps').notNull(),
  sellerNoteTerms: jsonb('seller_note_terms').notNull(),
  realEstateTerms: text('real_estate_terms').notNull(),
  ndaText: text('nda_text').notNull(),
  disclaimerText: text('disclaimer_text').notNull(),
  watermarkTemplate: varchar('watermark_template', { length: 255 }).default('CONFIDENTIAL • {email} • {timestamp} • {ip}'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 2. MULTI-TARGET DEADLINE & EXCLUSIVITY TRACKER
export const dealTargets = pgTable('deal_targets', {
  id: uuid('id').primaryKey().defaultRandom(),
  dealId: uuid('deal_id').references(() => dealTerms.id).notNull(),
  targetName: varchar('target_name', { length: 255 }).notNull(),
  loiDate: timestamp('loi_date').notNull(),
  loiSignedStatus: varchar('loi_signed_status', { length: 50, enum: ['draft', 'seller_signed', 'fully_executed', 'lapsed'] }).notNull(),
  exclusivityStartDate: timestamp('exclusivity_start_date').notNull(),
  exclusivityEndDate: timestamp('exclusivity_end_date').notNull(),
  executedExtensionUploaded: boolean('executed_extension_uploaded').default(false).notNull(),
  extensionDocumentId: uuid('extension_document_id'),
  closingDeadline: timestamp('closing_deadline').notNull(),
  financingContingencyDeadline: timestamp('financing_contingency_deadline'),
  diligenceDeadline: timestamp('diligence_deadline').notNull(),
  realEstateAppraisalCents: integer('real_estate_appraisal_cents'),
  realEstatePurchaseTerms: text('real_estate_purchase_terms'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 3. USERS, TEAMS & AUTH
export const userRoles = ['admin', 'seller_team', 'reviewer', 'question_only', 'viewer'] as const;
export type UserRole = (typeof userRoles)[number];

export const teams = pgTable('teams', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 150 }).notNull(),
  classification: varchar('classification', { length: 50 }).notNull(),
  canSeeOtherTeamsQuestions: boolean('can_see_other_teams_qna').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  organization: varchar('organization', { length: 255 }).notNull(),
  role: varchar('role', { length: 30, enum: userRoles }).notNull().default('viewer'),
  teamId: uuid('team_id'),
  mfaSecret: text('mfa_secret'),
  mfaEnabled: boolean('mfa_enabled').default(false).notNull(),
  ndaAcceptedAt: timestamp('nda_accepted_at'),
  ndaSignatureHash: varchar('nda_signature_hash', { length: 64 }),
  ipAllowlist: text('ip_allowlist').array(),
  accessExpiresAt: timestamp('access_expires_at'),
  isActive: boolean('is_active').default(true).notNull(),
  lastLoginAt: timestamp('last_login_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 4. INDEX TREE: FILEROOMS, FOLDERS & DOCUMENTS (DATASITE INDEXING)
export const filerooms = pgTable('filerooms', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 150 }).notNull(),
  indexPrefix: varchar('index_prefix', { length: 10 }).notNull(),
  description: text('description'),
  orderIndex: integer('order_index').notNull(),
});

export const folderNodes = pgTable('folder_nodes', {
  id: uuid('id').primaryKey().defaultRandom(),
  fileroomId: uuid('fileroom_id').references(() => filerooms.id).notNull(),
  parentId: uuid('parent_id'),
  indexNumber: varchar('index_number', { length: 50 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  inheritPermissions: boolean('inherit_permissions').default(true).notNull(),
  orderIndex: integer('order_index').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const documents = pgTable('documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  folderId: uuid('folder_id').references(() => folderNodes.id).notNull(),
  indexNumber: varchar('index_number', { length: 50 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  storageKey: text('storage_key').notNull(),
  fileSizeBytes: integer('file_size_bytes').notNull(),
  mimeType: varchar('mime_type', { length: 100 }).notNull(),
  sha256Checksum: varchar('sha256_checksum', { length: 64 }).notNull(),
  versionNumber: integer('version_number').default(1).notNull(),
  isOriginalRestricted: boolean('is_original_restricted').default(false).notNull(),
  derivedRedactedKey: text('derived_redacted_key'),
  virusScanStatus: varchar('virus_scan_status', { length: 30, enum: ['pending', 'clean', 'quarantined', 'failed'] }).default('clean').notNull(),
  allowDownload: boolean('allow_download').default(false).notNull(),
  uploadedBy: uuid('uploaded_by').references(() => users.id).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 5. PERMISSIONS & ACCESS CONTROL (DENY BY DEFAULT)
export const accessGrants = pgTable('access_grants', {
  id: uuid('id').primaryKey().defaultRandom(),
  principalType: varchar('principal_type', { length: 20, enum: ['role', 'team', 'user'] }).notNull(),
  principalId: varchar('principal_id', { length: 100 }).notNull(),
  resourceType: varchar('resource_type', { length: 20, enum: ['fileroom', 'folder', 'document'] }).notNull(),
  resourceId: uuid('resource_id').notNull(),
  canView: boolean('can_view').default(false).notNull(),
  canDownload: boolean('can_download').default(false).notNull(),
  canManage: boolean('can_manage').default(false).notNull(),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 6. Q&A MODULE
export const qnaCategories = pgTable('qna_categories', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  assignedExpertUserId: uuid('assigned_expert_user_id').references(() => users.id),
});

export const qnaQuestions = pgTable('qna_questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  categoryId: uuid('category_id').references(() => qnaCategories.id).notNull(),
  submittedByUserId: uuid('submitted_by_user_id').references(() => users.id).notNull(),
  submittingTeamId: uuid('submitting_team_id').references(() => teams.id).notNull(),
  subject: varchar('subject', { length: 255 }).notNull(),
  body: text('body').notNull(),
  priority: varchar('priority', { length: 20, enum: ['low', 'medium', 'high', 'urgent'] }).default('medium').notNull(),
  status: varchar('status', { length: 30, enum: ['open', 'assigned', 'draft_answered', 'approved_answered', 'closed'] }).default('open').notNull(),
  assignedToUserId: uuid('assigned_to_user_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const qnaAnswers = pgTable('qna_answers', {
  id: uuid('id').primaryKey().defaultRandom(),
  questionId: uuid('question_id').references(() => qnaQuestions.id).notNull(),
  answeredByUserId: uuid('answered_by_user_id').references(() => users.id).notNull(),
  answerText: text('answer_text').notNull(),
  linkedDocumentIds: uuid('linked_document_ids').array(),
  isApproved: boolean('is_approved').default(false).notNull(),
  approvedByUserId: uuid('approved_by_user_id').references(() => users.id),
  approvedAt: timestamp('approved_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 7. DUE DILIGENCE TRACKERS
export const trackerItems = pgTable('tracker_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  category: varchar('category', { length: 100 }).notNull(),
  itemNumber: varchar('item_number', { length: 50 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  owner: varchar('owner', { length: 100 }).notNull(),
  dueDate: timestamp('due_date').notNull(),
  status: varchar('status', { length: 30, enum: ['not_started', 'in_progress', 'provided', 'verified', 'flagged'] }).default('not_started').notNull(),
  linkedDocumentId: uuid('linked_document_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 8. DEAL FINDINGS REGISTER (GOOD / BAD / UGLY)
export const dealFindings = pgTable('deal_findings', {
  id: uuid('id').primaryKey().defaultRandom(),
  targetId: uuid('target_id').references(() => dealTargets.id).notNull(),
  severity: varchar('severity', { length: 20, enum: ['good', 'bad', 'ugly'] }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  sourceDocumentId: uuid('source_document_id'),
  sourcePageRef: varchar('source_page_ref', { length: 50 }),
  certaintyTag: varchar('certainty_tag', { length: 30, enum: ['confirmed', 'inferred', 'unknown'] }).notNull(),
  ownerUserId: uuid('owner_user_id').references(() => users.id),
  status: varchar('status', { length: 30, enum: ['open', 'in_review', 'resolved', 're_traded'] }).default('open').notNull(),
  financialImpactCents: integer('financial_impact_cents'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 9. APPEND-ONLY TAMPER-EVIDENT AUDIT TRAIL
export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  sequenceNumber: integer('sequence_number').notNull(),
  previousHash: varchar('previous_hash', { length: 64 }).notNull(),
  eventHash: varchar('event_hash', { length: 64 }).notNull(),
  userId: uuid('user_id'),
  userEmail: varchar('user_email', { length: 255 }).notNull(),
  action: varchar('action', { length: 50 }).notNull(),
  resourceType: varchar('resource_type', { length: 50 }).notNull(),
  resourceId: varchar('resource_id', { length: 100 }),
  ipAddress: varchar('ip_address', { length: 45 }).notNull(),
  userAgent: text('user_agent'),
  metadataJson: jsonb('metadata_json').notNull(),
  timestamp: timestamp('timestamp').defaultNow().notNull(),
}, (t) => ({
  seqIdx: uniqueIndex('audit_seq_idx').on(t.sequenceNumber),
  actionIdx: index('audit_action_idx').on(t.action),
}));
