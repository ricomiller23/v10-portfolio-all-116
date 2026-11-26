# PROMPT FOR ANTIGRAVITY — build, push to GitHub, deploy to Vercel

Copy everything below the line into Antigravity.

---

## 0. Your job

Build **ZIRO Deal Room**: a private, mobile-first web app that is (a) a living investor and partner data room for ZIRO Health, and (b) an admin CRM that tracks every person we send packages to and every dollar of the raise. Then push it to a new GitHub repository and deploy it on Vercel.

This is not a static site. **Nothing in the public pages is hard-coded.** Every number, date, status and paragraph that changes comes from the database and is edited in the admin area. Work in phases, run the app locally after each phase, and fix errors before moving on. At the end, run every acceptance test in section 14 and report results.

Do not invent facts. Every placeholder in square brackets in the seed data must stay in brackets and show as an amber "Confirm" badge until an admin edits it.

## 1. Product context (seed knowledge)

- **ZIRO Health** (planned rebrand of public company **TWSI**, Tristar Wellness Solutions, OTC). CEO: Kelly L. Kirchhoff. Incoming Chairman: Gareth Sheridan (founder of Nutriband, Nasdaq: NTRB). Delivery partner: InstaMed (Draper, Utah), Dr. Tracy Gibbs.
- **Three businesses that are synergistic but not dependent:** (1) orally dissolvable peptides, the main product, sold only after a telehealth consultation; (2) vitamins and supplements; (3) white-label at-home blood testing (starter tier 18 biomarkers at $57, up to 35 biomarkers at $200, per month; confirm billing period).
- **Launch:** Ireland and the UK first, then the US a couple of months later (target late 2026 or early 2027). Partner lab in Germany.
- **Audiences:** menopausal women, college and performance athletes, adults 40+, corporate wellness (pilot $30 per person against a $100 list price, about 1 in 5 expected to test).
- **Raise (tentative):** $1,000,000, one-year convertible note, individual investors first. Conflicting terms to flag: discount 20% (Oct 11 discussion) vs 50% (draft note); interest 100% (draft note) vs 20% (earlier materials). 4.99% ownership cap and 60-day wait before selling (draft note).
- **Evidence:** InstaMed 2025 white paper, double-blind, 20 adults aged 50 to 65, glutathione: time to peak about 31 minutes with InstaRelease strip vs about 51 minutes for a standard strip (about 40% faster). Authors say a larger study and more peptides are needed. Do not claim it proves other peptides.
- **Markets (Grand View Research):** peptide therapeutics $164.0B (2026) to $294.6B (2033), 8.7% CAGR, 84% parenteral, prescription-drug scale. Direct-to-consumer testing $5.4B (2026) to $16.1B (2033).
- **Management case (pro forma, blood testing only, UK and Ireland, USD at EUR 0.86):** members in thousands 2, 44, 162, 330, 531, 741 and revenue in $M 0.6, 16, 69, 149, 248, 354 for 2026 to 2031. It uses a EUR 199 annual membership and pre-dates the $57 to $200 tiers; label it that way.
- **Proof points (other companies, not ZIRO):** Thriva 200K+ customers; Function Health $2.5B valuation; Hims & Hers about 2.9M subscribers (Q2 2026); Wegovy pill 3M prescriptions in about five months.
- **Terms to use everywhere:** "orally dissolvable". Never "patch", "lozenge" or "same as an injection". Do not use "cure", "treat", "prevent", "guaranteed".

## 2. Stack (use exactly this unless something is impossible, then tell me why)

- **Next.js 15** (App Router, TypeScript, React Server Components) + **Tailwind CSS v4** + **shadcn/ui** + **lucide-react** icons.
- **Postgres** on **Neon via the Vercel Marketplace** + **Drizzle ORM** + drizzle-kit migrations. Seed script is idempotent.
- **Auth.js (NextAuth v5):** email magic link (Resend) for investors and partners; email + password for admins (argon2). Roles: `admin`, `team`, `viewer`.
- **Vercel Blob** for private file storage; serve files only through authenticated, logged route handlers (signed, short-lived URLs).
- **Resend** for email (magic links, package sends, task reminders). Dry-run mode when no key is set.
- **Zod** for validation, **TanStack Table** for tables, **dnd-kit** for the Kanban board, **Recharts** for charts, **react-hook-form**.
- **Upstash Redis or Vercel KV** for rate limiting (or an in-DB fallback).
- **Vitest** unit tests and **Playwright** end-to-end tests.
- Package manager: pnpm. Node 20+.

