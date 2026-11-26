'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save, Plus, X, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { getIncidents, saveIncident, deleteIncident } from '@/lib/store';
import { Incident, IncidentType, Severity } from '@/lib/types';
import { format } from 'date-fns';

const INCIDENT_TYPES: { value: IncidentType; label: string }[] = [
  { value: 'age_discrimination', label: 'Age Discrimination' },
  { value: 'hostile_environment', label: 'Hostile Work Environment' },
  { value: 'retaliation', label: 'Retaliation' },
  { value: 'unequal_treatment', label: 'Unequal Treatment' },
  { value: 'verbal_abuse', label: 'Verbal Abuse' },
  { value: 'written_abuse', label: 'Written Abuse (Email/Memo)' },
  { value: 'exclusion', label: 'Exclusion from Meetings/Opportunities' },
  { value: 'demotion_threat', label: 'Demotion / Job Threat' },
  { value: 'pip_pressure', label: 'PIP / Performance Pressure' },
  { value: 'favoritism', label: 'Favoritism (Younger Employees)' },
  { value: 'wrongful_discipline', label: 'Wrongful Discipline' },
  { value: 'other', label: 'Other' },
];

const SEVERITY_LABELS = ['', 'Minor', 'Low', 'Moderate', 'High', 'Severe'];

import { Suspense } from 'react';

function IncidentDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') as string;
  const router = useRouter();

  const [incident, setIncident] = useState<Incident | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Incident>>({});
  const [witnessInput, setWitnessInput] = useState('');
  const [personInput, setPersonInput] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const incidents = getIncidents();
    const found = incidents.find((i) => i.id === id);
    if (found) {
      setIncident(found);
      setForm(found);
    }
  }, [id]);

  if (!incident) return (
    <div className="empty-state">
      <div className="empty-state-title">Incident not found</div>
      <Link href="/incidents" className="btn btn-ghost" style={{ marginTop: 16 }}><ArrowLeft size={14} /> Back</Link>
    </div>
  );

  const set = (field: string, value: unknown) => setForm((f) => ({ ...f, [field]: value }));

  const handleSave = () => {
    const updated = { ...incident, ...form, updatedAt: new Date().toISOString() };
    saveIncident(updated as Incident);
    setIncident(updated as Incident);
    setEditing(false);
  };

  const handleDelete = () => {
    deleteIncident(id);
    router.push('/incidents');
  };

  const TYPE_COLORS: Record<string, string> = {
    age_discrimination: '#ef4444', hostile_environment: '#f59e0b', retaliation: '#e879f9',
    unequal_treatment: '#3b82f6', verbal_abuse: '#f97316', written_abuse: '#fb923c',
    exclusion: '#a78bfa', demotion_threat: '#ef4444', pip_pressure: '#f59e0b',
    favoritism: '#60a5fa', wrongful_discipline: '#ef4444', other: '#6b7280',
  };
  const color = TYPE_COLORS[incident.type] || '#6b7280';
  const typeLabel = INCIDENT_TYPES.find((t) => t.value === incident.type)?.label || incident.type;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <Link href="/incidents" className="btn btn-ghost btn-sm" style={{ marginBottom: 12 }}>
            <ArrowLeft size={14} /> Back to Incidents
          </Link>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--text-muted)', marginBottom: 6 }}>
            {incident.caseNumber}
          </div>
          <h1 className="page-title font-display">{incident.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {editing ? (
            <>
              <button className="btn btn-ghost" onClick={() => { setForm(incident); setEditing(false); }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}><Save size={14} /> Save Changes</button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={() => setEditing(true)}>Edit</button>
              <button className="btn btn-danger" onClick={() => setConfirmDelete(true)}><Trash2 size={14} /></button>
            </>
          )}
        </div>
      </div>

      {/* Header badges */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
        <span style={{ padding: '4px 14px', background: `${color}18`, color, border: `1px solid ${color}30`, borderRadius: 100, fontSize: 12, fontWeight: 600 }}>
          {typeLabel}
        </span>
        <span style={{ padding: '4px 14px', background: 'var(--gold-dim)', color: 'var(--gold)', border: '1px solid var(--border-accent)', borderRadius: 100, fontSize: 12, fontWeight: 600 }}>
          {'★'.repeat(incident.severity)}{'☆'.repeat(5 - incident.severity)} {SEVERITY_LABELS[incident.severity]}
        </span>
        {incident.followUpRequired && (
          <span className="badge badge-danger">⚠ Follow-up Required</span>
        )}
        <span className="badge badge-muted">
          Logged {format(new Date(incident.createdAt), 'MMM d, yyyy')}
        </span>
      </div>

      <div className="flex-responsive">
        {/* Main content */}
        <div style={{ flex: 1 }}>
          {/* Basic info */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 17, marginBottom: 18 }}>Incident Details</h2>
            {editing ? (
              <div>
                <div className="form-group">
                  <label className="form-label">Title</label>
                  <input className="form-input" value={form.title || ''} onChange={(e) => set('title', e.target.value)} />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input type="date" className="form-input" value={form.date || ''} onChange={(e) => set('date', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Time</label>
                    <input type="time" className="form-input" value={form.time || ''} onChange={(e) => set('time', e.target.value)} />
                  </div>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-select" value={form.type || ''} onChange={(e) => set('type', e.target.value)}>
                      {INCIDENT_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input className="form-input" value={form.location || ''} onChange={(e) => set('location', e.target.value)} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid-2" style={{ gap: 20 }}>
                {[
                  ['Date', format(new Date(incident.date), 'EEEE, MMMM d, yyyy')],
                  ['Time', incident.time],
                  ['Location', incident.location || '—'],
                  ['Type', typeLabel],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 14, color: 'var(--text-primary)' }}>{value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Narrative */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 17, marginBottom: 16 }}>Detailed Account</h2>
            {editing ? (
              <textarea className="form-textarea" style={{ minHeight: 200 }} value={form.narrative || ''} onChange={(e) => set('narrative', e.target.value)} />
            ) : (
              <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 14, whiteSpace: 'pre-wrap' }}>
                {incident.narrative}
              </div>
            )}
          </div>

          {/* Evidence & Impact */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 17, marginBottom: 16 }}>Evidence & Personal Impact</h2>
            {editing ? (
              <div>
                <div className="form-group">
                  <label className="form-label">Evidence Available</label>
                  <textarea className="form-textarea" value={form.evidenceDescription || ''} onChange={(e) => set('evidenceDescription', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Personal Impact</label>
                  <textarea className="form-textarea" value={form.emotionalImpact || ''} onChange={(e) => set('emotionalImpact', e.target.value)} />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.followUpRequired || false} onChange={(e) => set('followUpRequired', e.target.checked)} style={{ accentColor: 'var(--gold)' }} />
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Follow-up required</span>
                </label>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {incident.evidenceDescription && (
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Evidence Available</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>{incident.evidenceDescription}</div>
                  </div>
                )}
                {incident.emotionalImpact && (
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Personal Impact</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>{incident.emotionalImpact}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Severity (edit mode) */}
          {editing && (
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 className="font-display" style={{ fontSize: 15, marginBottom: 14 }}>Severity</h3>
              {[5, 4, 3, 2, 1].map((s) => (
                <button key={s} onClick={() => set('severity', s)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 12px', borderRadius: 7, border: form.severity === s ? '1px solid var(--gold)' : '1px solid var(--border)', background: form.severity === s ? 'var(--gold-dim)' : 'transparent', cursor: 'pointer', marginBottom: 6 }}>
                  <span style={{ color: 'var(--gold)', fontSize: 12 }}>{'★'.repeat(s)}{'☆'.repeat(5 - s)}</span>
                  <span style={{ fontSize: 12, color: form.severity === s ? 'var(--gold)' : 'var(--text-muted)' }}>{SEVERITY_LABELS[s]}</span>
                </button>
              ))}
            </div>
          )}

          {/* People */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: 15, marginBottom: 14 }}>Persons Involved</h3>
            {editing ? (
              <div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  <input className="form-input" style={{ fontSize: 12 }} placeholder="Add person..." value={personInput} onChange={(e) => setPersonInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (personInput.trim()) { set('personsInvolved', [...(form.personsInvolved || []), personInput.trim()]); setPersonInput(''); } } }} />
                  <button className="btn btn-ghost btn-sm" onClick={() => { if (personInput.trim()) { set('personsInvolved', [...(form.personsInvolved || []), personInput.trim()]); setPersonInput(''); } }}><Plus size={12} /></button>
                </div>
                {(form.personsInvolved || []).map((p, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', background: 'rgba(239,68,68,0.08)', borderRadius: 6, marginBottom: 4, fontSize: 12, color: '#fca5a5' }}>
                    {p}
                    <button onClick={() => set('personsInvolved', (form.personsInvolved || []).filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={11} color="#fca5a5" /></button>
                  </div>
                ))}
              </div>
            ) : (
              incident.personsInvolved.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>None recorded</div>
              ) : (
                incident.personsInvolved.map((p, i) => (
                  <div key={i} style={{ padding: '6px 10px', background: 'rgba(239,68,68,0.08)', borderRadius: 6, marginBottom: 4, fontSize: 12, color: '#fca5a5' }}>{p}</div>
                ))
              )
            )}
          </div>

          {/* Witnesses */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: 15, marginBottom: 14 }}>Witnesses</h3>
            {editing ? (
              <div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  <input className="form-input" style={{ fontSize: 12 }} placeholder="Add witness..." value={witnessInput} onChange={(e) => setWitnessInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (witnessInput.trim()) { set('witnesses', [...(form.witnesses || []), witnessInput.trim()]); setWitnessInput(''); } } }} />
                  <button className="btn btn-ghost btn-sm" onClick={() => { if (witnessInput.trim()) { set('witnesses', [...(form.witnesses || []), witnessInput.trim()]); setWitnessInput(''); } }}><Plus size={12} /></button>
                </div>
                {(form.witnesses || []).map((w, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', background: 'rgba(34,197,94,0.08)', borderRadius: 6, marginBottom: 4, fontSize: 12, color: '#86efac' }}>
                    {w}
                    <button onClick={() => set('witnesses', (form.witnesses || []).filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={11} color="#86efac" /></button>
                  </div>
                ))}
              </div>
            ) : (
              incident.witnesses.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>None recorded</div>
              ) : (
                incident.witnesses.map((w, i) => (
                  <div key={i} style={{ padding: '6px 10px', background: 'rgba(34,197,94,0.08)', borderRadius: 6, marginBottom: 4, fontSize: 12, color: '#86efac' }}>{w}</div>
                ))
              )
            )}
          </div>
        </div>
      </div>

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12, color: 'var(--danger)' }}>Delete Incident?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>This will permanently remove this incident. This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={handleDelete}>Yes, Delete</button>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function IncidentDetailPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40, color: 'var(--text-muted)' }}>Loading...</div>}>
      <IncidentDetailContent />
    </Suspense>
  );
}
