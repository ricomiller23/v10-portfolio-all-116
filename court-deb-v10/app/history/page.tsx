'use client';

import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Landmark, X, Save, Trash2, Pencil, ExternalLink } from 'lucide-react';
import { getHistory, saveHistory, deleteHistory } from '@/lib/store';
import { BankHistory } from '@/lib/types';

const BLANK: Omit<BankHistory, 'id' | 'createdAt'> = {
  caseTitle: '', year: '', caseNumber: '', claimType: '',
  outcome: '', settlementAmount: '', sourceUrl: '', notes: '',
};

const CLAIM_TYPES = [
  'Age Discrimination (ADEA)',
  'Race Discrimination',
  'Sex / Gender Discrimination',
  'Disability Discrimination (ADA)',
  'Religious Discrimination',
  'Hostile Work Environment',
  'Sexual Harassment',
  'Retaliation / Wrongful Termination',
  'Wage & Hour Violations',
  'EEOC Charge',
  'Class Action',
  'Other',
];

export default function HistoryPage() {
  const [history, setHistory] = useState<BankHistory[]>([]);
  const [modal, setModal] = useState<Partial<BankHistory> | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const refresh = () => setHistory(getHistory());
  useEffect(() => { refresh(); }, []);

  const handleSave = () => {
    if (!modal) return;
    const now = new Date().toISOString();
    const item: BankHistory = {
      id: modal.id || uuidv4(),
      caseTitle: modal.caseTitle || '',
      year: modal.year || '',
      caseNumber: modal.caseNumber || '',
      claimType: modal.claimType || '',
      outcome: modal.outcome || '',
      settlementAmount: modal.settlementAmount || '',
      sourceUrl: modal.sourceUrl || '',
      notes: modal.notes || '',
      createdAt: modal.createdAt || now,
    };
    saveHistory(item);
    refresh();
    setModal(null);
  };

  const set = (field: string, value: string) =>
    setModal((m) => m ? { ...m, [field]: value } : m);

  const OUTCOME_COLORS: Record<string, string> = {
    settled: '#f59e0b',
    plaintiff: '#22c55e',
    defendant: '#ef4444',
    dismissed: '#6b7280',
    ongoing: '#3b82f6',
  };

  const getOutcomeColor = (outcome: string) => {
    const lower = outcome.toLowerCase();
    if (lower.includes('settl')) return OUTCOME_COLORS.settled;
    if (lower.includes('plaintiff') || lower.includes('verdict for')) return OUTCOME_COLORS.plaintiff;
    if (lower.includes('dismiss')) return OUTCOME_COLORS.dismissed;
    if (lower.includes('ongoing') || lower.includes('pending')) return OUTCOME_COLORS.ongoing;
    return '#a78bfa';
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Opposition Research</div>
          <h1 className="page-title font-display">Bank Legal History</h1>
          <p className="page-subtitle">Document past lawsuits and settlements establishing a pattern of conduct</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ ...BLANK })}>
          <Plus size={16} /> Add Prior Case
        </button>
      </div>

      {/* Pattern alert */}
      {history.length >= 2 && (
        <div className="alert alert-warning" style={{ marginBottom: 28 }}>
          <strong>⚠ Pattern of Conduct Established:</strong> {history.length} prior cases documented. This establishes systemic discriminatory behavior and significantly strengthens your claim. Share this section with your attorney.
        </div>
      )}

      {history.length === 0 ? (
        <div className="glass-card">
          <div className="empty-state">
            <div className="empty-state-icon"><Landmark size={48} color="var(--text-muted)" /></div>
            <div className="empty-state-title">No prior cases documented</div>
            <div className="empty-state-desc">
              Research your bank&apos;s legal history using PACER, state court records, EEOC settlements, and news sources. A pattern of prior lawsuits greatly strengthens your case.
            </div>
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setModal({ ...BLANK })}>
              <Plus size={14} /> Add Prior Lawsuit
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {history.map((item, i) => {
            const outcomeColor = getOutcomeColor(item.outcome);
            return (
              <div key={item.id} className="glass-card animate-in" style={{ padding: 24, animationDelay: `${i * 50}ms`, borderLeft: `3px solid ${outcomeColor}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--gold)', fontFamily: 'Playfair Display, serif' }}>{item.year}</span>
                      {item.claimType && (
                        <span className="badge badge-gold">{item.claimType}</span>
                      )}
                      {item.outcome && (
                        <span style={{ fontSize: 11, padding: '2px 10px', borderRadius: 100, fontWeight: 600, background: `${outcomeColor}18`, color: outcomeColor, border: `1px solid ${outcomeColor}30` }}>
                          {item.outcome}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>{item.caseTitle}</div>
                    {item.caseNumber && (
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, fontFamily: 'monospace' }}>Case #{item.caseNumber}</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginLeft: 16, flexShrink: 0 }}>
                    <button className="btn btn-ghost btn-icon" onClick={() => setModal(item)}><Pencil size={14} /></button>
                    <button className="btn btn-danger btn-icon" onClick={() => setConfirmDelete(item.id)}><Trash2 size={14} /></button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 12 }}>
                  {item.settlementAmount && (
                    <div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>Settlement / Judgment</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#22c55e' }}>{item.settlementAmount}</div>
                    </div>
                  )}
                </div>

                {item.notes && (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, borderLeft: '2px solid var(--border-accent)', marginBottom: 12 }}>
                    {item.notes}
                  </div>
                )}

                {item.sourceUrl && (
                  <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--gold)', textDecoration: 'none' }}>
                    <ExternalLink size={12} /> View Source
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Research tips */}
      {history.length === 0 && (
        <div className="glass-card" style={{ padding: 24, marginTop: 24 }}>
          <h3 className="font-display" style={{ fontSize: 16, marginBottom: 16, color: 'var(--gold)' }}>🔍 Research Resources</h3>
          <div className="grid-2">
            {[
              { name: 'PACER (Federal Courts)', url: 'https://pacer.gov', desc: 'Federal court case records and dockets' },
              { name: 'EEOC Newsroom', url: 'https://eeoc.gov/newsroom', desc: 'EEOC settlements and consent decrees' },
              { name: 'Google News', url: 'https://news.google.com', desc: 'Search "[Bank Name] lawsuit settlement discrimination"' },
              { name: 'Bloomberg Law', url: 'https://bloomberglaw.com', desc: 'Commercial legal research database' },
            ].map(({ name, url, desc }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 8, textDecoration: 'none', display: 'block', transition: 'all 0.15s' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)', marginBottom: 4 }}>{name} ↗</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{desc}</div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 className="font-display" style={{ fontSize: 22 }}>{modal.id ? 'Edit Prior Case' : 'Add Prior Lawsuit / Settlement'}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
            </div>

            <div className="form-group">
              <label className="form-label">Case / Matter Title *</label>
              <input className="form-input" placeholder="e.g. Smith v. First National Bank — ADEA Discrimination" value={modal.caseTitle || ''} onChange={(e) => set('caseTitle', e.target.value)} />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Year</label>
                <input className="form-input" placeholder="e.g. 2019" value={modal.year || ''} onChange={(e) => set('year', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Case / Docket Number</label>
                <input className="form-input" placeholder="e.g. 2:19-cv-01234" value={modal.caseNumber || ''} onChange={(e) => set('caseNumber', e.target.value)} />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Claim Type</label>
                <select className="form-select" value={modal.claimType || ''} onChange={(e) => set('claimType', e.target.value)}>
                  <option value="">Select type...</option>
                  {CLAIM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Settlement / Judgment Amount</label>
                <input className="form-input" placeholder="e.g. $2.5M, Undisclosed" value={modal.settlementAmount || ''} onChange={(e) => set('settlementAmount', e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Outcome</label>
              <input className="form-input" placeholder="e.g. Settled, Jury verdict for plaintiff, Dismissed" value={modal.outcome || ''} onChange={(e) => set('outcome', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Source URL</label>
              <input className="form-input" type="url" placeholder="https://..." value={modal.sourceUrl || ''} onChange={(e) => set('sourceUrl', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Notes & Relevance to Your Case</label>
              <textarea className="form-textarea" style={{ minHeight: 90 }} placeholder="How does this prior case relate to your situation? What patterns does it establish?" value={modal.notes || ''} onChange={(e) => set('notes', e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={!modal.caseTitle?.trim()}>
                <Save size={14} /> Save Case
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12, color: 'var(--danger)' }}>Remove Prior Case?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>This will remove this case from your legal history database.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={() => { deleteHistory(confirmDelete); refresh(); setConfirmDelete(null); }}>Remove</button>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
