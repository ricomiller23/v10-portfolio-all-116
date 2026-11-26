# Top 10 Technical & Operational Risks in Single-Tenant VDR Architecture

A comprehensive risk register addressing real-world M&A diligence vulnerabilities, failure modes, and mitigation strategies.

---

## ⚠️ Top 10 Risks & Architectural Defenses

### 1. Cross-Tenant Document Leakage
- **Risk**: A multi-tenant database bug or misconfigured SQL query exposes Target A's tax returns to Target B's bidders.
- **Architectural Defense**: **Single-Tenant Architecture**. Each deal has its own dedicated Vercel project, Neon Postgres database, and Cloudflare R2 bucket. Cross-deal data leakage is physically impossible because no two deals share storage or database infrastructure.

### 2. Client-Side Watermark Bypass
- **Risk**: Diligence reviewers use browser DevTools to delete CSS overlay divs, take clean screenshots, or download un-watermarked PDFs.
- **Architectural Defense**: **Server-Burned Watermarking**. The server burns dynamic text directly into the binary PDF streams using `pdf-lib` prior to issuing streaming responses. The PDF bytes themselves contain the watermark.

### 3. Competitor Intelligence Leakage in Q&A
- **Risk**: Syndicate Alpha asks about an environmental issue or revenue concentration; Syndicate Beta reads the question and weaponizes it in renegotiating price.
- **Architectural Defense**: **Strict Syndicate Isolation**. Reviewer Q&A queries strictly filter by `submittingTeamId = user.teamId`. Only lead sponsor admins and seller legal counsel can see all questions across teams.

### 4. Long-Lived Presigned Storage URLs
- **Risk**: A reviewer generates a presigned S3 link, copies it, and emails it to unauthorized third parties who access it days later.
- **Architectural Defense**: **Strict 60-Second TTLs**. Presigned URLs and streaming tokens expire in 60 seconds. Tokens are validated on every range request and cannot be shared.

### 5. Reviewer Unauthorized Document Exfiltration / Downloading
- **Risk**: Reviewers bulk download proprietary CAD files, customer MSAs, or employee salary schedules.
- **Architectural Defense**: **Deny-by-Default Download Policy**. Documents default to `allowDownload: false`. Outside reviewers can only view pages in the secure viewer; downloads are blocked by `lib/auth/authorize.ts`.

### 6. Serverless Compute Exhaustion on Massive Document Processing
- **Risk**: Uploading a 500MB tax scan or watermarking a 1,000-page lease causes Vercel serverless functions to time out (15s/60s limit) or exceed memory (1024MB).
- **Architectural Defense**: **Direct-to-Storage Presigned Uploads**. Browsers upload directly to Cloudflare R2 / S3 via presigned tokens, completely bypassing serverless compute body caps. Watermarking processes page ranges with optimized font embedding.

### 7. Audit Ledger Tampering or Erasure
- **Risk**: A compromised admin account deletes download logs or edits timestamps to conceal unauthorized access.
- **Architectural Defense**: **SHA-256 Hash Chaining**. Every audit record is cryptographically linked to the preceding record's hash. Modifying any historical record invalidates the entire chain, instantly flagged by `verifyAuditChain()`.

### 8. Lapsed Exclusivity & Missing Legal Extensions
- **Risk**: Diligence continues under the mistaken belief that exclusivity is intact, but the executed LOI extension was never signed, exposing the sponsor to poaching.
- **Architectural Defense**: **Exclusivity Countdown & Extension Verifier**. The Deal Intelligence module alerts deal leads at 30/14/7/3 days before exclusivity expiration and explicitly flags missing executed extension documents with high-severity alerts.

### 9. Bypassed Non-Disclosure Agreements (NDAs)
- **Risk**: An invited buyer accesses sensitive financial files before executing the legal confidentiality agreement.
- **Architectural Defense**: **Enforced Click-Through NDA Gate**. `lib/auth/authorize.ts` blocks all document requests if `user.ndaAcceptedAt` is null. Digital signatures generate an audited SHA-256 receipt before access is unlocked.

### 10. Deal Close-Out Data Residue & Sprawl
- **Risk**: After closing or abandoning a transaction, confidential documents linger on active servers, creating long-term liability.
- **Architectural Defense**: **Close-Out Archive & Purge Protocol**. The admin terminal provides a double-confirmed close-out action that exports complete cryptographic audit logs and document inventories to `~/Downloads`, deactivates credentials, and permanently locks the room.
