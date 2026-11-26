# Security Architecture & Threat Model

This document outlines the security controls, adversary threat models, and architectural boundaries governing the single-tenant Virtual Data Room (VDR).

---

## 🎯 Threat Model & Adversary Profiles

| Adversary Profile | Objective | Mitigation Architecture |
|---|---|---|
| **Competing Bidding Syndicate** | Inspect another buyer's questions, valuation focus, or diligence concerns. | **Strict Team Isolation**: Server-side queries filter by `submittingTeamId = user.teamId`. Outside buyers cannot view or enumerate competitor inquiries. |
| **Rogue / Infiltrating Reviewer** | Leak proprietary financial models or customer lists to press or competitors. | **Server-Burned Watermarking**: Dynamic watermark (`email • timestamp • IP`) is stamped directly into the binary PDF stream before serving. Download buttons restricted by default. |
| **Terminated Advisor** | Access deal room after contract expiration or change in advisory role. | **Single Deterministic Gate**: `lib/auth/authorize.ts` checks `isActive`, `accessExpiresAt`, and `projectState` on every request. Admin can revoke access in 1 click. |
| **Malicious Server Admin / Intruder** | Alter audit records to conceal illicit access or document downloads. | **SHA-256 Cryptographic Hash Chaining**: Every log event includes `previousHash`. Changing or deleting a single record invalidates all downstream event hashes. |
| **Network Eavesdropper** | Intercept unencrypted documents in transit or bypass session tokens. | **HSTS + 60-Second Presigned Tokens**: Strict transport security enforced. Document tokens expire in 60 seconds and cannot be shared or replayed. |

---

## 🛡️ Core Security Controls

### 1. Single Deterministic Server Gatekeeper (`lib/auth/authorize.ts`)
All actions (`VIEW_PAGE`, `DOWNLOAD_FILE`, `ASK_QNA`, `VIEW_AUDIT_LOGS`, `UPLOAD_DOC`, etc.) pass through a single centralized pure function. 
- Deny-by-default logic: If an action is not explicitly permitted for the user's role and state, access is rejected immediately with a structured reason.
- Prevents authorization bypasses caused by scattered ad-hoc `if (isAdmin)` checks across UI components.

### 2. Server-Burned Watermarking Engine (`lib/watermark/watermark-pdf.ts`)
- Client-side watermarks (CSS overlays, canvas wrappers) are trivial to disable using browser DevTools or ad-blockers.
- This VDR uses `pdf-lib` on the server to burn vector watermarks across every page before generating a response stream.
- Watermark payload contains:
  - Authorized User Email
  - Exact UTC Timestamp
  - Origin IP Address
  - Security Notice Bands at top and bottom

### 3. Cryptographic Tamper-Evident Audit Trail (`lib/audit/hash-chain.ts`)
- Sequential indexing (`sequenceNumber`: 1, 2, 3...)
- Previous Hash linkage (`previousHash`: parent SHA-256)
- Event Hash calculation:
  ```
  SHA-256(sequenceNumber | previousHash | timestamp | userId | action | resourceType | resourceId | ipAddress | metadataJson)
  ```
- Any unauthorized record modification breaks the verification assertion and fails closed.

### 4. Direct-to-Storage Uploads with 60s Presigning
- Standard serverless uploads are limited to 4.5MB by Vercel's payload limit.
- This architecture generates temporary 60-second presigned PUT URLs directly to Cloudflare R2 / S3.
- Large files (hundreds of megabytes of scanned tax filings or contracts) upload directly without passing through or burdening the application compute layer.

### 5. Content Security Policy & Anti-Framing (`next.config.ts`)
- `X-Frame-Options: DENY` (prevents clickjacking attacks)
- `X-Content-Type-Options: nosniff` (prevents MIME confusion)
- Strict Content-Security-Policy (CSP) restricting scripts, styles, and iframe embeds.
- `Cache-Control: no-store, no-cache, must-revalidate` on all sensitive document endpoints.
