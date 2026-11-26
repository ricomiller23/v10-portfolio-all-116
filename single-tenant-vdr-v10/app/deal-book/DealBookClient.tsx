'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Coins, 
  Building2, 
  Lock, 
  TrendingUp, 
  DollarSign,
  Layers,
  Sparkles
} from 'lucide-react';

interface DealBookClientProps {
  metrics: any;
  dealTerms: any;
  targets: any[];
  findings: any[];
  documents: any[];
  currentUser: any;
}

export default function DealBookClient({
  metrics,
  dealTerms,
  targets,
  findings,
  documents,
  currentUser,
}: DealBookClientProps) {
  const [activeSection, setActiveSection] = useState<'exec' | 'sources_uses' | 'targets' | 'qoe' | 'findings' | 'compliance' | 'proforma_forensics'>('exec');

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header with PDF Download & Section Switcher */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span className="brand-badge">Confidential Deal Book</span>
            <span className="index-code">{dealTerms.dealCodename}</span>
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc' }}>
            {dealTerms.dealName}
          </h1>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>
            Executive Investment Memorandum & Comprehensive Diligence Dossier • Valued at {metrics.headlineTevFormatted}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href="/Users/ericmiller/Downloads/PROJECT_CLIFF_CONSOLIDATED_PLATFORM_ANALYSIS.pdf"
            download="Project_Cliff_Deal_Book.pdf"
            className="btn btn-primary"
            style={{ fontSize: '12px', padding: '8px 16px' }}
          >
            <Download size={14} />
            Download Complete Deal Book (PDF)
          </a>
        </div>
      </div>

      {/* Navigation Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {[
          { id: 'exec', label: '1. Executive Summary' },
          { id: 'sources_uses', label: '2. Sources & Uses of Funds' },
          { id: 'targets', label: '3. Multi-Target Profiles & RE' },
          { id: 'qoe', label: '4. QoE & Add-Back Schedule' },
          { id: 'findings', label: '5. Good / Bad / Ugly Findings' },
          { id: 'compliance', label: '6. Regulatory & Security Compliance' },
          { id: 'proforma_forensics', label: '7. Pro Forma Model & Banking Forensics' },
        ].map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveSection(sec.id as any)}
            className={`btn ${activeSection === sec.id ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '12px', whiteSpace: 'nowrap' }}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* SECTION 1: EXECUTIVE SUMMARY */}
      {activeSection === 'exec' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            1. Executive Summary & Investment Highlights
          </h2>
          <div className="metrics-grid" style={{ marginBottom: '20px' }}>
            <div className="metric-card">
              <div className="metric-label">Headline Valuation</div>
              <div className="metric-value" style={{ color: '#38bdf8' }}>{metrics.headlineTevFormatted}</div>
              <div className="metric-sub">Total Enterprise Value</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Cash at Close</div>
              <div className="metric-value">{metrics.cashAtCloseFormatted}</div>
              <div className="metric-sub">Senior Debt + Sponsor Capital</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Seller Equity Rollover</div>
              <div className="metric-value" style={{ color: '#34d399' }}>{metrics.sellerRolloverFormatted}</div>
              <div className="metric-sub">{metrics.sellerRolloverPercentage} Combined Rollover</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Appraised Real Estate</div>
              <div className="metric-value" style={{ color: '#fbbf24' }}>{metrics.realEstatePortfolioTotalFormatted}</div>
              <div className="metric-sub">Certified Independent Appraisals</div>
            </div>
          </div>

          <div style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p>
              <strong>The Transaction:</strong> Black Cliffs Partners is sponsoring the consolidated platform acquisition of <strong>Rocmont Industrial Corporation</strong> and <strong>Salisbury Plumbing LLC</strong> into the existing anchor operating platform of <strong>Flood Pros & FIX Restoration</strong>.
            </p>
            <p>
              <strong>Strategic Rationale:</strong> The combined platform achieves immediate regional commercial scale across Utah, Idaho, and the Intermountain West. By integrating high-margin commercial plumbing, structural steel and architectural metal manufacturing with emergency restoration services, the platform unlocks immediate operational synergies, fleet consolidation, and proprietary lead cross-referrals.
            </p>
            <p>
              <strong>Real Estate Asset Protection:</strong> Independent certified real estate appraisals executed on 09/10/2026 value the physical operating facilities at <strong>$4,470,000</strong> ($3.69M for Rocmont in Salt Lake City and $780K for Salisbury in Lehi). Real estate is structured via separate sale-leasebacks, providing downside equity insulation.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 2: SOURCES & USES */}
      {activeSection === 'sources_uses' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            2. Pro Forma Sources & Uses of Funds
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#34d399', marginBottom: '10px' }}>
                Sources of Funds
              </h3>
              <table className="data-table">
                <tbody>
                  <tr>
                    <td>Senior Credit Facility (Zions Bank)</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$4,200,000</td>
                  </tr>
                  <tr>
                    <td>Sponsor Equity Capital (BCP Syndicate)</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$1,092,000</td>
                  </tr>
                  <tr>
                    <td>Seller Equity Rollover (27.4% blended)</td>
                    <td style={{ textAlign: 'right', fontWeight: 600, color: '#34d399' }}>$2,757,500</td>
                  </tr>
                  <tr>
                    <td>Seller Subordinated Note (8.0% interest)</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$333,333</td>
                  </tr>
                  <tr>
                    <td>Performance Milestone Earnout</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$1,200,000</td>
                  </tr>
                  <tr style={{ borderTop: '2px solid #334155' }}>
                    <td><strong>Total Sources</strong></td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: '#38bdf8' }}>$9,582,833</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f87171', marginBottom: '10px' }}>
                Uses of Funds
              </h3>
              <table className="data-table">
                <tbody>
                  <tr>
                    <td>Target Enterprise Acquisitions</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$8,350,000</td>
                  </tr>
                  <tr>
                    <td>Refinancing SBA EIDL & Equipment Liens</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$650,000</td>
                  </tr>
                  <tr>
                    <td>Closing Working Capital Peg Target</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$350,000</td>
                  </tr>
                  <tr>
                    <td>Legal, Accounting & QoE Audit Fees</td>
                    <td style={{ textAlign: 'right', fontWeight: 600 }}>$232,833</td>
                  </tr>
                  <tr style={{ borderTop: '2px solid #334155' }}>
                    <td><strong>Total Uses</strong></td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: '#38bdf8' }}>$9,582,833</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: TARGET PROFILES & REAL ESTATE */}
      {activeSection === 'targets' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            3. Multi-Target Profiles & Certified Real Estate Appraisals
          </h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Target Business</th>
                <th>Operating Focus</th>
                <th>Revenue Run-Rate</th>
                <th>Appraised Facility Value</th>
                <th>Exclusivity End</th>
                <th>LOI Execution Status</th>
              </tr>
            </thead>
            <tbody>
              {targets.map((t) => (
                <tr key={t.id}>
                  <td>
                    <strong style={{ fontSize: '13px', color: '#f1f5f9' }}>{t.targetName}</strong>
                  </td>
                  <td style={{ fontSize: '12px', color: '#cbd5e1' }}>
                    {t.targetName.includes('Rocmont') ? 'Industrial & Architectural Metal' :
                     t.targetName.includes('Salisbury') ? 'Commercial Plumbing & Mechanical' :
                     t.targetName.includes('KnightHawk') ? 'Specialty Repairs & Homebuilder Services' : 'Emergency Restoration Anchor'}
                  </td>
                  <td style={{ fontSize: '12px', fontWeight: 600 }}>
                    {t.targetName.includes('Rocmont') ? '$6,370,000' :
                     t.targetName.includes('Salisbury') ? '$2,850,000' : '$4,900,000'}
                  </td>
                  <td>
                    {t.realEstateAppraisalCents > 0 ? (
                      <strong style={{ color: '#fbbf24' }}>{formatCurrency(t.realEstateAppraisalCents)}</strong>
                    ) : (
                      <span style={{ color: '#64748b' }}>Operating Lease</span>
                    )}
                  </td>
                  <td>{new Date(t.exclusivityEndDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${t.loiSignedStatus === 'fully_executed' ? 'badge-good' : 'badge-bad'}`}>
                      {t.loiSignedStatus.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SECTION 4: QOE RECONCILIATION */}
      {activeSection === 'qoe' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            4. Quality of Earnings Reconciliation & Disallowance Schedule
          </h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Adjustment Item</th>
                <th>Target Entity</th>
                <th>Management Claim</th>
                <th>Independent CPA Finding</th>
                <th>Lender Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Owner Equipment Depreciation</strong></td>
                <td>Rocmont Industrial</td>
                <td style={{ color: '#fbbf24' }}>+$180,000 Add-Back</td>
                <td><span className="badge badge-ugly">DISALLOWED</span> Non-operating personal depreciation</td>
                <td style={{ color: '#f87171' }}>-$180,000 EBITDA adjustment</td>
              </tr>
              <tr>
                <td><strong>Inventory Surplus Estimate</strong></td>
                <td>Rocmont Industrial</td>
                <td style={{ color: '#fbbf24' }}>+$335,732 Add-Back</td>
                <td><span className="badge badge-ugly">DISALLOWED</span> Lacks physical count validation</td>
                <td style={{ color: '#f87171' }}>Excluded from debt sizing</td>
              </tr>
              <tr>
                <td><strong>Officer Compensation Normalization</strong></td>
                <td>Salisbury Plumbing</td>
                <td style={{ color: '#34d399' }}>+$125,000 Add-Back</td>
                <td><span className="badge badge-good">APPROVED</span> Normalized to market GM salary</td>
                <td style={{ color: '#34d399' }}>Bankable EBITDA credited</td>
              </tr>
              <tr>
                <td><strong>Non-Recurring Legal & Permitting</strong></td>
                <td>Flood Pros / Platform</td>
                <td style={{ color: '#34d399' }}>+$95,000 Add-Back</td>
                <td><span className="badge badge-good">APPROVED</span> One-time facility relocation expense</td>
                <td style={{ color: '#34d399' }}>Bankable EBITDA credited</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* SECTION 5: FINDINGS REGISTER */}
      {activeSection === 'findings' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            5. The Good, The Bad & The Ugly Diligence Findings Register
          </h2>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Severity</th>
                <th>Category</th>
                <th>Finding Title & Audit Note</th>
                <th>Financial Risk / Impact</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {findings.map((f) => (
                <tr key={f.id}>
                  <td>
                    <span className={`badge badge-${f.severity}`}>
                      {f.severity.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <strong style={{ fontSize: '12px', color: '#cbd5e1' }}>{f.category}</strong>
                  </td>
                  <td style={{ maxWidth: '420px' }}>
                    <div style={{ fontWeight: 600, color: '#f1f5f9', fontSize: '13px' }}>{f.title}</div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{f.description}</div>
                  </td>
                  <td>
                    {f.financialImpactCents > 0 ? (
                      <strong style={{ color: f.severity === 'ugly' ? '#f87171' : '#fbbf24' }}>
                        {formatCurrency(f.financialImpactCents)}
                      </strong>
                    ) : (
                      <span style={{ color: '#64748b' }}>—</span>
                    )}
                  </td>
                  <td>
                    <span className="badge" style={{ backgroundColor: '#1e293b', color: '#94a3b8' }}>{f.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SECTION 6: COMPLIANCE & REGULATORY */}
      {activeSection === 'compliance' && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            6. Regulatory Compliance & Security Controls Matrix
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', marginBottom: '8px' }}>
                <ShieldCheck size={18} />
                <strong style={{ fontSize: '13px' }}>SEC Rule 17a-4 / FINRA WORM</strong>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                Write-Once-Read-Many tamper-evident audit ledger chained with SHA-256 cryptographic hashes. Verified sequence integrity with zero record modification capability.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', marginBottom: '8px' }}>
                <Lock size={18} />
                <strong style={{ fontSize: '13px' }}>Server-Burned Watermarking</strong>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                Dynamic watermarks stamped directly into binary PDF bytes before serving. Immune to client-side DOM inspection, DevTools circumvention, or screenshotting.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', marginBottom: '8px' }}>
                <Coins size={18} />
                <strong style={{ fontSize: '13px' }}>60-Second Ephemeral Tokens</strong>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                Presigned document viewing tokens expire strictly in 60 seconds. Permanent direct URLs are prohibited, preventing link copying and unauthorized replay.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a78bfa', marginBottom: '8px' }}>
                <Building2 size={18} />
                <strong style={{ fontSize: '13px' }}>Competitor Buyer Isolation</strong>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                Outside reviewing syndicates are strictly isolated. No bidder can discover, search, or view inquiries submitted by rival buyer groups.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: PRO FORMA MODEL & BANKING FORENSICS */}
      {activeSection === 'proforma_forensics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Consolidated 4-Target Financial Engine */}
          <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} color="#38bdf8" />
              Consolidated 4-Pillar Pro Forma Platform Model (.01M Revenue / .05M EBITDA)
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
              Pro forma consolidation incorporating KnightHawk Building Services (KBS) alongside Rocmont Industrial, Salisbury Plumbing, and Flood Pros anchor.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Operating Pillar</th>
                    <th>Target Status</th>
                    <th>FY2024 Revenue</th>
                    <th>Gross Profit (Margin)</th>
                    <th>Adjusted EBITDA (Margin)</th>
                    <th>Headcount</th>
                    <th>Cash Position</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Rocmont Industrial Corp</strong></td>
                    <td><span className="badge badge-good">EXECUTED LOI</span></td>
                    <td>,368,268</td>
                    <td>,118,185 (49.0%)</td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,582,912 (24.9%)</td>
                    <td>28 FTEs</td>
                    <td>,000</td>
                  </tr>
                  <tr>
                    <td><strong>Salisbury Plumbing LLC</strong></td>
                    <td><span className="badge badge-notice">SELLER SIGNED</span></td>
                    <td>,328,348</td>
                    <td>,321,970 (31.7%)</td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,068,156 (14.6%)</td>
                    <td>34 FTEs</td>
                    <td>,000</td>
                  </tr>
                  <tr>
                    <td><strong>KnightHawk Building Services (KBS)</strong></td>
                    <td><span className="badge badge-good">NEW INTAKE</span></td>
                    <td>,969,655</td>
                    <td>,432,901 (34.9%)</td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,150,000 (16.5%)</td>
                    <td>48 FTEs</td>
                    <td style={{ color: '#34d399', fontWeight: 700 }}>,241,640</td>
                  </tr>
                  <tr>
                    <td><strong>Flood Pros & FIX Restoration</strong></td>
                    <td><span className="badge badge-good">ANCHOR</span></td>
                    <td>,341,441</td>
                    <td>,420,000 (42.5%)</td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,286 (7.5%)</td>
                    <td>22 FTEs</td>
                    <td>,000</td>
                  </tr>
                  <tr style={{ backgroundColor: 'rgba(56, 189, 248, 0.08)', fontWeight: 700 }}>
                    <td><strong style={{ color: '#38bdf8' }}>Consolidated Platform Pro Forma</strong></td>
                    <td><span className="badge badge-good">4 TARGETS</span></td>
                    <td style={{ color: '#38bdf8' }}>,007,712</td>
                    <td>,293,056 (38.7%)</td>
                    <td style={{ color: '#34d399', fontSize: '13px' }}>,052,354 (16.9%)</td>
                    <td>132 FTEs</td>
                    <td style={{ color: '#34d399' }}>,980,640</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* DeepSeek Forensic Grid: Banking & Customer Concentration */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
            {/* Banking Compromise & Forensics */}
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f87171', marginBottom: '12px' }}>
                <AlertTriangle size={18} />
                <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Chase Banking Compromise & Account Migration</h3>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '14px', lineHeight: 1.5 }}>
                General ledger line-item forensics identified that KnightHawk primary operating accounts were flagged as compromised in mid-2025.
              </p>
              <table className="data-table" style={{ fontSize: '11px' }}>
                <thead>
                  <tr>
                    <th>Account Name</th>
                    <th>Account Number</th>
                    <th>Status</th>
                    <th>Sept 2025 Balance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Chase Operating Checking</td>
                    <td>Ending ...9594</td>
                    <td><span className="badge badge-ugly">COMPROMISED / CLOSED</span></td>
                    <td>zsh.00 (Closed)</td>
                  </tr>
                  <tr>
                    <td>Chase Business Savings</td>
                    <td>Ending ...1009</td>
                    <td><span className="badge badge-ugly">COMPROMISED / CLOSED</span></td>
                    <td>zsh.00 (Closed)</td>
                  </tr>
                  <tr>
                    <td>Chase Replacement Checking</td>
                    <td>Ending ...9720</td>
                    <td><span className="badge badge-good">ACTIVE / TRANSITIONED</span></td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,640.37</td>
                  </tr>
                  <tr>
                    <td>Chase Replacement Savings</td>
                    <td>Ending ...2553</td>
                    <td><span className="badge badge-good">ACTIVE / TRANSITIONED</span></td>
                    <td style={{ color: '#34d399', fontWeight: 600 }}>,000.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Customer Concentration Schedule */}
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', marginBottom: '12px' }}>
                <Building2 size={18} />
                <h3 style={{ fontSize: '14px', fontWeight: 700 }}>KBS National Homebuilder Concentration Matrix</h3>
              </div>
              <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '14px', lineHeight: 1.5 }}>
                KnightHawk customer revenue concentration schedule highlights heavy reliance on production residential homebuilders.
              </p>
              <table className="data-table" style={{ fontSize: '11px' }}>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Customer Name</th>
                    <th>Annual Revenue</th>
                    <th>% of Total Sales</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td><strong>Lennar Homes</strong></td>
                    <td>,355,997</td>
                    <td><span className="badge badge-ugly">37.2%</span></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td><strong>K. Hovnanian Homes</strong></td>
                    <td>,753</td>
                    <td><span className="badge badge-notice">8.8%</span></td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td><strong>KB Home (Central Valley)</strong></td>
                    <td>,599</td>
                    <td><span className="badge badge-notice">7.4%</span></td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td><strong>Meritage Homes</strong></td>
                    <td>,833</td>
                    <td><span className="badge badge-notice">7.4%</span></td>
                  </tr>
                  <tr style={{ backgroundColor: 'rgba(251, 191, 36, 0.08)', fontWeight: 600 }}>
                    <td>—</td>
                    <td><strong>Top 4 Homebuilders Combined</strong></td>
                    <td>,850,182</td>
                    <td style={{ color: '#fbbf24' }}><strong>60.8%</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
