# Analysis of dealflow.onlibtc.com (the "Onli Bitcoin Deal Room")

Reviewed 11 Oct 2026 while signed in. I read the structure, copy patterns, components and data behavior. The deal figures belong to Onli and Byond; none are reused in the ZIRO prompt.

**What I could not see:** the browser pane was narrow (about 530 px), so I saw the mobile layout only. The desktop layout (a dark left rail) is inferred from the site's CSS variables (`--rail`, `--sidebar`). The PDFs and the other linked sites (financials, business plan, showcase, docs) were not opened.

---

## 1. What the site is

A private, link-shared **deal room / data room** for one transaction. It serves three audiences from one codebase:

1. **The deal team** (both sides, legal, execs): a live dashboard of status, money, documents and dates.
2. **Counterparties** reading the "whole deal in one document" (Executive Summary, Reference).
3. **A lender**: a dedicated one-page pitch (`/lender`) with its own sign-in (`/lender/signin`).

Its guiding principle, stated on the pages: **"Figures render from the source of truth."** Numbers are not typed into pages. They come from one data store and are rendered everywhere. Documents change only by uploading a new version. Negotiation happens outside the site ("Discussion and changes to terms happen outside the deal room").

## 2. Technical fingerprint

- Single-page app, Vite bundle (`/assets/main-*.js`), client-side routing.
- tRPC API at `/api/trpc/` with these procedures: `auth.me` (who is signed in), `site.state` (the global facts and status), `hub.attachments` (document files), `money.state` (the money numbers), `market.btcPrice` (live price from a Coinbase spot API).
- Every page calls `auth.me` and `site.state`. Each page adds one data call of its own.
- Roles: at least public/team and admin. Earlier document versions "open for admin only".
- Static companion pages, for example an interactive diagram at `/diagrams/fund-ob-obtc-flow.html` with Dark/Classic, Live, Present and Export buttons, a guided "story" mode and path/map/lens controls.
- Separate sibling sites for financials, business plan, showcase and developer docs, linked from Reference and Money. They are not part of this app.

## 3. Page-by-page

### Global shell (all pages)
- **Sticky 56 px header**: menu button, "Onli Bitcoin Deal Room", and a **countdown pill** ("4d to close · 15 Oct 2026") that links home. It turns amber as the date nears.
- **Navigation (7 items):** Home, Reference, Executive Summary, IP Portfolio, Technology, Money, Documents, Lender.
- **Page template:** small uppercase eyebrow → H1 → one-sentence purpose → content in white rounded cards on a pale blue-gray ground. Max width 1280 px, 16 px mobile gutters.
- **Footer note** on key pages that says where changes happen.
- Skip-to-content link (accessibility).

### Home (`/`) — "Deal Overview"
**Objective:** one screen that tells anyone the state of the deal.
- Two-sentence summary of the deal.
- **Headline stat cards**, each linking to the page that owns the number: Closing (days left + date + governing amendment), Bitcoin price (live, timestamped), Buyer, Seller, Structure, Patent family, Valuation, Financial projections (external link), Total consideration, Cash due at close, Senior facility, Custom software, Letter of intent, APA, Licence suite, Acquisition agreement.
- **People cards:** four contacts by role (executive, legal, admin) with email links.
- **Documents summary:** counts of Executed / In Progress / Pending, plus the five most recently updated documents with code, title and status badge, and an "Open the hub" link.
- **Site Sections list:** one line per page describing what it contains.
- Closing line: "The document on this site is the most recent version."

### Executive Summary (`/executive-summary`)
**Objective:** the entire deal as one readable document.
- Renders a long structured document: breakthrough, problem, solution (four pillars), parties, what is acquired, transaction structure table, valuation, financing and use-of-proceeds table, revenue model, key dates, questions-to-whom, "Why now".
- Subtitle says figures render from the source of truth, so edits to the facts flow into this text.
- Pattern to copy: **"Questions" block that routes each type of question to a named person.**

### IP Portfolio (`/ip-portfolio`)
**Objective:** prove what is being bought.
- Four KPI cards (patents, trademarks, domains, appraised value).
- A featured appraisal card with the key facts and "Open the opinion (PDF)" and "Summary page" buttons.
- **Patent table:** internal docket, number, title, status date, "Open PDF".
- **Trademark table:** mark, serial number, classes, status, three milestone dates.
- Domain list with transfer note, code-repository card (open-source inventory, showcase links).
- A "Documents" list scoped to this topic (D-04, D-03, D-13, D-14, D-17).
- Pattern to copy: **each page shows only the documents that relate to its topic, pulled from the central hub by code.**

### Technology (`/technology`)
**Objective:** explain how the product works and where each software deliverable stands.
- **7-step lifecycle** (Join → Fund → Make → List → Buy → Unmake → Redeem). Each step has a title, a one-line subtitle, an explanation, the system that does it and any fee.
- "What runs it": the licensed and owned components.
- **Fund-flow diagram card** that opens the interactive diagram.
- **Deliverables tracker:** "4 / 7 delivered", with each deliverable (S-01…S-07) showing version, date and a Delivered / Not yet delivered badge.
- Licensed-technology cards and read-only supporting documents.
- Scope note listing which page holds what.

