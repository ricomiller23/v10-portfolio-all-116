# Single-Tenant Virtual Data Room (VDR) • Datasite Architecture Reference

An institutional-grade, single-tenant Virtual Data Room (VDR) and M&A Deal Cockpit built with Next.js (App Router), TypeScript, and cryptographically verified audit trails. Deployed **once per deal** with dedicated database, storage, secrets, and zero cross-deal data leakage.

---

## 🏛️ Reference Product & Architecture Principles

- **Reference Gold Standard**: Datasite Diligence™
- **Tenancy Model**: Single-Tenant (1 deal = 1 Vercel project, 1 Neon Postgres database, 1 Cloudflare R2 bucket, 1 dedicated environment).
- **Indexing Standard**: Datasite Decimal Index Tree (`1.0`, `1.1`, `1.1.1`, `1.4.2`).
- **Authorization Gate**: Single deterministic server-side gate (`lib/auth/authorize.ts`) enforcing strict deny-by-default, mandatory NDA gating, and competitor buyer group isolation.
- **Dynamic Watermarking**: Server-side burned via `pdf-lib` onto every page (`CONFIDENTIAL • {email} • {timestamp} • {ip}`) prior to issuing controlled presigned streaming tokens.
- **Cryptographic Audit**: Tamper-evident SHA-256 hash-chain ledger (`previousHash + payload -> eventHash`) with real-time verification and CSV export.
- **M&A Deal Cockpit**: Dedicated Deal Intelligence module tracking multi-target milestones (Rocmont, Salisbury, Flood Pros), live exclusivity countdowns (30/14/7/3-day alerts), executed extension checkers, and the Good/Bad/Ugly findings register.

---

## 📁 Repository Structure

```
├── deal.config.ts             # Central deal configuration (Project Cliff preset)
├── next.config.ts             # Strict CSP, HSTS, anti-framing headers
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript compiler config
├── db/
│   ├── schema.ts              # Drizzle ORM PostgreSQL schema (9 tables)
│   └── index.ts               # Unified store & atomic persistence layer
├── lib/
│   ├── auth/
│   │   ├── authorize.ts       # Single deterministic authorization gatekeeper
│   │   └── session.ts         # User session & perspective simulator
│   ├── audit/
│   │   ├── verify.ts          # Pure SHA-256 hash-chain verification & computation
│   │   └── hash-chain.ts      # Immutable audit event recorder
│   ├── deal-engine/
│   │   └── countdown.ts       # Multi-target exclusivity countdown & metrics
│   ├── storage/
│   │   └── s3-client.ts       # S3/R2 direct upload presigner & byte storage
│   └── watermark/
│       └── watermark-pdf.ts   # pdf-lib server-side watermark engine
├── app/
│   ├── globals.css            # Institutional navy/slate Datasite design system
│   ├── layout.tsx             # Root layout with top nav, role switcher, security bar
│   ├── page.tsx               # Overview dashboard & KPI cards
│   ├── filerooms/             # Decimal index tree, document browser & upload
│   ├── viewer/[docId]/        # Controlled PDF viewer with anti-download protection
│   ├── deal-intelligence/     # M&A deal cockpit & Good/Bad/Ugly findings
│   ├── qna/                   # Competitor-isolated Q&A workflow & approvals
│   ├── trackers/              # Diligence request list checklist
│   ├── audit/                 # Cryptographic hash-chain audit ledger
│   ├── analytics/             # 3-Group analytics (Reviewers, Security, Velocity)
│   ├── nda/                   # Mandatory click-through NDA gate
│   ├── login/                 # MFA challenge & role simulator
│   └── api/                   # 11 RESTful endpoints for document & deal actions
├── scripts/
│   ├── new-deal.ts            # Automated single-command deal provisioner
│   └── seed.ts                # Project Cliff deal room seeder
└── tests/
    ├── auth-matrix.test.js    # Exhaustive authorization & lifecycle tests
    └── audit-hash-chain.test.js # Cryptographic tamper verification tests
```

---

## 🚀 Quick Start

### 1. Installation & Dependency Check
```bash
npm install
```

### 2. Run Test Suite
```bash
npm test
```
*Validates 9 critical assertions across authorization matrices, NDA gates, competitor isolation, and hash-chain tamper detection.*

### 3. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3005](http://localhost:3005) to review the live data room.

### 4. Build for Production
```bash
npm run build
```

---

## 🔒 Security Architecture Highlights

1. **Deny-by-Default Authorization (`lib/auth/authorize.ts`)**:
   - Zero access granted without explicit matching grant.
   - Lifecycle state checks: When deal is in `setup`, outside reviewers are locked out.
   - Competitor buyer isolation: Reviewers from Team Alpha cannot view or search questions submitted by Team Beta.
2. **Server-Burned Watermarking**:
   - Watermarks are burned into the binary PDF streams before leaving the server. No client-side CSS inspection or browser DevTools can remove them.
3. **Cryptographic Tamper-Evident Ledger**:
   - Every read, view, download, Q&A inquiry, and permission modification generates a chained SHA-256 event hash.
   - Built-in verification engine flags any modified entry or sequence break with 100% precision.
4. **Deal Close-Out & Archival**:
   - Double-confirmation purge requiring typed deal codename.
   - Automatic cryptographic export of complete audit log and inventory checksums to `~/Downloads`.

---

## 📜 Standing Rules Compliance

- **Truth Over Completeness**: Unknown facts render as "Not yet sourced". No artificial values.
- **Every Fact Has a Receipt**: Document index links, SHA-256 checksums, and source page references accompany all data.
- **One Source of Truth**: All runtime figures (countdowns, totals, rollover percentages) compute dynamically from `deal.config.ts` and the atomic data store.
- **Zero-Interruption Deployment**: Fully autonomous execution without interactive prompts.
