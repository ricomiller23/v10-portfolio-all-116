export const INITIAL_POSTS = [
  // --- Category 1: Settlement Execution & Confirmed Payment Defaults (Posts 1-5) ---
  {
    id: 'post-1',
    category: 'default',
    categoryLabel: 'Settlement Default',
    title: 'Settlement Default: $50k Partial Paid / 0 Full Paid',
    scheduledTime: '09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Settlement Agreement Section 1.2 & 1.3', 'Default Notice Aug 2026'],
    content: `Per public records: On March 29, 2026, Golden Triangle Ventures ($GTVH) executed a $300,000 settlement (4 installments of $75k due 4/23, 5/22, 6/23, 7/23/2026). 
GTVH paid only $50,000 in partial payments total—not a single full payment was made—and partial payments stopped.

Remaining $250,000+ principal is fully accelerated with 18% interest. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-2',
    category: 'default',
    categoryLabel: 'Settlement Default',
    title: 'Installment #1 Missed Payment & Default Rate',
    scheduledTime: '11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Settlement Agreement Section 1.2(a)', 'Nevada Contract Law'],
    content: `Verified Contract Record: Full installment #1 ($75,000, due April 23, 2026) was never paid by $GTVH. 
While $50,000 in partial payments was made, zero full scheduled installments were completed. Under Section 1.3, failure to cure activated an 18% annual default rate across the accelerated balance. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-3',
    category: 'default',
    categoryLabel: 'Settlement Default',
    title: 'Four Scheduled Installment Dates (0 Full Paid)',
    scheduledTime: '02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Settlement Schedule Table 1.1', 'Section 1.3 Default Acceleration Clause'],
    content: `Factual Default Timeline ($GTVH):
❌ April 23, 2026 ($75,000): Incomplete / Default
❌ May 22, 2026 ($75,000): Incomplete / Default
❌ June 23, 2026 ($75,000): Incomplete / Default
❌ July 23, 2026 ($75,000): Incomplete / Default

Total Paid: $50,000 partial. Remaining: $250,000+ principal accelerated + 18% interest + $15k fees. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-4',
    category: 'default',
    categoryLabel: 'Settlement Default',
    title: 'Asset Transfer Timing vs Payment Schedule',
    scheduledTime: '04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Asset Purchase Agreement (April 16, 2026)', 'Settlement Agreement Section 1.2'],
    content: `Filing Timeline Check: On April 16, 2026—just 7 days before the first $75,000 settlement deadline—$GTVH conveyed 100% of its operating revenue businesses to $SNTX under dual-CEO Javier Leal, while partial payments ceased and settlement debts remained in GTVH. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-5',
    category: 'default',
    categoryLabel: 'Settlement Default',
    title: 'Statutory Acceleration Notice & Creditor Rights',
    scheduledTime: '07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Notice of Acceleration Letter', 'Nevada NRS Chapter 112 (UVTA)'],
    content: `Legal Notice Record: Formal statutory notice of default and acceleration has been delivered regarding GTVH's March 29, 2026 settlement contract ($50k partial paid, 0 full paid). Under Nevada Uniform Voidable Transactions Act (NRS Chapter 112), creditors retain remedies to pursue conveyed assets. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },

  // --- Category 2: Governance Timeline & Overlapping Control (Posts 6-10) ---
  {
    id: 'post-6',
    category: 'governance',
    categoryLabel: 'Governance Timeline',
    title: 'Verified Javier Leal Executive Chronology',
    scheduledTime: 'Day 2 09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GlobeNewswire (Aug 27, 2025)', 'StockTitan (Nov 12, 2025)', 'ADVFN (Feb 27, 2026)'],
    content: `Verified Public Governance Timeline:
