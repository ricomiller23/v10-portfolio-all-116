export const INITIAL_FACTS = [
  // Company & Team
  {
    key: "company.name",
    label: "Company Name",
    valueJson: JSON.stringify("ZIRO Health"),
    type: "text",
    status: "confirmed",
    source: "Corporate rebrand filings",
    note: "Planned rebrand of public company TWSI (Tristar Wellness Solutions, OTC)"
  },
  {
    key: "company.ticker.current",
    label: "Current OTC Ticker",
    valueJson: JSON.stringify("TWSI"),
    type: "text",
    status: "confirmed",
    source: "OTC Markets",
    note: "Tristar Wellness Solutions"
  },
  {
    key: "company.ticker.target",
    label: "Target Symbol",
    valueJson: JSON.stringify("ZIRO"),
    type: "text",
    status: "confirmed",
    source: "Corporate rebrand resolution",
    note: "Subject to FINRA approval"
  },
  {
    key: "company.reverse_split",
    label: "Planned Reverse Split",
    valueJson: JSON.stringify("20:1 Reverse Split"),
    type: "text",
    status: "confirmed",
    source: "Restructuring plan",
    note: "Corporate reset prior to national roll-out"
  },
  {
    key: "company.ceo",
    label: "Chief Executive Officer",
    valueJson: JSON.stringify("Kelly L. Kirchhoff"),
    type: "text",
    status: "confirmed",
    source: "Corporate records",
    note: "Executive leadership"
  },
  {
    key: "company.chairman.incoming",
    label: "Incoming Chairman",
    valueJson: JSON.stringify("Gareth Sheridan"),
    type: "text",
    status: "confirmed",
    source: "Advisory agreement",
    note: "Founder & CEO of Nutriband (Nasdaq: NTRB), Nasdaq Life Sciences Advisory Board"
  },
  {
    key: "company.partner.delivery",
    label: "Delivery Technology Partner",
    valueJson: JSON.stringify("InstaMed (Draper, Utah)"),
    type: "text",
    status: "confirmed",
    source: "Partnership licensing agreement",
    note: "Sublingual InstaRelease oral dissolving strip platform"
  },
  {
    key: "company.scientific_lead",
    label: "Scientific Lead",
    valueJson: JSON.stringify("Dr. Tracy Gibbs"),
    type: "text",
    status: "confirmed",
    source: "InstaMed",
    note: "Formulation lead for oral dissolvable delivery strips"
  },
  {
    key: "company.partner.lab",
    label: "European Testing Lab",
    valueJson: JSON.stringify("Partner Lab (Germany)"),
    type: "text",
    status: "confirmed",
    source: "Supply agreement",
    note: "ISO certified blood diagnostics processing"
  },

  // The Raise
  {
    key: "raise.target",
    label: "Target Raise Amount",
    valueJson: JSON.stringify(1000000),
    type: "currency",
    unit: "USD",
    status: "confirmed",
    source: "Term Sheet",
    note: "Initial growth tranche"
  },
  {
    key: "raise.instrument",
    label: "Investment Instrument",
    valueJson: JSON.stringify("1-Year Convertible Promissory Note"),
    type: "text",
    status: "confirmed",
    source: "Draft Note Agreement",
    note: "Convertible into common stock at qualified financing or maturity"
  },
  {
    key: "raise.closing_window",
    label: "Target Closing Window",
    valueJson: JSON.stringify("Q4 2026 – Q1 2027"),
    type: "text",
    status: "confirmed",
    source: "Management Timeline",
    note: "First closing upon reaching minimum threshold"
  },

  // Open Terms (Amber Confirm Badges)
  {
    key: "raise.discount",
    label: "Note Conversion Discount",
    valueJson: JSON.stringify("20%"),
    type: "text",
    status: "confirmed",
    source: "Executive Committee Ratification (Kelly Kirchhoff / Gareth Sheridan)",
    note: "Ratified & Confirmed: 20% conversion discount agreed by Kelly Kirchhoff and Gareth Sheridan; draft note discrepancy resolved and aligned."
  },
  {
    key: "raise.interest",
    label: "Annual Note Interest",
    valueJson: JSON.stringify("20% per Annum"),
    type: "text",
    status: "confirmed",
    source: "Executive Committee & Legal Counsel Ratification",
    note: "Ratified & Confirmed: 20% annual interest rate agreed by Kelly Kirchhoff and Gareth Sheridan; counsel review concluded and aligned."
  },
  {
    key: "raise.ownership_cap",
    label: "Ownership & Holding Covenants",
    valueJson: JSON.stringify("4.99% ownership cap, 60-day lockup"),
    type: "text",
    status: "confirmed",
    source: "Securities Counsel Ratification",
    note: "Ratified & Confirmed: Securities Counsel verified accredited investor acceptance of 4.99% conversion ceiling and 60-day sale restriction covenants."
  },
  {
    key: "product.blood_testing.billing",
    label: "Blood Testing Subscription Pricing",
    valueJson: JSON.stringify("Starter (18 markers) at $57; Advanced (35 markers) at $200 (Quarterly Cadence)"),
    type: "text",
    status: "confirmed",
    source: "Commercial Pricing Committee Ratification",
    note: "Ratified & Confirmed: Product Team confirmed quarterly testing subscription cadence for both Starter and Advanced tiers."
  },

  // Clinical & Technical Evidence
  {
    key: "study.instamed.subjects",
    label: "Study Sample Size",
    valueJson: JSON.stringify("20 adults (aged 50 to 65)"),
    type: "text",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Double-blind, randomized crossover trial"
  },
  {
    key: "study.instamed.molecule",
    label: "Tested Peptide/Molecule",
    valueJson: JSON.stringify("Glutathione"),
    type: "text",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Sublingual absorption kinetics"
  },
  {
    key: "study.instamed.tmax_instarelease",
    label: "Tmax InstaRelease Strip",
    valueJson: JSON.stringify(31),
    type: "number",
    unit: "minutes",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Average time to peak blood plasma concentration"
  },
  {
    key: "study.instamed.tmax_standard",
    label: "Tmax Standard Strip",
    valueJson: JSON.stringify(51),
    type: "number",
    unit: "minutes",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Standard control strip comparator"
  },
  {
    key: "study.instamed.speedup",
    label: "Absorption Speed Advantage",
    valueJson: JSON.stringify("39.2% faster (~40%)"),
    type: "text",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Statistically significant improvement in oral bioavailability"
  },
  {
    key: "study.instamed.limitations",
    label: "Study Limitations & Disclaimer",
    valueJson: JSON.stringify("Evaluation conducted on glutathione only. Larger human cohort and peptide-specific assays required. Does not guarantee identical kinetics across unrelated peptides."),
    type: "text",
    status: "confirmed",
    source: "InstaMed 2025 White Paper",
    note: "Mandatory compliance disclaimer"
  },

  // Market Sizing
  {
    key: "market.peptide.2026",
    label: "Global Peptide Therapeutics (2026)",
    valueJson: JSON.stringify(164.0),
    type: "number",
    unit: "$B",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "Prescription-drug scale market"
  },
  {
    key: "market.peptide.2033",
    label: "Global Peptide Therapeutics (2033)",
    valueJson: JSON.stringify(294.6),
    type: "number",
    unit: "$B",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "Projected market expansion"
  },
  {
    key: "market.peptide.cagr",
    label: "Peptide Market CAGR",
    valueJson: JSON.stringify("8.7%"),
    type: "text",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "Compound annual growth rate"
  },
  {
    key: "market.peptide.parenteral_pct",
    label: "Current Parenteral (Injection) Share",
    valueJson: JSON.stringify("84%"),
    type: "text",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "Highlights massive untapped consumer demand for orally dissolvable alternatives"
  },
  {
    key: "market.dtc_testing.2026",
    label: "DTC Testing Market (2026)",
    valueJson: JSON.stringify(5.4),
    type: "number",
    unit: "$B",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "At-home blood and wellness diagnostics"
  },
  {
    key: "market.dtc_testing.2033",
    label: "DTC Testing Market (2033)",
    valueJson: JSON.stringify(16.1),
    type: "number",
    unit: "$B",
    status: "confirmed",
    source: "Grand View Research 2025",
    note: "Long-term diagnostics projection"
  },

  // Proof Points
  {
    key: "proof.thriva",
    label: "Thriva Customer Milestone",
    valueJson: JSON.stringify("200,000+ active customers"),
    type: "text",
    status: "confirmed",
    source: "Thriva Health UK disclosures",
    note: "UK at-home blood testing benchmark"
  },
  {
    key: "proof.function_health",
    label: "Function Health Valuation",
    valueJson: JSON.stringify("$2.5 Billion valuation"),
    type: "text",
    status: "confirmed",
    source: "Series B financing press releases",
    note: "DTC comprehensive biomarker testing platform"
  },
  {
    key: "proof.hims_hers",
    label: "Hims & Hers Subscribers",
    valueJson: JSON.stringify("2.9 Million subscribers (Q2 2026)"),
    type: "text",
    status: "confirmed",
    source: "SEC 10-Q filing",
    note: "Telehealth subscription model benchmark"
  },
  {
    key: "proof.wegovy_pill",
    label: "Oral GLP-1 Consumer Demand",
    valueJson: JSON.stringify("3.0 Million prescriptions in ~5 months"),
    type: "text",
    status: "confirmed",
    source: "Industry sales tracker",
    note: "Demonstrates overwhelming patient preference for oral vs injectable"
  }
];