## 3. Information architecture

### Public-facing (login required; viewer sees only what is shared with them)

| Route | Purpose | Contents (all from DB) |
|---|---|---|
| `/` | **Overview**: where the raise stands | Top pill: "Raise: $X committed of $Y" with progress bar. Stat cards (each links to the page that owns it): Target, Committed, Funded, Instrument, Closing window, Chairman, Partner, Markets, Launch. People cards. Documents status counts and five most recently updated. "Site sections" list. Footer line: "The document on this site is the most recent version." |
| `/executive-summary` | The whole story in one document | Renders from facts and content blocks: opportunity, three businesses, how it works, market, evidence, model, launch plan, team, risks, the raise. A "Questions" block routing each question type to a named person. |
| `/company` | Who and what | Corporate status of TWSI, rebrand steps (name change, symbol change, reverse split with status per step), leadership cards, partner cards (InstaMed, partner lab), brand assets, domains. |
| `/product` | How it works and what is built | Mechanism steps (Place, Dissolve, Absorb, Circulate), InstaMed study with a native chart and its limitations stated, the three product lines, **deliverables tracker** ("4 / 7 delivered"), the customer journey. |
| `/raise` | Every dollar | Instrument terms, use of proceeds table with computed total, tracker totals (committed, funded, remaining) that **read live from the investments ledger**, note terms with "Confirm" badges, ownership and dilution calculator (inputs: investment, discount, interest, share price). |
| `/documents`, `/documents/[code]` | Document hub | See section 6. |
| `/reference` | Reference and **Open Terms** | Every term as label, value, status, date. A dedicated Open Terms table with numbered items (term, current position, decision needed, owner). Last-updated stamp. |
| `/market` | Market and proof | Charts from facts: peptide and testing markets, management case combo chart, proof-point cards. Each chart has a source and a plan-vs-actual label. |
| `/p/[token]` | **Tracked package link** | See section 7. This is what a recipient opens from an email. |
| `/pages/[slug]` | **Audience pages** (like the Lender page) | Investor, Corporate Wellness, Partner. Admin composes them from blocks (section 5). |
| `/diagrams/mechanism`, `/diagrams/journey` | Interactive diagrams | Dark and light themes, guided steps, present mode. Built as React components with SVG, data-driven from the DB. |
| `/signin`, `/signin/verify` | Auth | Magic link for viewers; password for admins at `/admin/signin`. |

### Admin (role `admin` or `team`)

| Route | Purpose |
|---|---|
| `/admin` | Dashboard (section 9) |
| `/admin/contacts`, `/admin/contacts/[id]` | CRM contacts and organizations (section 8) |
| `/admin/pipeline` | Kanban of stages (section 8) |
| `/admin/investments` | Ledger of commitments and funding (section 10) |
| `/admin/packages`, `/admin/packages/[id]` | Define packages and send them (section 7) |
| `/admin/documents` | Upload and version documents (section 6) |
| `/admin/facts` | The source of truth editor (section 4) |
| `/admin/content` | Pages and blocks editor (section 5) |
| `/admin/tasks` | Follow-ups |
| `/admin/templates` | Email templates |
| `/admin/activity` | Global activity and access log |
| `/admin/settings` | Users, roles, branding, export, danger zone |

Navigation: sticky 56 px header with menu button, "ZIRO Deal Room", and the raise pill. Desktop adds a dark left rail. A skip-to-content link on every page.

## 4. Source of truth: the `facts` system

Every changeable value lives in a `facts` table; pages never contain literal numbers.

```
facts(id, key unique, label, value_json, type [text|number|currency|percent|date|status|list|url|boolean], unit, format, source, status [confirmed|open|superseded], note, updated_by, updated_at)
fact_history(id, fact_id, old_value_json, new_value_json, changed_by, changed_at, reason)
```