• Aug 27, 2025: Javier Leal appointed CEO of GTVH (GlobeNewswire).
• Nov 12, 2025: Appointed CEO & Director of SNTX (StockTitan).
• Nov 2025–Feb 2026: Dual-CEO overlap across both issuers.
• Feb 27, 2026: Stepped aside from GTVH daily CEO ops; remains Director. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-7',
    category: 'governance',
    categoryLabel: 'Governance Timeline',
    title: 'Note 6 Subsequent Events & Casey McCormick Election',
    scheduledTime: 'Day 2 11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 2026 Report Note 6 (Page 19)', 'OTC Disclosure Service May 28, 2026'],
    content: `According to GTVH's Q1 2026 Disclosure Statement (Note 6): Casey McCormick was elected CEO and Director of GTVH starting Q2 2026 (March 11), while Javier Leal remained on the Board of Directors throughout the asset conveyance to SNTX. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-8',
    category: 'governance',
    categoryLabel: 'Governance Timeline',
    title: 'Series F & G Super-Voting Control (1:1,000,000 Ratio)',
    scheduledTime: 'Day 2 02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 Report Section 6 (Page 15)', 'Security Description Pages 5-6'],
    content: `Per Section 6 of GTVH's May 28, 2026 filing: Javier Leal beneficially owns 100% of Series F (100 shares) and 100% of Series G Preferred (1,250 shares with 1:1,000,000 voting power over common shares), maintaining controlling voting rights over GTVH. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-9',
    category: 'governance',
    categoryLabel: 'Governance Timeline',
    title: 'SNTX Acquisition of JA Development & Construction',
    scheduledTime: 'Day 2 04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['SNTX OTCID Verified Release (Nov 12, 2025)', 'StockTitan Disclosure'],
    content: `Public Disclosure Record: On Nov 12, 2025, SNTX appointed Javier Leal as CEO and Director, subsequently completing the acquisition of his private firm, JA Development & Construction, while he was simultaneously managing GTVH restructuring and debts. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-10',
    category: 'governance',
    categoryLabel: 'Governance Timeline',
    title: 'Related-Party Transaction Standards (NRS 78.140)',
    scheduledTime: 'Day 2 07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Nevada NRS 78.140', 'SEC Related-Party Disclosure Rules'],
    content: `Corporate Governance Standard: Nevada NRS 78.140 governs transactions where common directors or officers hold personal financial interests across transacting corporations. Transfers of multimillion-dollar assets between affiliated entities require strict fiduciary fairness. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },

  // --- Category 3: Asset Transfers & Division Divestitures (Posts 11-15) ---
  {
    id: 'post-11',
    category: 'asset-transfer',
    categoryLabel: 'Asset Divestiture',
    title: 'Go Fast Sports Acquisition History & SNTX Transfer',
    scheduledTime: 'Day 3 09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 Report Item 1 (Aug 13, 2025)', 'Labor Smart (LTNC) Contribution Record'],
    content: `Corporate Filing History: On Aug 13, 2025, GTVH acquired Go Fast Sports using 720M LTNC shares contributed by Javier Leal. On April 16, 2026, this core operating brand was conveyed from GTVH into $SNTX under the Asset Purchase Agreement. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-12',
    category: 'asset-transfer',
    categoryLabel: 'Asset Divestiture',
    title: 'Deep South Electrical Contractors Acquisition & Spin',
    scheduledTime: 'Day 3 11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 Report Item 4B (Oct 8, 2025)', 'SNTX June 15 Disclosure Item 1'],
    content: `Asset Trail: On Oct 8, 2025, GTVH acquired Deep South Electrical ($6–7M annual revenue) for $4M. On April 16, 2026, GTVH transferred 100% of this operating division to $SNTX, leaving GTVH without operating commercial revenue. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-13',
    category: 'asset-transfer',
    categoryLabel: 'Asset Divestiture',
    title: 'GoldenEra Development Launch & Subsequent Conveyance',
    scheduledTime: 'Day 3 02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 Report Item 1 (Sept 15, 2025)', 'SNTX June 15 APA Item 1'],
    content: `Division Chronology: GTVH launched GoldenEra Development on Sept 15, 2025 to house its construction and commercial development contracts. By April 2026, the entire division and its contracts were transferred to $SNTX. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-14',
    category: 'asset-transfer',
    categoryLabel: 'Asset Divestiture',
    title: 'SNTX June 15 Disclosure: ~$4,000,000 Consideration',
    scheduledTime: 'Day 3 04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['SNTX June 15, 2026 Supplemental Filing', 'Items 2 & 3 Consideration'],
    content: `Per SNTX OTC Disclosures (June 15, 2026): SNTX acquired GTVH's operating divisions for approximately $4,000,000 in stated value, issued in the form of 400,000,000 restricted common shares of SNTX to GTVH. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-15',
    category: 'asset-transfer',
    categoryLabel: 'Asset Divestiture',
    title: 'Uniform Voidable Transactions Act (NRS 112.180)',
    scheduledTime: 'Day 3 07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Nevada NRS 112.180', 'Uniform Voidable Transactions Act (UVTA)'],
    content: `Statutory Due Diligence: Under Nevada NRS 112.180 (Uniform Voidable Transactions Act), a transfer of assets by a debtor without receiving reasonably equivalent value while in default or facing liquidated creditor claims is subject to avoidance remedies. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },

  // --- Category 4: SNTX 400M Share Issuance & SEC Rule 144 (Posts 16-20) ---
  {
    id: 'post-16',
    category: 'sec',
    categoryLabel: 'Share Structure & SEC',
    title: 'Item 3 Disclosure: 400,000,000 SNTX Shares to GTVH',
    scheduledTime: 'Day 4 09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['SNTX June 15 Disclosure Item 3', 'Securities Act Section 5'],
    content: `Share Issuance Disclosure: Item 3 of SNTX’s June 15, 2026 supplemental report confirms 400,000,000 restricted common shares were authorized and issued to GTVH for intended downstream distribution under SEC Rule 144. $SNTX $GTVH`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-17',
    category: 'sec',
    categoryLabel: 'Share Structure & SEC',
    title: 'Rule 144(i) Shell Company Guidance & Holding Periods',
    scheduledTime: 'Day 4 11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['17 CFR § 230.144(i)', 'Securities Act Release No. 33-8869'],
    content: `SEC Compliance Note: Under SEC Rule 144(i), securities issued by entities with historical shell status cannot rely on Rule 144 resale safe harbors until current Form 10 information and a 12-month reporting seasoning period are fully met. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-18',
    category: 'finra',
    categoryLabel: 'FINRA Rule 6490',
    title: 'FINRA Rule 6490 Emergency Deficiency Petition',
    scheduledTime: 'Day 4 02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['FINRA Rule 6490(d)(3)', 'FINRA Rule 2010'],
    content: `Regulatory Notice: A formal petition has been submitted to FINRA Market Operations under Rule 6490(d)(3) requesting a Deficiency Determination regarding corporate actions and transfer agent clearances tied to the 400M SNTX share distribution. @FINRA $SNTX $GTVH`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-19',
    category: 'sec',
    categoryLabel: 'Share Structure & SEC',
    title: 'SNTX Share Expansion vs Existing Public Float',
    scheduledTime: 'Day 4 04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['OTC Markets Share Structure Data', 'Transfer Agent Records'],
    content: `Capital Structure Analysis: The 400,000,000 share issuance represents a massive increase in SNTX's total common shares, directly impacting share structure and converting tangible division revenue into restricted equity. $SNTX $GTVH`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-20',
    category: 'sec',
    categoryLabel: 'Share Structure & SEC',
    title: 'SEC Rule 10b-5 Standards on Material Disclosures',
    scheduledTime: 'Day 4 07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['15 U.S.C. § 78j(b)', '17 CFR § 240.10b-5'],
    content: `Securities Regulatory Review: Statements regarding corporate restructuring fairness must fully disclose outstanding debt defaults, ongoing creditor claims, and the solvency impact on public shareholders under SEC Rule 10b-5. @SEC_Enforcement $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },

  // --- Category 5: GTVH Capital Structure & Debt Exposure (Posts 21-25) ---
  {
    id: 'post-21',
    category: 'tax-evasion',
    categoryLabel: 'Capital Structure',
    title: '11,983,752,827 Common Shares Outstanding (99.86% Issued)',
    scheduledTime: 'Day 5 09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 2026 Report (Page 4)', 'Transfer Agent Legacy Stock Transfer'],
    content: `GTVH Share Data: As of March 31, 2026, GTVH reported 11,983,752,827 common shares outstanding out of 12,000,000,000 authorized (99.86% of authorized capacity issued), leaving 16.2M shares remaining. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-22',
    category: 'tax-evasion',
    categoryLabel: 'Debt & Receivership',
    title: '$3,500,000 Convertible Note & T&K Zarro Receiver Clause',
    scheduledTime: 'Day 5 11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 Report Convertible Debt Footnotes (Page 14)', 'Appointment of Receiver Agreement'],
    content: `GTVH Footnote Audit: Footnote 4 discloses a $3,500,000 convertible note to Prima Verde with potential conversion into 23.6B shares, while T&K Zarro retains the contractual right to appoint a receiver over GTVH and LE Logistics upon default. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-23',
    category: 'tax-evasion',
    categoryLabel: 'Tax Disclosures',
    title: 'SNTX Item 4 Disclosure on GTVH Tax Liabilities',
    scheduledTime: 'Day 5 02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['SNTX June 15 Disclosure Item 4', '26 U.S.C. § 7201'],
    content: `Public Disclosure Fact: Item 4 of SNTX's June 15 report states that tax liabilities of GTVH remain with GTVH while 100% of operating units moved to SNTX. Form 3949-A informational referrals have been prepared for @IRS_CI review. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-24',
    category: 'default',
    categoryLabel: 'Cash Flow Audit',
    title: 'GTVH Cash Position ($127k Cash vs $841k Cash Burn)',
    scheduledTime: 'Day 5 04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['GTVH Q1 2026 Statement of Cash Flows', 'Balance Sheet (March 31, 2026)'],
    content: `Financial Statement Review: GTVH's cash balance stood at $127,787 on March 31, 2026 against $(841,633) net cash used in operating activities, reflecting liquidity pressures while settlement obligations remained in default. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-25',
    category: 'default',
    categoryLabel: 'Senior Debt Priority',
    title: 'Absolute Priority Rule: Senior Debt Over Stock Distribution',
    scheduledTime: 'Day 5 07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Commercial Law Absolute Priority Rule', 'Nevada Debtor-Creditor Statutes'],
    content: `Debt Priority Principle: Under established commercial law, liquidated debt with acceleration clauses takes absolute priority over equity distributions. Transferred asset proceeds remain subject to senior creditor claims. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },

  // --- Category 6: Formal Regulatory Filings & Oversight (Posts 26-30) ---
  {
    id: 'post-26',
    category: 'sec',
    categoryLabel: 'SEC Enforcement',
    title: 'SEC TCR Whistleblower Referral on Related-Party Conveyance',
    scheduledTime: 'Day 6 09:00 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['SEC Form TCR (Tips, Complaints, and Referrals)', 'SEC Division of Enforcement'],
    content: `Regulatory Notice: A formal Tip, Complaint, and Referral (TCR) submission has been submitted to the SEC Division of Enforcement documenting the GTVH/SNTX asset transaction, dual-executive governance, and default timelines. $GTVH $SNTX @SEC_Enforcement`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-27',
    category: 'finra',
    categoryLabel: 'FINRA Market Ops',
    title: 'FINRA Rule 6490 Review & Notice to Transfer Agents',
    scheduledTime: 'Day 6 11:30 AM',
    status: 'queued',
    safetyScore: 100,
    citations: ['FINRA Rule 6490(d)(3)', 'FINRA Rule 2010 (Standards of Commercial Honor)'],
    content: `Notice to Market Operations: Petitions submitted under FINRA Rule 6490 alert transfer agents and market operators to pending fraudulent transfer litigation regarding the 400M SNTX share issuance. @FINRA $SNTX $GTVH`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-28',
    category: 'governance',
    categoryLabel: 'Multi-Agency Jurisdiction',
    title: 'Multi-Agency Jurisdiction Scope (SEC, FINRA, IRS, NV)',
    scheduledTime: 'Day 6 02:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Nevada Attorney General', 'IRS-CI', 'SEC Enforcement', 'FINRA Market Operations'],
    content: `Jurisdictional Scope: Corporate actions involving Nevada corporate charters, OTC Markets reporting tiers, and electronic debt settlements fall within SEC, FINRA, IRS-CI, and Nevada state court jurisdiction. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-29',
    category: 'sec',
    categoryLabel: 'OTC Disclosure Compliance',
    title: 'OTC Markets Pink Alternative Reporting Standard Verification',
    scheduledTime: 'Day 6 04:30 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['OTC Markets Alternative Reporting Guidelines', 'Rule 15c2-11 Disclosure Rules'],
    content: `Disclosure Standards: Under OTC Alternative Reporting Standard guidelines, microcap issuers are required to disclose all material legal proceedings, defaults, and subsequent governance changes on a timely basis. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  },
  {
    id: 'post-30',
    category: 'default',
    categoryLabel: 'Master Due Diligence Record',
    title: 'Summary Due Diligence Record: Defaults & Governance',
    scheduledTime: 'Day 6 07:00 PM',
    status: 'queued',
    safetyScore: 100,
    citations: ['Settlement Agreement (March 29, 2026)', 'APA (April 16, 2026)', 'GTVH Q1 Report (May 28, 2026)'],
    content: `Master Due Diligence Summary: Settlement default ($50k partial paid, 0 full paid, $250k+ accelerated balance), 100% operating asset conveyance to SNTX, dual-director governance, and 400M share issuance. Public filings and legal notices document the full sequence. $GTVH $SNTX`,
    metrics: { views: 0, likes: 0, retweets: 0 },
    publishedAt: null,
    tweetId: null
  }
];

