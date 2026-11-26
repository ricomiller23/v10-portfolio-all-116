import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../lib/auth/session';
import { getDealCockpitMetrics } from '../lib/deal-engine/countdown';
import { getDbStore } from '../db';
import { 
  Building2, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  FolderTree, 
  ArrowRight, 
  ShieldAlert, ShieldCheck,
  Coins,
  FileCheck
} from 'lucide-react';

export default async function OverviewPage() {
  const currentUser = await getCurrentUser();
  const metrics = getDealCockpitMetrics();
  const store = getDbStore();
  const recentLogs = (store.auditLogs || []).slice(-6).reverse();

  return (
    <div className="page-container">
      {/* Welcome & Deal Status Header */}
      <div className="overview-header">
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
            {metrics.dealName}
          </h1>
          <p style={{ fontSize: '13px', color: '#94a3b8' }}>
            Confidential M&A Virtual Data Room • Codename: <code style={{ color: '#38bdf8' }}>{metrics.dealCodename}</code> • Logged in as <strong style={{ color: '#f1f5f9' }}>{currentUser.fullName}</strong> ({currentUser.organization})
          </p>
        </div>
        <div className="overview-header-actions" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link href="/filerooms" className="btn btn-primary">
            <FolderTree size={16} />
            Enter Filerooms
          </Link>
          {(currentUser.role === 'admin' || currentUser.role === 'seller_team') && (
            <Link href="/deal-intelligence" className="btn btn-secondary">
              Deal Intelligence & Findings
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {metrics.criticalAlerts.length > 0 && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '8px',
          padding: '16px 20px',
          marginBottom: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <AlertTriangle size={18} color="#ef4444" />
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f87171', textTransform: 'uppercase' }}>
              Deal Guardian • Critical Diligence Discrepancies Detected ({metrics.criticalAlerts.length})
            </h3>
          </div>
          <div style={{ display: 'grid', gap: '8px' }}>
            {metrics.criticalAlerts.map((alert, idx) => (
              <div key={idx} style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: '#cbd5e1' }}>
                <span className={`badge ${alert.severity === 'critical' ? 'badge-ugly' : 'badge-bad'}`}>
                  {alert.target}
                </span>
                <span>{alert.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Headline TEV</div>
          <div className="metric-value" style={{ color: '#38bdf8' }}>{metrics.headlineTevFormatted}</div>
          <div className="metric-sub">Total Enterprise Valuation</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Cash at Close</div>
          <div className="metric-value">{metrics.cashAtCloseFormatted}</div>
          <div className="metric-sub">Senior Debt + Sponsor Equity</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Seller Rollover</div>
          <div className="metric-value" style={{ color: '#34d399' }}>{metrics.sellerRolloverFormatted}</div>
          <div className="metric-sub">{metrics.sellerRolloverPercentage} Blended Equity Rollover</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Seller Notes & Earnouts</div>
          <div className="metric-value">{metrics.sellerNoteFormatted}</div>
          <div className="metric-sub">$1.2M Earnout + $333K Sub Note</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Real Estate Portfolio</div>
          <div className="metric-value" style={{ color: '#fbbf24' }}>{metrics.realEstatePortfolioTotalFormatted}</div>
          <div className="metric-sub">Independent Appraisals (09/2026)</div>
        </div>
      </div>

      {/* Multi-Target Tracking Table */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>
              Multi-Target Exclusivity & Closing Deadlines
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Enforcing zero-leakage exclusivity countdowns and executed LOI extension document audit
            </p>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Target Business</th>
              <th>LOI Date</th>
              <th>LOI Status</th>
              <th>Exclusivity End</th>
              <th>Countdown Alert</th>
              <th>Executed Extension</th>
              <th>Closing Deadline</th>
              <th>Appraised Real Estate</th>
            </tr>
          </thead>
          <tbody>
            {metrics.targets.map((target) => (
              <tr key={target.targetId}>
                <td>
                  <strong style={{ color: '#f1f5f9' }}>{target.targetName}</strong>
                </td>
                <td>{new Date(target.loiDate).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${target.loiSignedStatus === 'fully_executed' ? 'badge-good' : 'badge-bad'}`}>
                    {target.loiSignedStatus.replace('_', ' ')}
                  </span>
                </td>
                <td>{new Date(target.exclusivityEndDate).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${
                    target.exclusivityAlertLevel === 'critical' ? 'badge-ugly' :
                    target.exclusivityAlertLevel === 'warning' ? 'badge-bad' : 'badge-good'
                  }`}>
                    {target.daysRemainingExclusivity} days ({target.hoursRemainingExclusivity} hrs)
                  </span>
                </td>
                <td>
                  {target.isExtensionMissing ? (
                    <span className="badge badge-ugly" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <AlertTriangle size={12} />
                      MISSING RECEIPT
                    </span>
                  ) : (
                    <span className="badge badge-good" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} />
                      ON FILE
                    </span>
                  )}
                </td>
                <td>{new Date(target.closingDeadline).toLocaleDateString()}</td>
                <td>
                  {target.realEstateAppraisalCents > 0 ? (
                    <strong style={{ color: '#fbbf24' }}>
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(target.realEstateAppraisalCents / 100)}
                    </strong>
                  ) : (
                    <span style={{ color: '#64748b' }}>Leased Facilities</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Two Column Section: Root Filerooms and Recent Cryptographic Audit Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {/* Fileroom Folders */}
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FolderTree size={16} color="#38bdf8" />
              Datasite Decimal Filerooms
            </h2>
            <Link href="/filerooms" style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 600 }}>
              View All Documents →
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '10px' }}>
            {(store.filerooms || []).map((room: any) => {
              const docCount = (store.documents || []).filter((d: any) => d.fileroomId === room.id).length;
              return (
                <Link
                  key={room.id}
                  href={`/filerooms?room=${room.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="index-code">{room.indexPrefix}</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9' }}>{room.name}</span>
                  </div>
                  <span style={{ fontSize: '11px', color: '#94a3b8', backgroundColor: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: '4px' }}>
                    {docCount} documents
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Cryptographic SHA-256 Audit Trail Snippet */}
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="#10b981" />
              Real-Time Immutable Audit Trail
            </h2>
            {currentUser.role === 'admin' && (
              <Link href="/audit" style={{ fontSize: '12px', color: '#10b981', fontWeight: 600 }}>
                Full Hash-Chain →
              </Link>
            )}
          </div>

          <div style={{ display: 'grid', gap: '8px' }}>
            {recentLogs.map((log: any) => (
              <div
                key={log.id}
                style={{
                  padding: '10px 12px',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '12px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ color: '#38bdf8' }}>{log.action}</strong>
                  <span style={{ color: '#64748b', fontSize: '10px' }}>
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '11px' }}>
                  <span>{log.userEmail}</span>
                  <code style={{ fontSize: '10px', color: '#cbd5e1' }}>
                    {log.eventHash ? `${log.eventHash.substring(0, 12)}...` : 'genesis'}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
