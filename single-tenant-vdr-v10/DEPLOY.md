# Deployment Guide: Single-Tenant Virtual Data Room (VDR)

This guide documents the single-command workflow for deploying an isolated, dedicated Virtual Data Room on Vercel, Neon Postgres, and Cloudflare R2 / AWS S3 for a new M&A transaction.

---

## 🏗️ The Single-Tenant Mandate

```
Deal A (Project Cliff)       Deal B (Project Apex)        Deal C (Project Summit)
├── Vercel: cliff.vdr.app    ├── Vercel: apex.vdr.app     ├── Vercel: summit.vdr.app
├── Neon DB: db-cliff        ├── Neon DB: db-apex         ├── Neon DB: db-summit
├── R2 Bucket: r2-cliff      ├── R2 Bucket: r2-apex       ├── R2 Bucket: r2-summit
└── Secrets: env-cliff       └── Secrets: env-apex        └── Secrets: env-summit
```

**Never deploy multiple deals onto the same database or object bucket.** Complete tenant isolation eliminates cross-tenant data leakage risks, multi-tenant row-level security bugs, and unauthorized document cross-pollination.

---

## 📋 Pre-Requisites

- Node.js >= 20.x and npm
- Vercel CLI (`npm i -g vercel`)
- Neon Account (or PostgreSQL 15+ database)
- Cloudflare R2 or AWS S3 Bucket with read/write credentials

---

## 🚀 Step 1: Provision New Deal Repository

Run the automated provisioning CLI to generate the deal configuration and data store:

```bash
# Example for a $12.5M Enterprise Value Acquisition
npm run provision -- --codename project-olympus --name "Project Olympus Acquisition" --tev 12500000
```

This creates:
- Initialized `.data/vdr-store.json` with root decimal filerooms
- Genesis SHA-256 block for the immutable audit trail
- Default sponsor, seller, and buyer syndicate roles

---

## 🗄️ Step 2: Provision Dedicated Cloud Resources

### 1. Neon PostgreSQL Database
1. Create a new Neon project: `vdr-deal-<codename>`.
2. Copy the pooled connection string: `postgres://<user>:<password>@<host>/<dbname>?sslmode=require`.

### 2. Cloudflare R2 / AWS S3 Bucket
1. Create a new isolated bucket: `vdr-storage-<codename>`.
2. Configure CORS to allow direct-to-storage browser uploads:
```json
[
  {
    "AllowedOrigins": ["https://*.vercel.app", "https://your-deal-domain.com"],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3600
  }
]
```
3. Generate S3 API tokens (`S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_BUCKET`).

---

## ⚙️ Step 3: Environment Variables

Set the following variables in `.env.local` or the Vercel Project Settings:

```env
# Deal Identification
DEAL_CODENAME="project-cliff"
DEAL_NAME="Project Cliff Consolidated Acquisition"

# Isolated Database
DATABASE_URL="postgres://user:password@ep-cool-fog-12345.us-east-2.aws.neon.tech/vdr_db?sslmode=require"

# Isolated Object Storage
S3_BUCKET="vdr-storage-project-cliff"
S3_REGION="auto"
S3_ENDPOINT="https://<account_id>.r2.cloudflarestorage.com"
S3_ACCESS_KEY_ID="<your_r2_access_key>"
S3_SECRET_ACCESS_KEY="<your_r2_secret_key>"

# Security & Session
SESSION_SECRET="<64_character_random_hex>"
MFA_ENFORCED="true"
```

---

## 🚢 Step 4: Deploy to Vercel

```bash
# Link to new dedicated Vercel project
vercel link

# Push environment variables
vercel env pull

# Deploy production build
vercel --prod
```

---

## ✅ Step 5: Post-Deployment Verification Triad

Run the following validation checks against the live production deployment:

### 1. Pre-Flight Test Suite
```bash
npm test
```
*Must pass 100% with zero failing assertions.*

### 2. Live HTTP Route Smoke Test
```bash
# Check headers (Strict-Transport-Security, X-Frame-Options, CSP)
curl -I https://<your-vercel-deployment>.vercel.app

# Verify decimal fileroom index responds with 200
curl -I https://<your-vercel-deployment>.vercel.app/filerooms
```

### 3. Competitor Q&A Isolation Test
1. Log in as Marcus Vance (Apex Capital Syndicate, Team Alpha).
2. Submit a test question.
3. Switch perspective to Elena Rostova (Zions Credit Facility, Team Beta).
4. Verify that Team Alpha's question is **completely hidden** and unindexed.

---

## 🔒 Step 6: Deal Close-Out & Archival Protocol

When the transaction closes or expires:
1. Navigate to `/admin`.
2. Under **Deal Close-Out Archive & Irreversible Purge**, enter the exact deal codename.
3. Click **Confirm Permanent Close-Out**.
4. The system automatically:
   - Exports the full cryptographic SHA-256 audit ledger to `~/Downloads`.
   - Exports the complete document inventory with checksums to `~/Downloads`.
   - Transitions the project to `archived` (read-only mode).
   - Deactivates all outside reviewer credentials.