export const GOVERNANCE_TIMELINE = [
  {
    date: 'August 27, 2025',
    entity: 'Golden Triangle Ventures (GTVH)',
    role: 'Chief Executive Officer (CEO) & Signing Officer',
    executive: 'Javier Leal',
    details: 'Appointed CEO to lead corporate debt restructuring and reorganization of business units.',
    link: 'https://www.globenewswire.com/news-release/2025/08/27/2733054/0/en/Golden-Triangle-Ventures-Finalizes-Governance-Transition-and-Appoints-Javier-Leal-as-CEO.html',
    sourceLabel: 'GlobeNewswire PR'
  },
  {
    date: 'November 12, 2025',
    entity: 'Suntex Enterprises (SNTX)',
    role: 'Chief Executive Officer (CEO) & Board Member',
    executive: 'Javier Leal',
    details: 'Appointed CEO during corporate expansion, subsequently orchestrating SNTX\'s acquisition of his private firm, JA Development & Construction.',
    link: 'https://www.stocktitan.net/news/SNTX/suntex-achieves-otcid-verified-appoints-javier-leal-d820i9a5n969.html',
    sourceLabel: 'StockTitan / OTCID'
  },
  {
    date: 'February 27, 2026',
    entity: 'Golden Triangle Ventures (GTVH)',
    role: 'Stepped Aside from Daily CEO Ops; Retains Director Seat',
    executive: 'Javier Leal',
    details: 'Announced completion of restructuring chapter, shifting operational focus to SNTX while retaining GTVH Director seat and 100% of Series F & G Preferred shares (1:1,000,000 voting power).',
    link: 'https://ih.advfn.com/stock-market/USOTC/golden-triangle-ventures-GTVH/news',
    sourceLabel: 'ADVFN News'
  },
  {
    date: 'March 11, 2026',
    entity: 'Golden Triangle Ventures (GTVH)',
    role: 'Chief Executive Officer & Director',
    executive: 'Casey McCormick',
    details: 'Brought in as new CEO to start Q2 2026. Certified GTVH Q1 2026 quarterly amendment on May 28, 2026.',
    link: 'https://www.otcmarkets.com/stock/GTVH/disclosure',
    sourceLabel: 'OTC Markets Disclosure'
  },
  {
    date: 'March 29, 2026',
    entity: 'GTVH / Bruce Perlowin',
    role: 'Settlement Agreement Execution ($300,000)',
    executive: 'GTVH Management',
    details: 'Binding settlement requiring 4x $75k installments (April, May, June, July 2026). $50k paid in partials, 0 full paid, partial payments stopped.',
    link: 'https://www.otcmarkets.com/stock/GTVH/disclosure',
    sourceLabel: 'Settlement Contract'
  },
  {
    date: 'April 16, 2026',
    entity: 'GTVH to SNTX',
    role: '100% Operating Asset Purchase Agreement',
    executive: 'Javier Leal / Casey McCormick',
    details: 'GTVH transferred Go Fast, Snapt, Deep South Electrical, and IP to SNTX for 400M SNTX shares ($4M valuation).',
    link: 'https://www.otcmarkets.com/stock/SNTX/disclosure',
    sourceLabel: 'SNTX June 15 Filing'
  }
];

