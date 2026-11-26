export interface DealTargetConfig {
  name: string;
  loiDate: string;
  loiStatus: 'draft' | 'seller_signed' | 'fully_executed' | 'lapsed';
  exclusivityEnd: string;
  closingDeadline: string;
  financingDeadline: string;
  diligenceDeadline: string;
  reAppraisalCents: number;
  reTerms: string;
  revenue2024?: number;
  ebitda2024?: number;
  headcount?: number;
  cashPositionCents?: number;
}

export interface DealConfig {
  dealName: string;
  dealCodename: string;
  headlineTevCents: number;
  cashAtCloseCents: number;
  sellerRolloverBps: number;
  sellerNoteTerms: {
    principalCents: number;
    interestRateBps: number;
    termMonths: number;
    balloon: boolean;
  };
  targets: DealTargetConfig[];
  branding: {
    companyName: string;
    primaryColor: string;
    accentColor: string;
    logoUrl?: string;
  };
  watermarkTemplate: string;
  ndaText: string;
  disclaimerText: string;
  rootFilerooms: Array<{
    name: string;
    indexPrefix: string;
    folders: string[];
  }>;
  qnaCategories: string[];
}

export const dealConfig: DealConfig = {
  dealName: "Project Cliff Consolidated Acquisition",
  dealCodename: "project-cliff",
  headlineTevCents: 1455000000, // $14,550,000 (Rocmont $5.05M + Salisbury $5.00M + KBS $4.50M)
  cashAtCloseCents: 779200000,  // $7,792,000
  sellerRolloverBps: 2680,      // 26.8% blended ($3,900,000)
  sellerNoteTerms: {
    principalCents: 253333300,  // $2,533,333 ($1.53M initial + $1.00M KBS seller note)
    interestRateBps: 600,       // 6.0%
    termMonths: 36,
    balloon: true,
  },
  targets: [
    {
      name: "Rocmont Industrial Corporation",
      loiDate: "2025-10-15",
      loiStatus: "fully_executed",
      exclusivityEnd: "2026-12-15",
      closingDeadline: "2026-12-31",
      financingDeadline: "2026-11-30",
      diligenceDeadline: "2026-11-20",
      reAppraisalCents: 369000000, // $3.69M
      reTerms: "Commercial industrial facility appraised 09/10/2026 at $3.69M. Excluded from TEV. Separate lease or purchase.",
      revenue2024: 6368268,
      ebitda2024: 1582912,
      headcount: 28,
      cashPositionCents: 21500000,
    },
    {
      name: "Salisbury Plumbing LLC",
      loiDate: "2025-09-10",
      loiStatus: "seller_signed",
      exclusivityEnd: "2026-12-15",
      closingDeadline: "2026-12-31",
      financingDeadline: "2026-11-30",
      diligenceDeadline: "2026-11-20",
      reAppraisalCents: 78000000,  // $780K
      reTerms: "Lehi commercial property appraised 09/10/2026 at $780K. 50% purchase option by buyer ($390K) per LOI.",
      revenue2024: 7328348,
      ebitda2024: 1068156,
      headcount: 34,
      cashPositionCents: 18400000,
    },
    {
      name: "KnightHawk Building Services, Inc. (KBS)",
      loiDate: "2026-01-15",
      loiStatus: "fully_executed",
      exclusivityEnd: "2026-12-15",
      closingDeadline: "2026-12-31",
      financingDeadline: "2026-11-30",
      diligenceDeadline: "2026-11-20",
      reAppraisalCents: 0,
      reTerms: "Commercial operating facility leased. Pristine balance sheet with $1.24M cash and $1.19M net cash position.",
      revenue2024: 6969655,
      ebitda2024: 1150000,
      headcount: 48,
      cashPositionCents: 124164037,
    },
    {
      name: "Flood Pros & FIX Restoration (Platform Anchor)",
      loiDate: "2020-06-01",
      loiStatus: "fully_executed",
      exclusivityEnd: "2026-12-31",
      closingDeadline: "2026-12-31",
      financingDeadline: "2026-11-30",
      diligenceDeadline: "2026-11-20",
      reAppraisalCents: 0,
      reTerms: "Leased operating yards in Midvale and American Fork, Utah. Core emergency dispatch infrastructure.",
      revenue2024: 3341441,
      ebitda2024: 251286,
      headcount: 22,
      cashPositionCents: 34000000,
    }
  ],
  branding: {
    companyName: "Black Cliffs Partners",
    primaryColor: "#0f172a",
    accentColor: "#0284c7",
  },
  watermarkTemplate: "CONFIDENTIAL • {email} • {timestamp} • {ip}",
  ndaText: `CONFIDENTIALITY AND NON-DISCLOSURE AGREEMENT
This Non-Disclosure Agreement (this "Agreement") is entered into by and between Black Cliffs Partners ("Disclosing Party") and the recipient identified upon electronic signature ("Recipient").

1. Confidential Information. All materials, financial records, customer accounts, contracts, tax returns, and communications disclosed within this Virtual Data Room are strictly proprietary and confidential.
2. Non-Use and Non-Disclosure. Recipient agrees to hold all Confidential Information in strictest confidence and not to disclose, publish, duplicate, or use such information for any purpose other than evaluating the proposed transaction.
3. No Circumvention. Recipient shall not contact any customer, vendor, employee, or representative of the target entities without express written consent.
4. Destruction / Return. Upon termination of review, Recipient shall immediately cease all access and destroy any physical or electronic copies.
5. Remedies. The parties acknowledge that unauthorized disclosure causes irreparable harm for which monetary damages are inadequate, entitling Disclosing Party to seek immediate injunctive relief.`,
  disclaimerText: `LEGAL DISCLAIMER & DUE DILIGENCE NOTICE
The materials presented in this Virtual Data Room are provided solely for convenience and do not constitute an offer, warranty, or contractual representation by Black Cliffs Partners or the Target entities. All recipients must conduct their own independent due diligence review. Financial projections are forward-looking and inherently speculative.`,
  rootFilerooms: [
    {
      name: "1. Financial & Tax Records",
      indexPrefix: "1",
      folders: [
        "1.1 Consolidated Financial Models & Pro Forma",
        "1.2 Historical P&L Statements (2022-2025)",
        "1.3 Balance Sheets & Working Capital",
        "1.4 Quality of Earnings & Add-Back Schedules",
        "1.5 Federal & State Tax Returns",
        "1.6 Operating Bank Statements & Account Forensics",
      ]
    },
    {
      name: "2. Corporate & Transaction Legal Papers",
      indexPrefix: "2",
      folders: [
        "2.1 Letters of Intent & Extensions",
        "2.2 Definitive Purchase Agreements",
        "2.3 Corporate Governance & Bylaws",
        "2.4 Debt Instruments & SBA Disclosures",
        "2.5 Insurance Policies (Workers' Comp 2023-2026)",
      ]
    },
    {
      name: "3. Commercial & Customer Diligence",
      indexPrefix: "3",
      folders: [
        "3.1 Customer Concentration (Lennar & Top Homebuilders)",
        "3.2 Master Service Agreements & Pricing Schedules",
        "3.3 Supplier & Wholesale Procurement Agreements",
      ]
    },
    {
      name: "4. Operations, Labor & Equipment",
      indexPrefix: "4",
      folders: [
        "4.1 Organizational Charts & Key Resumes",
        "4.2 Employee Census & Historical Payroll Ledgers",
        "4.3 Monthly Headcount & Job Function Telemetry",
        "4.4 Vehicle Fleets & Gas/Mileage Allowances",
      ]
    },
    {
      name: "5. Real Estate & Facility Appraisals",
      indexPrefix: "5",
      folders: [
        "5.1 Independent Appraisal Reports (09.26)",
        "5.2 Facility Leases & Operating Yard Agreements",
        "5.3 Environmental Phase I Site Assessments",
      ]
    }
  ],
  qnaCategories: [
    "Financial & Accounting",
    "Tax & Structuring",
    "Customer Contracts & Concentration",
    "Environmental, Health & Safety",
    "Labor & Key Personnel",
    "Real Estate & Facilities",
    "Legal & Debt Liens",
    "Banking & Fraud Forensics",
  ]
};
