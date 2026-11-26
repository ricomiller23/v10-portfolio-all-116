'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  FileText, 
  ShieldAlert, 
  Coins, 
  Plus, 
  Filter,
  DollarSign,
  TrendingDown,
  Building,
  ArrowUpRight
} from 'lucide-react';

interface DealIntelClientProps {
  metrics: any;
  findings: any[];
  targets: any[];
  documents: any[];
  currentUser: any;
}

export default function DealIntelClient({
  metrics,
  findings: initialFindings,
  targets,
  documents,
  currentUser,
}: DealIntelClientProps) {
  const router = useRouter();
  const [findings, setFindings] = useState(initialFindings);
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [targetFilter, setTargetFilter] = useState<string>('all');
  
  // Add Finding Modal State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [targetId, setTargetId] = useState(targets[0]?.id || '');
  const [severity, setSeverity] = useState<'good' | 'bad' | 'ugly'>('bad');
  const [category, setCategory] = useState('Quality of Earnings');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [sourceDocId, setSourceDocId] = useState(documents[0]?.id || '');
  const [sourcePageRef, setSourcePageRef] = useState('');
  const [financialImpactDollars, setFinancialImpactDollars] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredFindings = findings.filter((f) => {
    if (severityFilter !== 'all' && f.severity !== severityFilter) return false;
    if (targetFilter !== 'all' && f.targetId !== targetFilter) return false;
    return true;
  });

  const handleAddFinding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsSubmitting(true);

    try {
      const impactCents = Math.round((parseFloat(financialImpactDollars) || 0) * 100);
      const res = await fetch('/api/deal-intelligence/findings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId,
          severity,
          category,
          title,
          description,
          sourceDocumentId: sourceDocId,
          sourcePageRef,
          financialImpactCents: impactCents,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add finding');

      setFindings([data.finding, ...findings]);
      setIsAddOpen(false);
      setTitle('');
      setDescription('');
      setFinancialImpactDollars('');
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDollars = (cents: number) => {
    if (!cents) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Exclusivity Countdown Banner */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} color="#38bdf8" />
              Target Exclusivity & Executed Extension Status
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Real-time countdown to exclusivity lapse and definitive closing deadlines
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {metrics.targets.map((target: any) => (
            <div
              key={target.targetId}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: target.isExtensionMissing
                  ? '1px solid rgba(239, 68, 68, 0.4)'
                  : '1px solid var(--border-subtle)',
                borderRadius: '6px',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <strong style={{ fontSize: '14px', color: '#f1f5f9' }}>{target.targetName}</strong>
                <span className={`badge ${
                  target.exclusivityAlertLevel === 'critical' ? 'badge-ugly' :
                  target.exclusivityAlertLevel === 'warning' ? 'badge-bad' : 'badge-good'
                }`}>
                  {target.daysRemainingExclusivity} Days Left
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: '#94a3b8', margin: '12px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Exclusivity End:</span>
                  <strong style={{ color: '#f8fafc' }}>{new Date(target.exclusivityEndDate).toLocaleDateString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Closing Deadline:</span>
                  <strong style={{ color: '#f8fafc' }}>{new Date(target.closingDeadline).toLocaleDateString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Executed Extension:</span>
                  {target.isExtensionMissing ? (
                    <span style={{ color: '#ef4444', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <AlertTriangle size={12} />
                      MISSING RECEIPT
                    </span>
                  ) : (
                    <span style={{ color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} />
                      ON FILE
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Appraised Facility:</span>
                  <strong style={{ color: '#fbbf24' }}>
                    {target.realEstateAppraisalCents > 0 ? formatDollars(target.realEstateAppraisalCents) : 'Leased'}
                  </strong>
                </div>
              </div>

              {target.isExtensionMissing && (
                <div style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  padding: '8px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  color: '#f87171',
                  marginTop: '8px',
                }}>
                  Legal Action: Executed exclusivity extension amendment has not been uploaded to room.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Findings Register Header & Tally */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingDown size={18} color="#ef4444" />
              The Good, The Bad & The Ugly Diligence Register
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Institutional findings ledger tracking EBITDA risks, add-back disallowances, and customer concentration
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => setSeverityFilter('all')}
                className={`btn ${severityFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                All ({findings.length})
              </button>
              <button
                onClick={() => setSeverityFilter('good')}
                className={`btn ${severityFilter === 'good' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px', color: '#34d399' }}
              >
                Good ({metrics.findingsSummary.goodCount})
              </button>
              <button
                onClick={() => setSeverityFilter('bad')}
                className={`btn ${severityFilter === 'bad' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px', color: '#fbbf24' }}
              >
                Bad ({metrics.findingsSummary.badCount})
              </button>
              <button
                onClick={() => setSeverityFilter('ugly')}
                className={`btn ${severityFilter === 'ugly' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px', color: '#f87171' }}
              >
                Ugly ({metrics.findingsSummary.uglyCount})
              </button>
            </div>

            <button
              onClick={() => setIsAddOpen(true)}
              className="btn btn-primary"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              <Plus size={14} />
              Add Finding
            </button>
          </div>
        </div>

        {/* Findings Table */}
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '90px' }}>Severity</th>
              <th>Category</th>
              <th>Finding Title & Detailed Analysis</th>
              <th>Source Receipt</th>
              <th>Certainty</th>
              <th>Financial Impact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredFindings.map((f) => {
              const target = targets.find((t) => t.id === f.targetId);
              const sourceDoc = documents.find((d) => d.id === f.sourceDocumentId);

              return (
                <tr key={f.id}>
                  <td>
                    <span className={`badge badge-${f.severity}`}>
                      {f.severity.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <strong style={{ fontSize: '12px', color: '#cbd5e1' }}>{f.category}</strong>
                    <div style={{ fontSize: '10px', color: '#64748b' }}>{target?.targetName || 'Platform'}</div>
                  </td>
                  <td style={{ maxWidth: '420px' }}>
                    <div style={{ fontWeight: 600, color: '#f1f5f9', fontSize: '13px', marginBottom: '2px' }}>
                      {f.title}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.4 }}>
                      {f.description}
                    </div>
                  </td>
                  <td>
                    {sourceDoc ? (
                      <Link
                        href={`/viewer/${sourceDoc.id}`}
                        style={{ fontSize: '11px', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <FileText size={12} />
                        <span>{sourceDoc.indexNumber} {sourceDoc.title.substring(0, 24)}...</span>
                      </Link>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#64748b' }}>{f.sourcePageRef || 'Not yet sourced'}</span>
                    )}
                    {f.sourcePageRef && (
                      <div style={{ fontSize: '10px', color: '#64748b' }}>Ref: {f.sourcePageRef}</div>
                    )}
                  </td>
                  <td>
                    <span className="badge" style={{ backgroundColor: '#1e293b', color: '#cbd5e1' }}>
                      {f.certaintyTag}
                    </span>
                  </td>
                  <td>
                    {f.financialImpactCents > 0 ? (
                      <strong style={{ color: f.severity === 'ugly' ? '#f87171' : '#fbbf24', fontSize: '13px' }}>
                        {formatDollars(f.financialImpactCents)}
                      </strong>
                    ) : (
                      <span style={{ color: '#64748b' }}>—</span>
                    )}
                  </td>
                  <td>
                    <span className="badge" style={{ backgroundColor: '#1e293b', color: '#94a3b8' }}>
                      {f.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Finding Modal */}
      {isAddOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
              Record Diligence Finding
            </h3>
            <form onSubmit={handleAddFinding} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Target Company
                </label>
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                >
                  {targets.map((t) => (
                    <option key={t.id} value={t.id}>{t.targetName}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                    Severity
                  </label>
                  <select
                    value={severity}
                    onChange={(e: any) => setSeverity(e.target.value)}
                    style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                  >
                    <option value="good">Good (Value Creator)</option>
                    <option value="bad">Bad (Diligence Concern)</option>
                    <option value="ugly">Ugly (Deal Blocker / Disallowed)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                    Financial Impact ($)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 180000"
                    value={financialImpactDollars}
                    onChange={(e) => setFinancialImpactDollars(e.target.value)}
                    style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Quality of Earnings / Inventory Peg"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Finding Headline
                </label>
                <input
                  type="text"
                  placeholder="e.g. $180K Unsupported Depreciation Add-Back"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Detailed Description & Evidence
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide precise breakdown and contractual exposure..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Recording...' : 'Save Finding'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