### Money (`/money`)
**Objective:** every dollar, in one place.
- Three stand-alone headline cards: paid to date, cash due at close, note.
- Purchase-price ledger rows with a status badge (Paid, Due at close).
- **Vendor-costs table** with one-time amount, usage-based fee and Outstanding status; a computed total.
- Financing card: the loan and its use of proceeds, with a computed total and a reconciliation note.
- Lender review document card with a download button.
- Links to the buyer's own financial model and business plan, with a disclaimer that figures there are not repeated on this site.

### Documents (`/documents`) and `/documents/D-xx`
**Objective:** the single source for every deal document.
- Rule at the top: the document shown is the latest version; every version is listed with its date; earlier versions are admin-only; **uploading a new version is the only way a document changes.**
- **Grouped by status with counts:** Executed (5), In Progress (7), Pending (12), each collapsible.
- Each row: code (D-01…D-24), title, version, date, one-line note, status badge.
- "Pending" documents have "No version yet", so the roadmap of what must still be produced is visible.
- A collapsed "Supporting documentation (read-only originals)" section.
- **Document detail page:** code, title, current version and date, status badge, file card with "Open in new tab" and "Download", an inline rendered text of the document, a **versions list** (current marked, superseded labeled, each with a change note), and a "Questions" contact.

### Reference (`/reference`)
**Objective:** a lookup table for every term, with status and date.
- Sections: Transaction, Convertible Note, Sold and Licensed, Vendor Costs, Financing, Dates, Valuation, Indemnity and Risk, Links and Feeds.
- Each row is a label and value; some rows carry a status ("Superseded", "Expired", "Pending").
- "Last updated" date at the top.
- "Links and Feeds" lists every external site and the live API feed the site uses.
- Pattern to copy: **this is the place where open or disputed terms are visible, so nobody quotes a stale number.**

### Lender (`/lender`, sign-in at `/lender/signin`)
**Objective:** one page that sells a specific counterparty on a specific ask.
- Gated by its own sign-in. Buttons: "Export PDF" and "Acquisition Agreement PDF".
- Structure: headline ask → four key-metric cards → the opportunity → the facility terms grid → the acquisition agreement → collateral list → credit metrics → the business → underwriting considerations (risks stated honestly) → the case for the facility → an analogy ("another way to see it") → next step and contact → confidentiality disclaimer.
- Pattern to copy: **a different audience gets a different curated page, drawn from the same facts.** For ZIRO this becomes an Investor page, a Partner page and a Corporate-wellness page.

### Fund-flow diagram (`/diagrams/fund-ob-obtc-flow.html`)
**Objective:** show the money mechanics visually.
- Dark and classic themes, live mode, present mode, export, three guided scenarios, play-story, pan/zoom, domain lanes and a "Canon" rules panel.
- For ZIRO this becomes the **mechanism diagram** (orally dissolvable delivery) and the **customer-journey diagram** (test → results → telehealth → products).

## 4. Visual system

- **Type:** Montserrat for UI (H1 24 px mobile, bold, tight tracking); JetBrains Mono for codes (D-24, S-05).
- **Color:** a single blue hue (about 258° in OKLCH) used at several lightnesses for brand, tints, chart steps, and phase colors; ground `oklch(97.2% .005 258)`, cards white, borders `oklch(90% .008 258)`, amber for urgency, red reserved for destructive actions.
- **Shape and depth:** 8 px base radius, cards with 3 soft elevation levels, sticky translucent header with a 1 px border, dark navy rail for navigation on desktop.
- **Status language:** small pill badges (Executed, In Progress, Pending, Delivered, Outstanding, Paid, Superseded).
- **Density:** generous cards, uppercase eyebrow labels, one idea per card, numbers large and labels small.

## 5. What it does well

1. One source of truth feeding every page.
2. Every page answers a single question and says so in its subtitle.
3. Honest status everywhere: pending items are shown, open terms are listed.
4. Document versioning with a clear rule.
5. Different pages for different audiences.
6. Contact routing: it says who to ask about what.

## 6. What it lacks (what you want to add for ZIRO)

- **No CRM.** It cannot tell you who has seen what, who is warm, who committed, or what to follow up on.
- **No investment tracker.** Money shown is the deal's own, not a raise being filled.
- **No access analytics.** No record of who opened which document, when, for how long.
- **A shared password or single role split**, rather than a link and login per recipient.
- **No package concept.** You cannot send a defined set of documents to a person and know what they got.
- **Editing happens outside the UI.** There is an admin role, but the content workflow is not visible to the team.

## 7. How the ZIRO version maps

| Onli page | ZIRO page | Notes |
|---|---|---|
| Home | Overview | Raise progress bar replaces the countdown; shows target, committed, funded, days since launch. |
| Executive Summary | Executive Summary | Renders from facts. |
| IP Portfolio | Company and Assets | InstaMed agreement, brand, domains, TWSI corporate status. |
| Technology | Product and Science | Orally dissolvable mechanism, InstaMed study, testing partner, deliverables tracker. |
| Money | The Raise | Terms, use of proceeds, live commitments and funded totals from the CRM. |
| Documents | Documents | Same versioning rules, plus per-package sharing. |
| Reference | Reference and Open Terms | Where the 20% vs 50% discount and 100% vs 20% interest conflicts are visible until resolved. |
| Lender | Investor page, Partner page, Corporate wellness page | One curated page per audience. |
| Diagram | Mechanism and customer-journey diagrams | |
| (none) | **Admin: CRM, Packages, Tracker, Tasks** | New. |