- **Tokens:** content text uses `{{raise.target}}`, `{{raise.committed|currency}}`, `{{close.window|date}}`, `{{pct(raise.committed / raise.target)}}`. A safe renderer resolves them server-side (no eval). A missing key renders an amber "[missing: key]" chip and logs a warning.
- **Computed facts:** committed, funded, remaining, percent raised, number of investors, days since launch are computed from `investments` and never typed.
- **Open terms:** a fact with `status=open` shows an amber "Confirm" badge wherever it appears. Resolving it in `/admin/facts` updates every page at once and writes history.
- **Every page shows "Last updated"** from the newest fact or block it renders.
- Provide a Facts Explorer: search, filter by status, bulk import and export as CSV, diff view of history.

Seed the facts from section 1 (keys like `company.name`, `raise.target`, `raise.instrument`, `raise.discount.draft_note`, `raise.discount.oct11`, `raise.interest.draft_note`, `raise.interest.earlier`, `product.tier.starter.price`, `market.peptide.2026`, `study.instamed.tmax_a`, and so on). Seed the conflicts as `status=open` Open Terms 1 to 4.

## 5. Content blocks and audience pages

```
pages(id, slug unique, title, eyebrow, subtitle, audience [public_viewer|investor|partner|corporate|lender], is_published, noindex default true)
blocks(id, page_id, position, type, data_json, visible_to_roles[], updated_at)
```

Block types: `hero`, `stat_cards`, `rich_text` (token-aware Markdown), `table`, `kv_grid`, `timeline`, `steps`, `chart` (bar, line, combo, from a facts list), `documents_list` (filter by topic or codes), `people`, `faq`, `callout` (info, warn, risk), `cta`, `download`, `diagram_embed`, `disclaimer`.

- Drag-and-drop ordering, live preview, duplicate page, publish and unpublish.
- Seed the pages `investor`, `corporate-wellness` and `partner`. The `investor` page follows this structure: headline ask → four key metrics → opportunity → terms grid → evidence → market → management case → team → risks stated plainly → the ask and next step → contact → disclaimer.
- Every page template follows: **eyebrow label → H1 → one-sentence purpose → cards.**
- Each page ends with a note stating where changes happen.

## 6. Documents and versioning

```
documents(id, code unique [D-01…], title, topic, status [executed|in_progress|pending|superseded], description, sort, visible default roles)
document_versions(id, document_id, version int, file_url, file_name, mime, size, sha256, change_note, uploaded_by, uploaded_at, is_current)
```

- **Rule shown on the hub:** "The document on this site is the most recent version. Every version is listed with its date. Earlier versions open for admin only. Uploading a version is the only way a document changes."
- Hub groups by status with counts and collapsible sections: Executed, In Progress, Pending. Pending items show "No version yet". Add a collapsed "Supporting documentation (read-only originals)".
- Detail page: code in mono type, title, current version and date, status badge, file card (Open in new tab, Download), inline preview of PDF and Markdown, versions list with change notes, "Questions" contact.
- Upload flow: drag and drop → auto-increment version → require a change note → compute SHA-256 → mark previous version not current → write audit log → optionally notify recipients of packages that include this document.
- Seed the hub with ZIRO document codes (all Pending until uploaded): D-01 Pitch Book, D-02 Consumer Pitch, D-03 Investor Pitch, D-04 Market Analysis, D-05 Shortcomings and Risks, D-06 TWSI History and Financials, D-07 Plain-English Summary, D-08 Convertible Note (draft), D-09 Pro Forma, D-10 InstaMed White Paper, D-11 InstaMed Supply Agreement, D-12 Telehealth Partner Agreement, D-13 Testing Lab Agreement, D-14 Marketing Starter Kit, D-15 Subscription Agreement, D-16 Corporate Reset Plan.

## 7. Packages and tracked links (the "what did we send" system)

