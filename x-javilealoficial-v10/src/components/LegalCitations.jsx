import React from 'react';
import { 
  Scale, 
  FileText, 
  Download, 
  ShieldCheck, 
  AlertTriangle, 
  ExternalLink,
  BookOpen,
  UserCheck,
  Building,
  TrendingDown,
  Layers,
  FileCheck2
} from 'lucide-react';
import { GOVERNANCE_TIMELINE } from '../lib/initialData';

export default function LegalCitations() {
  const legalSections = [
    {
      id: 'default',
      title: '1. Settlement Default ($50k Partial Paid / 0 Full Paid)',
      statute: 'Settlement Agreement Sections 1.2, 1.3 & 6',
      summary: 'GTVH executed a $300,000 settlement on March 29, 2026 (4 installments of $75,000). GTVH made only $50,000 in partial payments total—not a single full payment was made—and partial payments stopped. The remaining balance of $250,000+ is fully accelerated with 18% annual default interest and $15,000 in late fees under Section 1.3.'
    },
    {
      id: 'money-laundering',
      title: '2. Federal Criminal Money Laundering & UVTA',
      statute: '18 U.S.C. §§ 1956(a)(1)(B)(i) & 1957; Nevada NRS 112 & 207.195',
      summary: 'Shifting 100% of revenue assets (Go Fast, Snapt, Deep South Electrical, IP) from GTVH into SNTX while Javier Leal was simultaneously CEO and a controlling director constitutes criminal layering to disguise asset control and defeat creditor attachment. Issuing 400M shares exceeds the $10k monetary transaction threshold.'
    },
    {
      id: 'finra',
      title: '3. FINRA Rule 6490 Corporate Action Freeze',
      statute: 'FINRA Rule 6490(d)(3) & Rule 2010',
      summary: 'Item 3 of SNTX disclosure states parties will work with FINRA and Transfer Agents to distribute 400M shares. Petition filed for FINRA to issue an emergency Deficiency Determination to refuse clearance of securities tied to an active fraudulent conveyance.'
    },
    {
      id: 'sec',
      title: '4. SEC Rule 10b-5 & Section 5 Registration Abuse',
      statute: '15 U.S.C. §§ 77e, 78j(b); 17 CFR § 240.10b-5; Rule 144(i)',
      summary: 'Management issued a misleading "Fairness Statement" while concealing GTVH insolvency and active debt defaults. Distributing 400M shares from an affiliated insider entity without registration violates Section 5 of the Securities Act.'
    },
    {
      id: 'tax',
      title: '5. IRS Felony Tax Evasion & Concealment of Levy',
      statute: '26 U.S.C. § 7201 & § 7206(4); IRC § 1060',
      summary: 'Item 4 of public disclosure explicitly states "tax liabilities... of GTVH shall remain solely with GTVH." Stranding tax debts in an empty shell while moving $4M in assets to SNTX is felony Evasion of Payment under 26 U.S.C. § 7201.'
    },
    {
      id: 'receivership',
      title: '6. Contractual Receivership & Capital Dilution Risk',
      statute: 'Appointment of Receiver Agreement (June 29, 2025); NRS 32.010',
      summary: 'GTVH has 11,983,752,827 common shares outstanding out of 12,000,000,000 authorized (99.86% maxed out). A $3,500,000 convertible note to Prima Verde carries potential conversion into 23.6B shares, while T&K Zarro retains the contractual right to appoint a receiver over GTVH upon default.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            Corporate Governance Intelligence & Legal Dossier
          </h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Statutory grounds, verified officer positions timeline (Javier Leal), GTVH capital structure, and regulatory evidentiary citations.
        </p>
      </div>

      {/* Governance Timeline: Javier Leal (GTVH to SNTX) */}
      <div className="p-5 glass-card border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wide">
                Verified Executive Positions Timeline: Javier Leal
              </h3>
              <p className="text-xs text-slate-400">Chronological mapping of officer and director roles across GTVH and SNTX.</p>
            </div>
          </div>
          <span className="badge badge-cyan text-[11px] self-start sm:self-auto font-mono">Dual-Control Audit</span>
        </div>

        <div className="space-y-3">
          {GOVERNANCE_TIMELINE.map((item, idx) => (
            <div key={idx} className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <div className="space-y-1 md:max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-cyan-400 font-bold">{item.date}</span>
                  <span className="badge badge-blue text-[10px]">{item.entity}</span>
                  <span className="font-semibold text-slate-200">{item.role}</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">{item.details}</p>
              </div>

              <a 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secondary text-[11px] py-1.5 px-3 flex items-center gap-1.5 self-start md:self-center whitespace-nowrap"
              >
                <span>{item.sourceLabel}</span>
                <ExternalLink className="w-3 h-3 text-cyan-400" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Capital Structure & Balance Sheet Intelligence */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 glass-card border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">GTVH Share Structure</span>
            <Layers className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg font-bold font-mono text-cyan-400">11.98B / 12.00B</div>
          <p className="text-[11px] text-slate-400">
            99.86% of authorized common stock is issued and outstanding as of March 31, 2026, leaving no room for equity satisfaction without massive authorization increases.
          </p>
        </div>

        <div className="p-4 glass-card border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Super-Voting Control</span>
            <Building className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-bold font-mono text-amber-400">1:1,000,000 Votes</div>
          <p className="text-[11px] text-slate-400">
            Javier Leal owns 100% of Series F (100 shares) and Series G Preferred (1,250 shares with 1:1M common voting ratio), retaining total voting dominance over GTVH.
          </p>
        </div>

        <div className="p-4 glass-card border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200">Receivership Rights</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-lg font-bold font-mono text-red-400">$3.5M Note + Receiver</div>
          <p className="text-[11px] text-slate-400">
            Convertible note to Prima Verde carries 23.6B share potential dilution. Original lender T&K Zarro retains contractual rights to appoint a receiver over GTVH upon default.
          </p>
        </div>
      </div>

      {/* Citations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {legalSections.map((sec) => (
          <div key={sec.id} className="p-4 glass-card border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-200 text-xs">{sec.title}</h3>
              <span className="badge badge-cyan text-[10px]">{sec.statute}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {sec.summary}
            </p>
          </div>
        ))}
      </div>

      {/* Complaint Documents Prepared */}
      <div className="p-5 glass-card border-cyan-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100">Compiled Regulatory Complaint Packages</h3>
            <p className="text-xs text-slate-400">Formal legal petitions and whistleblower submissions compiled in your workspace.</p>
          </div>
          <span className="badge badge-emerald">4 PDFs Ready</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-400">Master PR Package</span>
              <FileText className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400">All agency drafts, 3-month default analysis & PR tweets.</p>
            <span className="text-[10px] text-slate-500 block font-mono">GTVH_SNTX_Regulatory_Complaints_and_PR_Package.pdf</span>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400">FINRA Petition</span>
              <FileText className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400">Rule 6490 Deficiency Determination & 400M share freeze.</p>
            <span className="text-[10px] text-slate-500 block font-mono">FINRA_Formal_Regulatory_Complaint.pdf</span>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400">IRS-CI Form 211</span>
              <FileText className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400">26 U.S.C. § 7201 Evasion of Payment & Whistleblower claim.</p>
            <span className="text-[10px] text-slate-500 block font-mono">IRS_Treasury_Tax_Evasion_Complaint.pdf</span>
          </div>

          <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-400">SEC Form TCR</span>
              <FileText className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400">Rule 10b-5 Scheme Liability & Section 12(k) Trading Suspension.</p>
            <span className="text-[10px] text-slate-500 block font-mono">SEC_Formal_Whistleblower_Complaint.pdf</span>
          </div>
        </div>
      </div>
    </div>
  );
}