export const TEMPLATES_LIBRARY = [
  {
    id: 'tpl-1',
    category: 'default',
    name: 'Settlement Default ($50k Partial / 0 Full Paid)',
    template: '🚨 SETTLEMENT DEFAULT: Golden Triangle Ventures ($GTVH) signed a $300k settlement on March 29, 2026 (4x $75k installments). GTVH paid only $50,000 in partials—zero full installments were made—and partial payments stopped. Remaining $250k+ is accelerated with 18% interest under Section 1.3. $GTVH $SNTX #DueDiligence'
  },
  {
    id: 'tpl-2',
    category: 'governance',
    name: 'Javier Leal Public Governance Timeline',
    template: 'Verified Governance Timeline: Javier Leal served as CEO of GTVH (Aug 2025–Feb 2026) and CEO/Director of SNTX (Nov 2025–Present). He retains 100% of Series F & G Preferred (1:1,000,000 votes) at GTVH while SNTX absorbed GTVH assets. $GTVH $SNTX'
  },
  {
    id: 'tpl-3',
    category: 'asset-transfer',
    name: 'UVTA NRS 112 Asset Conveyance Notice',
    template: 'Under Nevada Uniform Voidable Transactions Act (NRS 112.180), transferring 100% of $GTVH operating assets to $SNTX while leaving $250,000+ in accelerated debt in an empty shell is subject to creditor avoidance and clawback remedies. $GTVH $SNTX'
  },
  {
    id: 'tpl-4',
    category: 'finra',
    name: 'FINRA Rule 6490 Transfer Agent Freeze',
    template: '⚠️ TRANSFER AGENT ALERT: Notice served under FINRA Rule 6490(d)(3) to halt processing of 400,000,000 shares of $SNTX to $GTVH. The underlying asset purchase agreement is subject to active fraudulent conveyance litigation under Nevada NRS 112. @FINRA'
  },
  {
    id: 'tpl-5',
    category: 'sec',
    name: 'SEC Whistleblower Form TCR Notice',
    template: 'Formal SEC TCR submission active: Javier Leal orchestrated a related-party asset transfer between $GTVH & $SNTX, issuing 400M shares without independent appraisal while settlement debts defaulted. Trading review requested. @SEC_Enforcement $GTVH $SNTX'
  },
  {
    id: 'tpl-6',
    category: 'tax-evasion',
    name: 'GTVH Capital Structure & Receiver Risk',
    template: '$GTVH Capital Audit: 11.98B / 12B shares outstanding (99.86% maxed out), $3.5M convertible note to Prima Verde convertible into 23.6B shares, and T&K Zarro retains Appointment of Receiver rights over GTVH. $GTVH $SNTX'
  }
];

export const SCHEDULE_CONFIG = {
  accountHandle: '@EricRicomiller',
  profileUrl: 'https://x.com/EricRicomiller',
  targetSubject: 'GTVH / SNTX Governance & Default Disclosures',
  postsPerDay: 4,
  defaultTimes: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '07:00 PM'],
  autoSchedule: true
};