```
packages(id, name, description, audience, created_by, created_at)
package_items(id, package_id, kind [document|page|link], ref_id, position)
package_sends(id, package_id, contact_id, token unique, sent_by, sent_at, channel [email|manual|sms], expires_at, requires_email_match bool, revoked_at, note, snapshot_json)
access_events(id, send_id, contact_id, event [open|view_page|view_doc|download|expire|denied], target, duration_ms, ip_hash, user_agent, created_at)
```

- A **package** is a named bundle (for example "Individual Investor Intro", "Corporate Wellness Pilot", "Partner Diligence") of documents and audience pages.
- A **send** creates a unique, unguessable link `/p/[token]` for one contact. Options: expiry date, require sign-in with the same email, allow downloads yes/no, show a watermark with the recipient's name and email on PDFs and pages.
- **Snapshot:** a send records which document versions were included. If a newer version is uploaded later, the admin sees "Update available" on that send and can re-send in one click.
- **Tracking:** log opens, each page and document viewed, downloads and time on page. Show each contact's activity timeline and a per-send engagement score (opens, documents opened, return visits, time). Hash IPs; do not store raw IPs. Respect Do-Not-Track for analytics beyond the access log required for security.
- **Revoke** a link instantly. Expired or revoked links show a friendly page with a request-access form that creates a task.
- Email sending: pick a template, preview with tokens, send through Resend, and log the message. **Never send automatically. Every send needs an explicit click on a confirmation dialog that shows recipient, package and message.**

## 8. CRM

```
organizations(id, name, type [investor|family_office|corporate|partner|press|advisor|lender], website, notes)
contacts(id, org_id, first_name, last_name, email, phone, title, country, type, source, tags[], accredited_status [unknown|self_certified|verified|not_accredited], consent_status [none|opt_in|opt_out], owner_user_id, stage, stage_changed_at, score, notes, created_at)
stages(id, key, label, position, kind [open|won|lost])
activities(id, contact_id, user_id, type [note|call|email|meeting|stage_change|package_sent|package_opened|document_opened|investment|task|system], summary, body, occurred_at, meta_json)
tasks(id, contact_id, assignee_id, title, due_at, status [open|done|snoozed], priority, created_by)
tags(id, name, color)
```

- **Default stages:** Lead → Contacted → Package sent → Opened → Meeting → Soft-circled → Docs out → Committed → Funded → Passed. Editable in settings.
- **Pipeline Kanban** with drag and drop, counts and dollar totals per column, filter by owner, tag, type, country. Moving a card writes a stage-change activity.
- **Contacts table:** server-side search, sort, filter, saved views, bulk actions (tag, assign, add to package send, export), CSV import with column mapping and duplicate detection by email, CSV export.
- **Contact detail:** header with stage selector, owner and tags; a timeline merging notes, calls, emails, package sends and every access event; the packages they hold with status (sent, opened, last viewed, documents seen); their investments; open tasks; quick actions (Add note, Log call, Send package, Schedule follow-up, Record commitment).
- **Automations (simple, configurable, off by default):** when a package is opened for the first time, move the stage to Opened and notify the owner; when a send is not opened after N days, create a follow-up task; when a commitment is recorded, move to Committed. All automations log to activity.
- **Reminders:** a daily digest email to each owner (Vercel Cron) listing due tasks and new opens.
- **Accredited and consent fields** are required before a package containing offering documents can be sent to that contact. Block the send with a clear message if missing.

## 9. Admin dashboard (`/admin`)

- **Raise tracker:** big progress bar and thermometer for committed and funded vs target; remaining; number of investors; average check; days since launch; chart of cumulative commitments by week.
- **Pipeline funnel:** count and dollars by stage; conversion rates between stages.
- **Engagement:** packages sent this week, opens, most-viewed documents, "hot" contacts (opened 2+ times in 7 days), "gone cold" (sent, not opened after 7 days).
- **Today:** tasks due, new opens, expiring links.
- **Open Terms:** count of facts still marked open, linking to them.
- **Recent activity feed.**

## 10. Investments ledger

```
investments(id, contact_id, amount, currency default USD, instrument, status [indicated|committed|docs_sent|signed|funded|withdrawn], committed_at, signed_at, funded_at, wire_ref, accredited_verified bool, terms_snapshot_json, notes, created_by)
```

