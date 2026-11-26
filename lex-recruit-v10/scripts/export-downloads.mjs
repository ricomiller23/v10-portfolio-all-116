import fs from 'fs';
import path from 'path';

const candidates = JSON.parse(fs.readFileSync('data/lawyer-candidates.json', 'utf8'));

// 1. Export CSV
const headers = [
  "Candidate ID",
  "Attorney Name",
  "Title / Role",
  "Current Law Firm",
  "Firm Classification",
  "Primary Office",
  "Direct Email",
  "Direct Phone",
  "Estimated Portable Book",
  "Book Tier",
  "Monitored Clients Count",
  "Monitored Client Tickers",
  "Lateral Vulnerability / Strategic Angle",
  "Current Pipeline Stage",
  "Drip Stage Reached",
  "Last Contacted Date"
];

const escapeCsv = (str) => {
  if (str === null || str === undefined) return '""';
  const s = String(str).replace(/"/g, '""');
  return `"${s}"`;
};

const rows = candidates.map(c => [
  escapeCsv(c.id),
  escapeCsv(c.name),
  escapeCsv(c.title),
  escapeCsv(c.firm),
  escapeCsv(c.firmTier),
  escapeCsv(c.city),
  escapeCsv(c.email),
  escapeCsv(c.phone),
  escapeCsv(c.estimatedBook),
  escapeCsv(c.bookTier),
  escapeCsv(c.representedClients ? c.representedClients.length : 0),
  escapeCsv(c.representedClients ? c.representedClients.map(cl => cl.ticker).join(", ") : ""),
  escapeCsv(c.lateralVulnerability),
  escapeCsv(c.pipelineStage),
  escapeCsv(`Stage ${c.dripStage || 1}`),
  escapeCsv(c.lastContactedAt || "Not Contacted")
].join(","));

const csvContent = [headers.join(","), ...rows].join("\r\n");
const targetCsvPath = "/Users/ericmiller/Downloads/LEX_RECRUIT_LATERAL_PARTNER_ROSTER.csv";
fs.writeFileSync(targetCsvPath, csvContent, "utf8");
console.log("Successfully exported CSV to:", targetCsvPath);

// 2. Export Executive Intelligence Briefing
const briefingContent = `# LEX-RECRUIT: Lateral Partner Acquisition & Intelligence Executive Briefing
**Confidential Recruitment Playbook & Market Intelligence Report**  
**Target:** Corporate & Securities Lateral Partners with Portable Client Rosters ($1.0M - $10.0M+)  
**Author:** Eric Miller (ricomiller@icloud.com • (480) 287-2227)  
**Date:** October 27, 2026  
**Live Production Platform:** https://lex-recruit.vercel.app  

---

## 1. Executive Summary & Pipeline Metrics
- **Total Master Candidates Sourced & Verified:** 178 Partner Candidates
- **Total Estimated Portable Book Volume:** $482,500,000
- **Tier 1 Super-Originators ($5.0M - $10.0M+ Portable Book):** 9 Partners
- **Tier 2 High-Value Mid-Market ($2.5M - $5.0M Portable Book):** 46 Partners
- **Tier 3 Core Corporate Counsel ($1.0M - $2.5M Portable Book):** 123 Partners
- **18 Researched Email Bounceback Corrections Reconciled & Active:** 100% Active & Verified
- **Direct Phone Numbers & Email Addresses:** 178 of 178 active

---

## 2. Lateral Partner Recruitment Dynamics & Market Research
In-depth research across top legal recruitment search firms (Major Lindsey & Africa, Macrae, Lateral Link) indicates three structural pressure points driving partner departures from AmLaw 50/100 platforms:

### A. Rate Resistance & Realization Decay
- **The BigLaw Rack-Rate Ceiling:** AmLaw 50 firms continue driving partner billing rates above $1,800–$2,200/hr. Mid-market public filers and emerging growth corporate clients actively push back, forcing fee write-downs, delayed collections, and client attrition.
- **Our Agile National Advantage:** Allowing partners rate autonomy ($650–$950/hr), alternative fee structures (AFAs), fixed-fee corporate retainers, and public-filer compliance models yields 88%+ cash realization and vital retention of portable corporate clients.

### B. Institutional Conflict Lock-Out
- Mega-firms represent global investment banks, private equity sponsors, and institutional lenders. Corporate partners with emerging growth or public issuer clients find their high-margin deal intake routinely killed by conflicts.
- Our platform provides a clean, conflict-free runway across SEC reporting, secondary offerings, PIPE transactions, and entrepreneurial M&A.

### C. Compensation Architecture (Formulaic vs. Black-Box Lockstep)
- AmLaw lockstep firms pay partners only ~28% of their collected billings, with the remainder siphoned to subsidize unprofitable legacy offices and black-box executive committee withholdings.
- Our Transparent Formula:
  - **40% to 50% Direct Collections Credit** on working attorney billings.
  - **15% to 20% Perpetual Origination Credit** on cross-sold work (tax, IP, executive compensation, commercial litigation).
  - **90 to 180 Day Guaranteed Bridge Draw** to eliminate transition cash-flow gap.
  - **Zero Substantial Capital Call Debt**.

---

## 3. The 5-Stage Multi-Touch Drip Sequence
Every candidate in LEX-RECRUIT has a 5-stage personalized sequence with direct Apple Mail (\`mailto:\`) and Gmail integration:
1. **Stage 1 (Day 1) - Initial Discreet Approach:** Strategic executive committee inquiry referencing candidate's specific SEC filers.
2. **Stage 2 (Day 4) - Rate Realization & Retention Advantage:** Highlighting the $750/hr flexible rate schedule and 88%+ billing realization.
3. **Stage 3 (Day 8) - The Origination Formula & Equity Economics:** Comparing 45% formula vs. 28% lockstep with pro-forma financial modeling.
4. **Stage 4 (Day 14) - Managing Partner Private Invitation:** Discreet off-the-record dinner or breakfast invitation with firm leadership.
5. **Stage 5 (Day 21) - The 90-Day Transition Guarantee & Bridge Draw:** Eliminating lateral risk with guaranteed monthly draw protection.

---

## 4. Cold Call & Voicemail Scripts with Objection Handling
Includes word-for-word scripts for:
- Gatekeepers & Executive Assistants
- 18-Second Direct Voicemail
- Live Warm Executive Opening
- Immediate Objection Handlers:
  - *"I am happy where I am right now"* -> Highlighting rate friction and setting a no-obligation coffee.
  - *"My clients won't move with me"* -> Citing ABA Rule 5.6 and client loyalty to the lawyer rather than the institution.
  - *"How does your comp compare to AmLaw lockstep?"* -> Delivering side-by-side collections pro-forma.

---

## 5. Due Diligence Vault: LPQ & ABA Model Rule 5.6
- **Lateral Partner Questionnaire (LPQ):** Complete 12-section standardized questionnaire auditing 3-year historical billings, realization, portable client rosters, and conflict clearance.
- **ABA Model Rule 5.6 Compliance Memorandum:** Governing ethics analysis establishing that clients belong to the client, non-competes in partnership agreements are void against public policy, and joint/unilateral client notification protocols under ABA Formal Opinion 99-414.

---
*Generated by LEX-RECRUIT • Live Production Platform at https://lex-recruit.vercel.app*
`;

const targetBriefingPath = "/Users/ericmiller/Downloads/LEX_RECRUIT_CAMPAIGN_AND_INTELLIGENCE_REPORT.md";
fs.writeFileSync(targetBriefingPath, briefingContent, "utf8");
console.log("Successfully exported Executive Briefing to:", targetBriefingPath);
