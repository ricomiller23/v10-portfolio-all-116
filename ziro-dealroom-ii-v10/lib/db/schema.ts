import { pgTable, text, timestamp, integer, boolean, json, serial } from "drizzle-orm/pg-core";

export type FactType = "text" | "number" | "currency" | "percent" | "date" | "status" | "list" | "url" | "boolean" | "projection";
export type FactStatus = "confirmed" | "open" | "superseded";

export const factsTable = pgTable("facts", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  label: text("label").notNull(),
  valueJson: text("value_json").notNull(),
  type: text("type").notNull(),
  unit: text("unit"),
  format: text("format"),
  source: text("source"),
  status: text("status").notNull().default("confirmed"),
  note: text("note"),
  updatedBy: text("updated_by").default("system"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const factHistoryTable = pgTable("fact_history", {
  id: text("id").primaryKey(),
  factId: text("fact_id").notNull(),
  oldValueJson: text("old_value_json"),
  newValueJson: text("new_value_json").notNull(),
  changedBy: text("changed_by").notNull(),
  changedAt: timestamp("changed_at").defaultNow(),
  reason: text("reason"),
});

export const pagesTable = pgTable("pages", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  eyebrow: text("eyebrow").notNull(),
  subtitle: text("subtitle").notNull(),
  audience: text("audience").notNull().default("public_viewer"),
  isPublished: boolean("is_published").default(true),
  noindex: boolean("noindex").default(true),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const blocksTable = pgTable("blocks", {
  id: text("id").primaryKey(),
  pageId: text("page_id").notNull(),
  position: integer("position").notNull(),
  type: text("type").notNull(),
  dataJson: text("data_json").notNull(),
  visibleToRoles: text("visible_to_roles").notNull().default("admin,team,viewer"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const documentsTable = pgTable("documents", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  topic: text("topic").notNull(),
  status: text("status").notNull().default("pending"),
  description: text("description"),
  sort: integer("sort").notNull().default(0),
  visible: text("visible").default("admin,team,viewer"),
});

export const documentVersionsTable = pgTable("document_versions", {
  id: text("id").primaryKey(),
  documentId: text("document_id").notNull(),
  version: integer("version").notNull(),
  fileUrl: text("file_url").notNull(),
  fileName: text("file_name").notNull(),
  mime: text("mime").notNull(),
  size: integer("size").notNull(),
  sha256: text("sha256").notNull(),
  changeNote: text("change_note").notNull(),
  uploadedBy: text("uploaded_by").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
  isCurrent: boolean("is_current").notNull().default(true),
});

export const packagesTable = pgTable("packages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  audience: text("audience").notNull(),
  createdBy: text("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const packageItemsTable = pgTable("package_items", {
  id: text("id").primaryKey(),
  packageId: text("package_id").notNull(),
  kind: text("kind").notNull(), // document | page | link
  refId: text("ref_id").notNull(),
  position: integer("position").notNull(),
});

export const packageSendsTable = pgTable("package_sends", {
  id: text("id").primaryKey(),
  packageId: text("package_id").notNull(),
  contactId: text("contact_id").notNull(),
  token: text("token").notNull().unique(),
  sentBy: text("sent_by").notNull(),
  sentAt: timestamp("sent_at").defaultNow(),
  channel: text("channel").notNull().default("email"),
  expiresAt: timestamp("expires_at"),
  requiresEmailMatch: boolean("requires_email_match").default(false),
  revokedAt: timestamp("revoked_at"),
  note: text("note"),
  snapshotJson: text("snapshot_json"),
});

export const accessEventsTable = pgTable("access_events", {
  id: text("id").primaryKey(),
  sendId: text("send_id").notNull(),
  contactId: text("contact_id").notNull(),
  event: text("event").notNull(), // open | view_page | view_doc | download | expire | denied
  target: text("target").notNull(),
  durationMs: integer("duration_ms").default(0),
  ipHash: text("ip_hash"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const organizationsTable = pgTable("organizations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull().default("investor"),
  website: text("website"),
  notes: text("notes"),
});

export const contactsTable = pgTable("contacts", {
  id: text("id").primaryKey(),
  orgId: text("org_id"),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  title: text("title"),
  country: text("country").default("US"),
  type: text("type").notNull().default("investor"),
  source: text("source").default("direct"),
  tags: text("tags").default(""),
  accreditedStatus: text("accredited_status").notNull().default("unknown"), // unknown | self_certified | verified | not_accredited
  consentStatus: text("consent_status").notNull().default("none"), // none | opt_in | opt_out
  ownerUserId: text("owner_user_id").default("admin"),
  stage: text("stage").notNull().default("Lead"),
  stageChangedAt: timestamp("stage_changed_at").defaultNow(),
  score: integer("score").default(0),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const stagesTable = pgTable("stages", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  label: text("label").notNull(),
  position: integer("position").notNull(),
  kind: text("kind").notNull().default("open"), // open | won | lost
});

export const activitiesTable = pgTable("activities", {
  id: text("id").primaryKey(),
  contactId: text("contact_id").notNull(),
  userId: text("user_id").notNull(),
  type: text("type").notNull(),
  summary: text("summary").notNull(),
  body: text("body"),
  occurredAt: timestamp("occurred_at").defaultNow(),
  metaJson: text("meta_json"),
});

export const tasksTable = pgTable("tasks", {
  id: text("id").primaryKey(),
  contactId: text("contact_id"),
  assigneeId: text("assignee_id").default("admin"),
  title: text("title").notNull(),
  dueAt: timestamp("due_at"),
  status: text("status").notNull().default("open"), // open | done | snoozed
  priority: text("priority").notNull().default("normal"),
  createdBy: text("created_by").default("admin"),
});

export const investmentsTable = pgTable("investments", {
  id: text("id").primaryKey(),
  contactId: text("contact_id").notNull(),
  amount: integer("amount").notNull(),
  currency: text("currency").notNull().default("USD"),
  instrument: text("instrument").notNull().default("Convertible Note"),
  status: text("status").notNull().default("committed"), // indicated | committed | docs_sent | signed | funded | withdrawn
  committedAt: timestamp("committed_at").defaultNow(),
  signedAt: timestamp("signed_at"),
  fundedAt: timestamp("funded_at"),
  wireRef: text("wire_ref"),
  accreditedVerified: boolean("accredited_verified").default(false),
  termsSnapshotJson: text("terms_snapshot_json"),
  notes: text("notes"),
  createdBy: text("created_by").default("admin"),
});

export const usersTable = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("viewer"), // admin | team | viewer
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const settingsTable = pgTable("settings", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  valueJson: text("value_json").notNull(),
});