- Tracker totals: `committed` = status in (committed, docs_sent, signed, funded); `funded` = status funded. Show both and the gap to the target.
- Recording an investment writes an activity, updates the stage and refreshes every page that renders the totals.
- Edits create an audit trail. Withdrawn amounts drop out of totals but remain visible.
- **Public visibility is a switch:** the raise pill and `/raise` show totals only when `settings.show_raise_progress = true`. Never show individual investor names or amounts to other investors.
- **Terms snapshot:** each investment stores the note terms (discount, interest, cap) that applied when it was recorded, so later changes to the facts do not rewrite what a person agreed to.

## 11. Security, privacy and compliance (non-negotiable)

- Every route, server action and API handler checks the session and role **on the server**. Viewers can read only content included in a package shared with them or published for their role. Test this with Playwright.
- Admin pages are never reachable by a viewer, even by guessing URLs. No admin data in client bundles.
- Rate-limit sign-in, magic-link requests, token lookups and form posts. Constant-time token comparison. Tokens are 32+ bytes random, stored hashed.
- CSRF protection on all mutating routes; secure, httpOnly, sameSite cookies; strict CSP; HSTS; `X-Robots-Tag: noindex, nofollow` and a robots.txt that disallows everything.
- Private files only through signed, expiring, logged URLs. Never expose Blob URLs publicly.
- Audit log for every admin write (who, what, before, after, when). Append-only.
- Store minimum personal data. Provide contact delete and export for data requests.
- **Securities disclaimers:** a persistent footer reading "Confidential. For discussion with accredited investors only. Not an offer to sell or a solicitation of an offer to buy securities. Forward-looking figures are management plans, not guarantees." Show it on every page and in every email template.
- **Gate offering documents** (note, subscription agreement) behind accredited status and consent. Because this raise is expected to run privately to people we already know, include an admin warning banner: "Do not publicly advertise this site. Have securities counsel confirm the offering exemption and who may receive this material."
- Label plan figures "management case, not a forecast" automatically wherever a fact has type `projection`.
- Never include secrets in the repo. Provide `.env.example` only.

## 12. Visual design

Mirror the structure of a clean deal-room, adapted to ZIRO:

- **Type:** "Helvetica Neue" with Inter as the web fallback (load Inter via `next/font`); JetBrains Mono for document codes and numbers in tables. H1 28 px bold with tight tracking (−0.02em); eyebrow labels 12 px uppercase with 0.12em tracking; numbers large, labels small.
- **Color tokens (CSS variables, light and dark):** brand blue `#0071E3`, bright blue `#2997FF`, ink `#1D1D1F`, muted `#6E6E73`, ground `#F5F5F7`, card `#FFFFFF`, border `#D2D2D7`, amber `#FF9F0A` for "Confirm" and urgency, red only for destructive actions. A 5-step blue scale for charts. Provide a dark theme that follows the system.
- **Shape:** 8 px base radius, 16 px on feature cards, three soft elevation levels, 1 px borders.
- **Shell:** sticky 56 px translucent header with the raise pill; desktop dark navy left rail (`#0B1220`) with icons and labels; mobile hamburger sheet.
- **Components:** status pills (Executed, In Progress, Pending, Delivered, Outstanding, Open, Confirmed, Superseded) with consistent colors; KPI cards that link to their owning page; tables that collapse into cards on mobile; collapsible sections; toast confirmations; empty states with a clear next action.
- **Motion:** subtle only (150 to 200 ms). Respect `prefers-reduced-motion`.
- **Accessibility:** WCAG AA contrast, visible focus rings, keyboard navigation for the Kanban (with move buttons as a drag alternative), labelled form fields, 44 px touch targets.
- **Mobile first.** Every page must work at 360 px wide.
- **Imagery:** use the ZIRO brand renders I will drop into `/public/brand` (hero particle render, phone render, absorption render). Until then, use a neutral gradient. No stock photos.

## 13. Workflow: build, push, deploy

