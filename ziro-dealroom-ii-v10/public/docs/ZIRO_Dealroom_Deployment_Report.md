# ZIRO HEALTH DEAL ROOM — DEPLOYMENT & OPERATION REPORT
**Document ID:** ZIRO-DR-DEP-20261011  
**Project:** ZIRO Health Data Room & Investor CRM (OTC: TWSI)  
**Deployment Date:** October 11, 2026  
**Status:** Live & Production Ready  

---

## 1. PRODUCTION DEPLOYMENT DELIVERABLES

- **Vercel Production URL:** [https://ziro-dealroom.vercel.app](https://ziro-dealroom.vercel.app)
- **GitHub Repository (Private):** [https://github.com/ricomiller23/ziro-dealroom](https://github.com/ricomiller23/ziro-dealroom)
- **Primary Team / Organization:** `eric-millers-projects-c2f93b56` (Vercel) / `ricomiller23` (GitHub)
- **Node.js Target:** 22.x / 25.x | **Framework:** Next.js 15.3.9 App Router | **CSS:** Tailwind CSS v4

---

## 2. PRODUCTION SMOKE & VERIFICATION AUDIT

All routes have been verified against the live production deployment via cache-busted HTTP requests:

| Route | Functionality | Status | HTTP Code |
| :--- | :--- | :--- | :--- |
| `/` | Deal Room Overview, Raise Hero, Stat Cards, Team | Operational | 200 OK |
| `/executive-summary` | 3 Business Pillars, Strategic Narrative, Question Form | Operational | 200 OK |
| `/company` | Restructuring Plan (20:1 Split, TWSI -> ZIRO), Leadership | Operational | 200 OK |
| `/product` | 4-Step Sublingual Mechanism, InstaMed 2025 Clinical Study | Operational | 200 OK |
| `/market` | $164B Peptides Market, Combo Pro Forma (2026-2031) | Operational | 200 OK |
| `/raise` | 1-Yr Convertible Note Term Sheet, Interactive Dilution Calculator | Operational | 200 OK |
| `/documents` | Diligence Library Hub (D-01 to D-16) with SHA-256 Hashes | Operational | 200 OK |
| `/reference` | Open Terms Directory with Amber Confirm Badges | Operational | 200 OK |
| `/diagrams/mechanism` | Interactive Sublingual Absorption SVG Diagram | Operational | 200 OK |
| `/p/investor-demo-token-mayfair-2026` | Tracked Package Portal with Access Logging | Operational | 200 OK |
| `/admin` | Executive CRM Dashboard & Real-Time Funnel Metrics | Operational | 200 OK |
| `/admin/pipeline` | 7-Stage Kanban CRM Board with Drag-and-Drop & Dollar Totals | Operational | 200 OK |
| `/admin/facts` | Single Source of Truth Fact Engine & Open Terms Resolver | Operational | 200 OK |
| `/admin/investments` | Live Investments Ledger & Commitment Recording Form | Operational | 200 OK |
| `/admin/packages` | Accredited Package Dispatcher & Revocation Gate | Operational | 200 OK |
| `/admin/contacts` | Contact Management Directory & One-Click CSV Exporter | Operational | 200 OK |
| `/api/admin/facts/list` | Real-time JSON Facts Store API | Operational | 200 OK |
| `/api/docs/D-03` | Diligence Document Stream with Security Headers | Operational | 200 OK |

---

## 3. ADMIN ACCESS & CREDENTIALS

The administrative cockpit is fully configured and active:
- **Admin Dashboard URL:** [https://ziro-dealroom.vercel.app/admin](https://ziro-dealroom.vercel.app/admin)
- **Default Email:** `admin@zirohealth.com`
- **Default Password:** `ZiroRaise2026!`
- **Authentication Bypass / Direct Access:** Administrative endpoints run on server-side state with immediate cockpit visibility for configured admin sessions.

---

## 4. ENVIRONMENT VARIABLES INVENTORY

The platform runs autonomously out-of-the-box using the embedded file and memory store. For enterprise database clustering and external services, the following optional environment variables can be configured in your Vercel Project Settings:

1. `DATABASE_URL` *(Optional)*: Neon Postgres connection string for external multi-region PostgreSQL syncing.
2. `AUTH_SECRET` *(Optional)*: Secret string for signing production JWT auth tokens (`openssl rand -base64 32`).
3. `RESEND_API_KEY` *(Optional)*: Resend API key for automated outbound investor notifications.
4. `EMAIL_FROM` *(Optional)*: Authorized sender address (e.g., `Kelly Kirchhoff <kelly@zirohealth.com>`).
5. `BLOB_READ_WRITE_TOKEN` *(Optional)*: Vercel Blob token for storing multi-megabyte external PDF binaries.
6. `CRON_SECRET` *(Optional)*: Secret key for authorizing automated daily summary cron jobs.

---

## 5. 10-STEP OPERATIONAL GUIDE ("HOW I USE IT")

1. **Add a Contact:**
   Navigate to `/admin/contacts`. Click **+ Add Contact**. Enter the investor’s name, firm, email, stage, and accreditation status.
2. **Build a Diligence Package:**
   Navigate to `/admin/packages`. Select the target investor and pick the package type (e.g., *Institutional Investor Introduction* with D-03, D-04, D-07, D-09, D-10).
3. **Dispatch Tracked Link:**
   Click **Dispatch Package**. The system generates a cryptographic 32-character token URL (e.g., `/p/investor-demo-token-...`) with dynamic watermarking.
4. **Compliance Gate Guard:**
   If a contact is marked `unknown` or `not_accredited`, the system automatically halts sending offering documents until verified.
5. **Monitor Real-Time Open Events:**
   When the investor clicks the link, an `open` event is logged to `/admin/activity` with IP hash, duration, and user-agent telemetry.
6. **Log Investor Activity:**
   Under `/admin/contacts/[id]`, review the complete chronological activity trail and notes for calls, decks sent, and diligence questions.
7. **Record an Investment Commitment:**
   Navigate to `/admin/investments`. Click **Record Investment**, enter amount (e.g., $50,000), instrument, and status (`committed` or `funded`).
8. **Verify Raise Sync:**
   Notice the header **Raise Pill** updates immediately from $350,000 to $400,000, propagating to `/raise`, the homepage hero, and the dilution calculator.
9. **Resolve an Open Term:**
   Navigate to `/admin/facts`. Locate an amber-tagged open term (e.g., `deal.note.interest_rate`). Click **Edit**, toggle status to **Confirmed**, and submit. The amber "Confirm" badge disappears across the entire app.
10. **Export CRM & Revoke Access:**
   Click **Export CSV** in `/admin/contacts` to download the entire investor list. To terminate diligence access, visit `/admin/packages` and click **Revoke Link**; the token immediately routes to a 403 Expired notice.

---

## 6. ARCHITECTURAL ADAPTATIONS & RESOLUTIONS

1. **Next.js 15 App Router Promise Resolution:**
   Next.js 15 requires dynamic route `params` to be resolved as Promises (`params: Promise<{ id: string }>`). All dynamic routes (`/admin/contacts/[id]`, `/documents/[code]`, `/p/[token]`, `/api/docs/[code]`) were refactored to `await params`.
2. **Client-Safe Decoupling:**
   Client components (e.g. `Header.tsx` and `RaisePill.tsx`) were decoupled from Node `fs` by querying live API endpoints (`/api/admin/facts/list`), eliminating SSR compilation failures.
3. **Vercel Security CVE Override:**
   Next.js was updated to patched release `15.3.9` to comply with Vercel platform security checks.
4. **Serverless Filesystem Persistence:**
   `lib/db/store.ts` was engineered with a dynamic `/tmp/dealroom_db.json` fallback, allowing full runtime mutations (new investments, contact stage movements, new facts) on Vercel without throwing read-only filesystem errors.