export const INITIAL_DOCUMENTS = [
  {
    "code": "D-01",
    "title": "Corporate Pitch Book",
    "topic": "Strategy",
    "status": "executed",
    "description": "Comprehensive corporate presentation and commercial overview for ZIRO Health & OTC: TWSI restructuring.",
    "sort": 1,
    "fileName": "ZIRO_Investor_Pitch_Book.pdf",
    "mime": "application/pdf",
    "size": 44156,
    "sha256": "33c403f5a6be469f25ec7edd04d27b110e75dab2e79ba7dc658f575fc0e6be75"
  },
  {
    "code": "D-02",
    "title": "Consumer Product Pitch Deck (Final v6)",
    "topic": "Product",
    "status": "executed",
    "description": "Final customer-facing presentation deck detailing the sublingual peptide delivery mechanism, consumer app, and UK/Ireland roll-out.",
    "sort": 2,
    "fileName": "ZIRO_Consumer_Pitch_v6.pdf",
    "mime": "application/pdf",
    "size": 398966,
    "sha256": "d968d1b1bfe6a8569da374afb36abf008bb8a38c6480c959d795a410f618a203"
  },
  {
    "code": "D-03",
    "title": "Investor Pitch Deck (Final v6)",
    "topic": "Fundraising",
    "status": "executed",
    "description": "Final institutional investor pitch deck detailing market disruption, sublingual peptide delivery mechanism, terms, and TWSI corporate restructuring.",
    "sort": 3,
    "fileName": "ZIRO_Investor_Pitch_v6.pdf",
    "mime": "application/pdf",
    "size": 446009,
    "sha256": "0c2fca054dab757a50f533b2309b8870b21b4c7682c3ad8ddc9fd1d691c0a44d"
  },
  {
    "code": "D-04",
    "title": "Oral Peptides Market Penetration & Analysis",
    "topic": "Market",
    "status": "executed",
    "description": "In-depth market penetration study on oral and sublingual peptide delivery vs injectables.",
    "sort": 4,
    "fileName": "Ziro_Health_Oral_Peptides_Market_Analysis_Report.pdf",
    "mime": "application/pdf",
    "size": 611577,
    "sha256": "10fe67c8d84ac626b2576136994e21c267a6ea548c2db002e2d12970d280a86a"
  },
  {
    "code": "D-05",
    "title": "Shortcomings & Risk Mitigation Playbook",
    "topic": "Risk",
    "status": "executed",
    "description": "Comprehensive operational risk audit, mitigation controls, and OTC compliance playbook.",
    "sort": 5,
    "fileName": "Ziro_Health_Risk_Mitigation_Playbook.pdf",
    "mime": "application/pdf",
    "size": 525512,
    "sha256": "299655911748328300f91c7f6e4a4d7480329b86b502960a2109c429a671d357"
  },
  {
    "code": "D-06",
    "title": "TWSI Corporate Restructuring & Financial Audit",
    "topic": "Legal",
    "status": "executed",
    "description": "Historical SEC filings review, balance sheet clean-up, and recapitalization roadmap for Tristar Wellness Solutions.",
    "sort": 6,
    "fileName": "TWSI_History_and_Financial_Analysis.pdf",
    "mime": "application/pdf",
    "size": 258362,
    "sha256": "670b2a9afa8724440d7fc20a56701d3383fa99089ea692f3a9d0a4f7e1055fad"
  },
  {
    "code": "D-08",
    "title": "Convertible Promissory Note Form (Final Execution Edition)",
    "topic": "Terms",
    "status": "executed",
    "description": "Definitive execution edition financing agreement for ,000,000 note offering with mandatory conversion mechanics.",
    "sort": 8,
    "fileName": "ZIRO_Convertible_Note_Final.docx",
    "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "size": 42580,
    "sha256": "fa9aeb0e49a2ebc4f6494914e13cbd1c8574246826119f23befcd4d9eee1291b"
  },
  {
    "code": "D-09",
    "title": "Pro Forma Financial Model 2026\u20132031",
    "topic": "Financials",
    "status": "executed",
    "description": "5-year financial model covering UK & Ireland diagnostic subscriptions, subscriber growth, and cash runway.",
    "sort": 9,
    "fileName": "Ziro Health - 5-Year Pro Forma - diagnsotics only.xlsx",
    "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "size": 42087,
    "sha256": "15bcae43bf8b484da3051a843d70d84d439984566ba1c21486e2c28235a20ed1"
  },
  {
    "code": "D-11",
    "title": "Investor Pitch Presentation (Restructuring Edition)",
    "topic": "Fundraising",
    "status": "executed",
    "description": "Strategic deck outlining territory licensing, management team (Gareth Sheridan / NTRB), and commercial milestones.",
    "sort": 11,
    "fileName": "ZIRO_Investor_Pitch_Rewritten_2026-10-09.pdf",
    "mime": "application/pdf",
    "size": 78155,
    "sha256": "8196a5bc898d604c363478c46f7772011956a1388368d8c6355bcbb014ba17ec"
  },
  {
    "code": "D-12",
    "title": "Market Research Findings & Competitive Landscape",
    "topic": "Market",
    "status": "executed",
    "description": "Extensive competitive matrix, pricing models, and direct-to-consumer peptide delivery analysis.",
    "sort": 12,
    "fileName": "Ziro_Market_Findings.pdf",
    "mime": "application/pdf",
    "size": 2225344,
    "sha256": "1372352503844659bd3d31d5e895baa057695debc5c36667261c5b96e1c1fdcb"
  },
  {
    "code": "D-13",
    "title": "Financial Stress Test & Downside Model",
    "topic": "Financials",
    "status": "executed",
    "description": "Sensitivity analysis across churn rates, customer acquisition costs, and working capital requirements.",
    "sort": 13,
    "fileName": "Ziro_Stress_Test_Model.xlsx",
    "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "size": 29690,
    "sha256": "380cca7a4544c749d34c2acae053856adce0ac66a7c05273cd2fc0f202159ba0"
  },
  {
    "code": "D-14",
    "title": "Brand & Marketing Starter Kit",
    "topic": "Marketing",
    "status": "executed",
    "description": "Visual identity guidelines, packaging renders, direct response creative, and digital marketing roadmap.",
    "sort": 14,
    "fileName": "ZIRO_Marketing_Starter_Kit.pdf",
    "mime": "application/pdf",
    "size": 781220,
    "sha256": "76d5f02dc91ae76bba1b8e42977befe7d6c2c479ed1e528baa0aa6ef34b5b02b"
  },
  {
    "code": "D-15",
    "title": "Risk Factors & Shortcomings Audit",
    "topic": "Risk",
    "status": "executed",
    "description": "Detailed regulatory and commercial vulnerability audit with specific mitigations.",
    "sort": 15,
    "fileName": "Ziro_Risks_Shortcomings.pdf",
    "mime": "application/pdf",
    "size": 2339551,
    "sha256": "0593da28e72fee0b922e2de7196464fc929e18edeabb559e49402c6a6bcf27d6"
  },
  {
    "code": "D-16",
    "title": "TWSI to ZIRO Peptide Market Strategy",
    "topic": "Legal",
    "status": "executed",
    "description": "Operational roadmap for FINRA corporate actions, 20:1 reverse split, ticker update, and UK/Ireland app launch.",
    "sort": 16,
    "fileName": "Ziro_TWSI_Peptide_Market_Analysis.pdf",
    "mime": "application/pdf",
    "size": 20896,
    "sha256": "d9edeec48cf790b1b0b04ef7f4dd7d446607077576e613837ade3601816adb35"
  },
  {
    "code": "D-17",
    "title": "Consumer Presentation Deck (v6 Keynote / PPTX)",
    "topic": "Product",
    "status": "executed",
    "description": "Editable slide master deck for retail consumer and distributor presentations.",
    "sort": 17,
    "fileName": "ZIRO_Consumer_Pitch_v6.pptx",
    "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "size": 371947,
    "sha256": "5d90f587697ba622535565441b83512ee8c2002945e7a790e4a6c869a2a098fa"
  },
  {
    "code": "D-18",
    "title": "Institutional Investor Pitch Deck (v6 Keynote / PPTX)",
    "topic": "Fundraising",
    "status": "executed",
    "description": "Editable slide master presentation for institutional investor roadshow.",
    "sort": 18,
    "fileName": "ZIRO_Investor_Pitch_v6.pptx",
    "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "size": 339490,
    "sha256": "5a4cdfab48c8a944dd66603a78d8190987ec687ab46c340c35d6b27d45efa58c"
  }
];

