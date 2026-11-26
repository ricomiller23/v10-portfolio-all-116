import React from 'react';
import { 
  X, ExternalLink, ShieldCheck, AlertTriangle, Building, 
  FileText, CheckCircle, Scale, Award, Database, 
  DollarSign, PieChart, Users, Phone, MapPin, Download, Clock, Link2
} from 'lucide-react';

export default function ForensicDrawer({ issuer, onClose }) {
  if (!issuer) return null;

  const isDisqualified = issuer.hasToxicDebt || issuer.cleanShellScore === 0;

  const handleExportBrief = () => {
    const briefContent = `# SHELL FINDER • ISSUER FORENSIC DOSSIER
**Issuer Name:** ${issuer.companyName}
**CIK:** ${issuer.cik}
**Ticker:** ${issuer.ticker || 'UNQUOTED'} (${(issuer.allTickers || []).join(', ')})
**Primary Exchange:** ${issuer.exchange}
**Corporate State:** ${issuer.state}
**SIC Code:** ${issuer.sic} (${issuer.sicDescription})
**Archetype:** ${issuer.archetype}
**Clean Shell Score (SGSI):** ${issuer.cleanShellScore}/100
**Rating:** ${issuer.rating}
**Primary Receipt URL:** ${issuer.source_url}
**SEC Submissions API:** ${issuer.secSubmissionsApi}
**Retrieved At:** ${issuer.retrieved_at}

## BALANCE SHEET & FINANCIAL AUDIT (SEC XBRL)
- **Total Liabilities:** ${issuer.totalLiabilities !== null ? '$' + Number(issuer.totalLiabilities).toLocaleString() : 'Not yet sourced from XBRL'}
- **Cash & Equivalents:** ${issuer.cashAndEquivalents !== null ? '$' + Number(issuer.cashAndEquivalents).toLocaleString() : 'Not yet sourced from XBRL'}
- **Shares Outstanding:** ${issuer.sharesOutstanding !== null ? Number(issuer.sharesOutstanding).toLocaleString() : 'Not yet sourced from XBRL'}
- **Authorized Shares:** ${issuer.authorizedShares !== null ? Number(issuer.authorizedShares).toLocaleString() : 'Per Form 10 / Charter'}
- **Financials Reporting Date:** ${issuer.financialsAsOf || 'Not yet sourced'}
- **Financials Source:** ${issuer.financialsSourceUrl || issuer.secEdgarUrl}

## REGULATORY & DUE DILIGENCE FLAGS
- **Toxic Debt / Encumbrances:** ${issuer.hasToxicDebt ? 'TRIGGER: ' + issuer.toxicDebtDesc : 'None detected in reported XBRL statements'}
- **Registration Status:** ${issuer.stateGoodStanding}
- **PACER Litigation:** ${issuer.pacerLitigationStatus}
- **DTC Chill Status:** ${issuer.dtcChillStatus}
- **Rule 144(i) Status:** ${issuer.rule144Status}

## ENTITY CONTACT & LOCATION
- **Business Phone:** ${issuer.phone}
- **Business Address:** ${issuer.businessAddress}
- **Legal Counsel:** ${issuer.legalCounsel}
- **PCAOB Auditor:** ${issuer.auditor}

## RECENT PRIMARY SEC FILINGS
${(issuer.recentFilings || []).map(f => `- Form ${f.form} | Date: ${f.date} | Receipt: ${f.source_url || f.url}`).join('\n')}
`;

    const blob = new Blob([briefContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SHELL_DOSSIER_${issuer.normCik}_${issuer.companyName.replace(/[^a-zA-Z0-9]/g, '_')}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>
        
        {/* Drawer Header */}
        <div className="drawer-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
              <span className={`badge ${issuer.isPrime ? 'badge-green' : (isDisqualified ? 'badge-crimson' : 'badge-amber')}`}>
                {issuer.rating}
              </span>
              <span className="badge badge-blue font-mono">CIK: {issuer.cik}</span>
              {issuer.ticker && issuer.ticker !== 'UNQUOTED' && (
                <span className="badge badge-purple font-mono">${issuer.ticker}</span>
              )}
            </div>
            <h2 style={{ fontSize: '18px', color: '#ffffff', lineHeight: 1.2 }}>{issuer.companyName}</h2>
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={onClose} 
            aria-label="Close Forensic Drawer"
            style={{ width: '40px', height: '40px', padding: '0', minHeight: '40px', minWidth: '40px', borderRadius: '50%', flexShrink: 0 }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="drawer-body">
          
          {/* Top Score Banner */}
          <div style={{ 
            background: isDisqualified ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
            border: isDisqualified ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '10px',
            padding: '14px',
            marginBottom: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '11px', textTransform: 'uppercase', color: isDisqualified ? '#f87171' : '#34d399', fontWeight: 700 }}>
                SPAC-Grade Shell Index (SGSI)
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {isDisqualified ? issuer.toxicDebtDesc : 'Pristine balance sheet unencumbered by toxic conversion notes.'}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: isDisqualified ? '#ef4444' : '#10b981', fontFamily: 'var(--font-mono)' }}>
                {issuer.cleanShellScore}
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/100</span>
              </div>
            </div>
          </div>

          {/* Sourced Data Receipt Card */}
          <div style={{ background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.25)', borderRadius: '8px', padding: '12px', marginBottom: '18px', fontSize: '11.5px' }}>
            <div style={{ fontWeight: 700, color: '#60a5fa', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Link2 size={14} /> Primary SEC Source Receipt
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', flexWrap: 'wrap', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Direct EDGAR Browse:</span>
              <a href={issuer.source_url} target="_blank" rel="noreferrer" style={{ color: '#93c5fd', textDecoration: 'underline' }}>
                {issuer.source_url}
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Retrieved Timestamp:</span>
              <span className="font-mono" style={{ color: '#e2e8f0' }}>{issuer.retrieved_at}</span>
            </div>
          </div>

          {/* Balance Sheet Forensic Audit */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <DollarSign size={15} color="#3b82f6" /> Balance Sheet & Debt Audit (SEC XBRL)
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>TOTAL LIABILITIES</div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: issuer.totalLiabilities === 0 ? '#34d399' : (issuer.totalLiabilities === null ? 'var(--text-muted)' : (issuer.totalLiabilities > 50000 ? '#f87171' : '#fbbf24')), fontFamily: 'var(--font-mono)' }}>
                  {issuer.totalLiabilities !== null ? `$${Number(issuer.totalLiabilities).toLocaleString()}` : 'Not yet sourced'}
                </div>
                <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>
                  {issuer.totalLiabilities === 0 ? 'Pristine ($0 AP)' : (issuer.totalLiabilities === null ? 'XBRL Statement Pending' : 'Administrative Liabilities')}
                </div>
                {issuer.financialsAsOf && (
                  <div style={{ fontSize: '9px', color: '#60a5fa', marginTop: '4px' }}>
                    Last Filing: {issuer.financialsAsOf} {issuer.financialsForm ? `(${issuer.financialsForm})` : ''}
                  </div>
                )}
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>CASH & EQUIVALENTS</div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: issuer.cashAndEquivalents !== null ? '#60a5fa' : 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {issuer.cashAndEquivalents !== null ? `$${Number(issuer.cashAndEquivalents).toLocaleString()}` : 'Not yet sourced'}
                </div>
                <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>
                  {issuer.cashAndEquivalents !== null ? 'Reported Treasury' : 'XBRL Statement Pending'}
                </div>
              </div>
            </div>

            {/* Toxic Note Elimination Check */}
            <div style={{ marginTop: '10px', padding: '10px', background: isDisqualified ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)', borderRadius: '8px', border: isDisqualified ? '1px solid rgba(239, 68, 68, 0.2)' : '1px solid rgba(16, 185, 129, 0.2)', fontSize: '11.5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {isDisqualified ? (
                <>
                  <AlertTriangle size={16} color="#ef4444" style={{ flexShrink: 0 }} />
                  <span style={{ color: '#f87171' }}><strong>Red Flag:</strong> {issuer.toxicDebtDesc}</span>
                </>
              ) : (
                <>
                  <CheckCircle size={16} color="#10b981" style={{ flexShrink: 0 }} />
                  <span style={{ color: '#34d399' }}><strong>No Toxic Notes:</strong> No floorless convertible promissory notes or derivative liabilities reported.</span>
                </>
              )}
            </div>
          </div>

          {/* Capital Structure */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <PieChart size={15} color="#06b6d4" /> Share Capital Structure
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', textAlign: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>AUTHORIZED</div>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#ffffff', fontFamily: 'var(--font-mono)' }}>
                  {issuer.authorizedShares !== null ? Number(issuer.authorizedShares).toLocaleString() : 'Per Registration'}
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>OUTSTANDING SHARES</div>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#34d399', fontFamily: 'var(--font-mono)' }}>
                  {issuer.sharesOutstanding !== null ? Number(issuer.sharesOutstanding).toLocaleString() : 'Not yet sourced'}
                </div>
              </div>
            </div>
          </div>

                    {/* Entity Headquarters & Contact */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Building size={15} color="#3b82f6" /> Entity Location & Contact (SEC Submission)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Business Phone:</span>
                <span className="font-mono" style={{ fontWeight: 600, color: '#ffffff' }}>{issuer.phone}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Business Address:</span>
                <span style={{ color: '#e2e8f0', textAlign: 'right', maxWidth: '70%' }}>{issuer.businessAddress}</span>
              </div>
            </div>
          </div>

          {/* Institutional Pedigree (Legal & Auditor) */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={15} color="#8b5cf6" /> Professional Service Providers
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Securities Law Firm:</span>
                <span style={{ fontWeight: 700, color: '#ffffff' }}>{issuer.legalCounsel}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>PCAOB Independent Auditor:</span>
                <span style={{ fontWeight: 700, color: '#34d399' }}>{issuer.auditor}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Transfer Agent:</span>
                <span style={{ color: '#f59e0b' }}>{issuer.transferAgent}</span>
              </div>
            </div>
          </div>

          {/* SEC EDGAR Regulatory History */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
              <h3 style={{ fontSize: '13px', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={15} color="#f59e0b" /> Primary SEC EDGAR Filings
              </h3>
              <a 
                href={issuer.secEdgarUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-secondary" 
                style={{ padding: '3px 8px', fontSize: '10.5px', minHeight: '26px' }}
              >
                Browse All EDGAR <ExternalLink size={10} />
              </a>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {issuer.recentFilings && issuer.recentFilings.map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 700, color: '#60a5fa', fontFamily: 'var(--font-mono)' }}>Form {f.form}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{f.date}</span>
                  </div>
                  {f.source_url && (
                    <a href={f.source_url} target="_blank" rel="noreferrer" style={{ color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10.5px' }}>
                      Receipt <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Corporate Cleanliness & Good Standing */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Scale size={15} color="#10b981" /> Regulatory & Diligence Assessment
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11.5px' }}>
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>STATE CHARTER</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>{issuer.state} Corporation</div>
                <div style={{ color: '#34d399', fontSize: '10px' }}>{issuer.stateGoodStanding}</div>
              </div>
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>DTC ELIGIBILITY</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>FAST Electronic</div>
                <div style={{ color: '#fbbf24', fontSize: '10px' }}>{issuer.dtcChillStatus}</div>
              </div>
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>FEDERAL DOCKETS</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>PACER Dockets</div>
                <div style={{ color: '#fbbf24', fontSize: '10px' }}>{issuer.pacerLitigationStatus}</div>
              </div>
              <div style={{ padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>RULE 144(i) RESTRICTION</div>
                <div style={{ fontWeight: 700, color: '#ffffff' }}>Shell Restriction</div>
                <div style={{ color: '#34d399', fontSize: '10px' }}>{issuer.rule144Status}</div>
              </div>
            </div>
          </div>

          {/* Action CTAs in Sticky Footer for Mobile */}
          <div className="drawer-footer-actions">
            <a 
              href={issuer.secEdgarUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-primary" 
              style={{ flex: 1, minHeight: '44px' }}
            >
              SEC EDGAR Dossier <ExternalLink size={14} />
            </a>
            <button 
              className="btn btn-secondary" 
              style={{ minHeight: '44px' }}
              onClick={handleExportBrief}
            >
              <Download size={14} /> Export Brief (.md)
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