**Phase 1 — Scaffold.** Create the Next.js project `ziro-dealroom`, install the stack, set up Tailwind tokens, shadcn components, ESLint, Prettier, Vitest, Playwright, and a `README.md` with setup steps.
**Phase 2 — Data.** Write the Drizzle schema for every table above, migrations, and an idempotent `pnpm db:seed` with the facts, pages, blocks, document placeholders, default stages and a demo admin created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables (never hard-coded).
**Phase 3 — Auth and shell.** Auth.js, roles, middleware, header, rail, footer disclaimer.
**Phase 4 — Public pages** from facts and blocks.
**Phase 5 — Documents and files.**
**Phase 6 — CRM, pipeline, tasks, activities.**
**Phase 7 — Packages, tracked links, access events, email.**
**Phase 8 — Investments ledger, dashboard, raise tracker wiring.**
**Phase 9 — Diagrams, polish, accessibility pass, performance pass.**
**Phase 10 — Tests, then deploy.**

**GitHub (ask me before running anything that needs my credentials):**
1. `git init`, add `.gitignore` (node_modules, .env*, .next, Blob tokens), commit in logical steps with clear messages.
2. Create a **private** repository named `ziro-dealroom` under my account using the GitHub CLI (`gh repo create ziro-dealroom --private --source=. --push`). If `gh` is not authenticated, stop and tell me to run `gh auth login`. Do not ask me to paste tokens into chat.
3. Add a GitHub Action: install, lint, typecheck, unit tests, build on every push and pull request.

**Vercel (ask me before running anything that needs my credentials):**
1. Use the Vercel CLI: `vercel link`, then create the project from the GitHub repo. If not logged in, stop and tell me to run `vercel login`.
2. Provision **Neon Postgres** and **Vercel Blob** through the Vercel integrations so their environment variables are injected.
3. Set these environment variables for Production and Preview (I will provide the values; never print them): `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `CRON_SECRET`, `NEXT_PUBLIC_APP_NAME`.
4. Run migrations and the seed against production once, then deploy with `vercel --prod`.
5. Add the Vercel Cron for the daily digest and the stale-send check, protected by `CRON_SECRET`.
6. Enable Vercel's deployment protection for Preview deployments.
7. Print the production URL, then run the smoke tests below against it.

## 14. Acceptance tests (run all; report pass or fail for each)

1. A viewer cannot open any `/admin` URL, even when guessing it; the API returns 403.
2. A viewer sees only documents and pages in packages shared with them.
3. Editing the fact `raise.target` in `/admin/facts` changes every page that shows it, with no redeploy, and writes history.
4. A fact marked open shows an amber "Confirm" badge on every page that uses it; resolving it removes the badge everywhere.
5. Uploading a new version of D-03 makes it the current version, keeps the old one visible to admins only, and flags "Update available" on earlier sends.
6. Creating a send produces a unique link; opening it logs an `open` event, the contact moves to "Opened" if automation is on, and the owner is notified.
7. Revoking a link makes it show the expired page immediately.
8. A send to a contact with unknown accredited status is blocked for packages that contain offering documents.
9. Recording a $50,000 investment as committed updates the raise pill, `/raise`, the dashboard and the contact timeline; marking it withdrawn removes it from totals.
10. Dragging a card in the pipeline writes a stage-change activity and updates dollar totals.
11. CSV import of 200 contacts with 10 duplicate emails reports duplicates and imports the rest.
12. Rate limiting blocks the 11th magic-link request in a minute from one IP.
13. Lighthouse: accessibility ≥ 95 and performance ≥ 85 on `/`, `/documents`, `/admin`; every page usable at 360 px.
14. `robots.txt` disallows all; every response includes `X-Robots-Tag: noindex`.
15. The securities disclaimer appears on every page and in every email template.
16. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and the Playwright suite all pass in CI.

## 15. When you finish, give me

1. The GitHub repository URL and the Vercel production URL.
2. A list of every environment variable still needing a value from me.
3. The admin sign-in steps.
4. A 10-step "how I use it" guide: add a contact, build a package, send it, watch it open, log a call, record a commitment, upload a new document version, resolve an open term, export the CRM, revoke a link.
5. A list of anything you could not complete or had to change, and why.

Ask me a question only when you are blocked. Otherwise choose the sensible default, state it in the README under "Decisions", and continue.