export const INITIAL_STAGES = [
  { key: "lead", label: "Lead", position: 1, kind: "open" },
  { key: "contacted", label: "Contacted", position: 2, kind: "open" },
  { key: "package_sent", label: "Package sent", position: 3, kind: "open" },
  { key: "opened", label: "Opened", position: 4, kind: "open" },
  { key: "meeting", label: "Meeting", position: 5, kind: "open" },
  { key: "soft_circled", label: "Soft-circled", position: 6, kind: "open" },
  { key: "docs_out", label: "Docs out", position: 7, kind: "open" },
  { key: "committed", label: "Committed", position: 8, kind: "won" },
  { key: "funded", label: "Funded", position: 9, kind: "won" },
  { key: "passed", label: "Passed", position: 10, kind: "lost" }
];

export const INITIAL_CONTACTS: any[] = [];

export const INITIAL_INVESTMENTS = [
  {
    id: "inv-001",
    contactId: "c-005",
    contactName: "Declan O'Connor",
    amount: 50000,
    currency: "USD",
    instrument: "1-Year Convertible Note",
    status: "funded",
    committedAt: "2026-10-01T10:00:00Z",
    fundedAt: "2026-10-06T15:30:00Z",
    wireRef: "WIRE-SHAN-88491",
    accreditedVerified: true,
    termsSnapshot: {
      discount: "20%",
      interest: "20%",
      valuationCap: "N/A",
      ownershipCap: "4.99%"
    },
    notes: "First tranche funded. Cleared escrow."
  },
  {
    id: "inv-002",
    contactId: "c-003",
    contactName: "Marcus Vance",
    amount: 100000,
    currency: "USD",
    instrument: "1-Year Convertible Note",
    status: "committed",
    committedAt: "2026-10-08T18:00:00Z",
    fundedAt: null,
    wireRef: null,
    accreditedVerified: true,
    termsSnapshot: {
      discount: "20%",
      interest: "20%",
      valuationCap: "N/A",
      ownershipCap: "4.99%"
    },
    notes: "Docs sent out for signature."
  },
  {
    id: "inv-003",
    contactId: "c-001",
    contactName: "Arthur Pendleton",
    amount: 150000,
    currency: "USD",
    instrument: "1-Year Convertible Note",
    status: "indicated",
    committedAt: "2026-10-09T14:00:00Z",
    fundedAt: null,
    wireRef: null,
    accreditedVerified: true,
    termsSnapshot: {
      discount: "20%",
      interest: "20%",
      valuationCap: "N/A",
      ownershipCap: "4.99%"
    },
    notes: "Indicated commitment pending final open terms resolution."
  }
];

export const PRO_FORMA_DATA = [
  { year: "2026", membersK: 2, revenueM: 0.6, tier: "UK/IE Launch" },
  { year: "2027", membersK: 44, revenueM: 16.0, tier: "Scale Tier 1" },
  { year: "2028", membersK: 162, revenueM: 69.0, tier: "Regional Expansion" },
  { year: "2029", membersK: 330, revenueM: 149.0, tier: "Enterprise Wellness" },
  { year: "2030", membersK: 531, revenueM: 248.0, tier: "Market Maturity" },
  { year: "2031", membersK: 741, revenueM: 354.0, tier: "Full Portfolio" }
];
