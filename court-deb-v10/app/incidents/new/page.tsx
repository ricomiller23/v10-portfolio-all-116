'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { ArrowLeft, Save, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { saveIncident, generateCaseNumber } from '@/lib/store';
import { Incident, IncidentType, Severity } from '@/lib/types';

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

export default function NewIncidentPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [witnessInput, setWitnessInput] = useState('');
  const [personInput, setPersonInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    location: '',
    type: 'age_discrimination' as IncidentType,
    title: '',
    narrative: '',
    witnesses: [] as string[],
    personsInvolved: [] as string[],
    evidenceDescription: '',
    severity: 3 as Severity,
    emotionalImpact: '',
    followUpRequired: false,
  });

  const set = (field: string, value: unknown) =>
    setForm((f) => ({ ...f, [field]: value }));

  const addWitness = () => {
    if (witnessInput.trim()) {
      set('witnesses', [...form.witnesses, witnessInput.trim()]);
      setWitnessInput('');
    }
  };

  const addPerson = () => {
    if (personInput.trim()) {
      set('personsInvolved', [...form.personsInvolved, personInput.trim()]);
      setPersonInput('');
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.narrative.trim()) e.narrative = 'Narrative is required';
    if (!form.date) e.date = 'Date is required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSaving(true);
    const now = new Date().toISOString();
    const incident: Incident = {
      id: uuidv4(),
      caseNumber: generateCaseNumber(),
      ...form,
      createdAt: now,
      updatedAt: now,
    };
    saveIncident(incident);
    router.push('/incidents');
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Link href="/incidents" className="btn btn-ghost btn-sm" style={{ marginBottom: 12 }}>
            <ArrowLeft size={14} /> Back to Incidents
          </Link>
          <h1 className="page-title font-display">Log New Incident</h1>
          <p className="page-subtitle">Document this incident with as much detail as possible. More detail = stronger case.</p>
        </div>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="alert alert-danger" style={{ marginBottom: 24 }}>
          <strong>Please fix the following errors:</strong>
          <ul style={{ marginTop: 8, paddingLeft: 20 }}>
            {Object.values(errors).map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      <div className="flex-responsive">
        {/* Main Form */}
        <div style={{ flex: 1 }}>
          {/* Basic info */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 18, marginBottom: 20 }}>Basic Information</h2>

            <div className="form-group">
              <label className="form-label">Incident Title *</label>
              <input
                className="form-input"
                placeholder="Brief descriptive title (e.g. 'Manager excluded me from quarterly planning meeting')"
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
              />
              {errors.title && <div style={{ color: 'var(--danger)', fontSize: 12, marginTop: 4 }}>{errors.title}</div>}
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input type="date" className="form-input" value={form.date} onChange={(e) => set('date', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <input type="time" className="form-input" value={form.time} onChange={(e) => set('time', e.target.value)} />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Incident Type *</label>
                <select className="form-select" value={form.type} onChange={(e) => set('type', e.target.value as IncidentType)}>
                  {INCIDENT_TYPES.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Location / Setting</label>
                <input
                  className="form-input"
                  placeholder="e.g. Conference Room B, via Zoom, Slack, etc."
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 18, marginBottom: 8 }}>Detailed Account *</h2>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Write exactly what happened, in your own words. Include specific statements made, tone, body language, and context. The more specific, the better.
            </p>
            <div className="form-group">
              <textarea
                className="form-textarea"
                style={{ minHeight: 220 }}
                placeholder="Describe what happened in detail: What was said? Who was present? What was the context? What was the impact on you? Include direct quotes where possible..."
                value={form.narrative}
                onChange={(e) => set('narrative', e.target.value)}
              />
              {errors.narrative && <div style={{ color: 'var(--danger)', fontSize: 12, marginTop: 4 }}>{errors.narrative}</div>}
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, textAlign: 'right' }}>
                {form.narrative.length} characters
              </div>
            </div>
          </div>

          {/* People */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 18, marginBottom: 20 }}>People Involved</h2>

            <div className="form-group">
              <label className="form-label">Persons Who Acted Against You</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input
                  className="form-input"
                  placeholder="Name + role (e.g. John Smith, VP Operations)"
                  value={personInput}
                  onChange={(e) => setPersonInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addPerson())}
                />
                <button className="btn btn-ghost" onClick={addPerson}><Plus size={14} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {form.personsInvolved.map((p, i) => (
                  <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 100, fontSize: 12, color: '#fca5a5' }}>
                    {p}
                    <button onClick={() => set('personsInvolved', form.personsInvolved.filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                      <X size={12} color="#fca5a5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Witnesses (People Who Observed)</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input
                  className="form-input"
                  placeholder="Name + role (e.g. Sarah Chen, Analyst)"
                  value={witnessInput}
                  onChange={(e) => setWitnessInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addWitness())}
                />
                <button className="btn btn-ghost" onClick={addWitness}><Plus size={14} /></button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {form.witnesses.map((w, i) => (
                  <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 100, fontSize: 12, color: '#86efac' }}>
                    {w}
                    <button onClick={() => set('witnesses', form.witnesses.filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                      <X size={12} color="#86efac" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Evidence & Impact */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 18, marginBottom: 20 }}>Evidence & Impact</h2>

            <div className="form-group">
              <label className="form-label">Evidence Available</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 100 }}
                placeholder="Describe any evidence you have or should obtain (emails, texts, documents, recordings, etc.)"
                value={form.evidenceDescription}
                onChange={(e) => set('evidenceDescription', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Personal & Emotional Impact</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: 100 }}
                placeholder="How did this affect you? (stress, anxiety, sleep disruption, medical impact, job performance impact, etc.)"
                value={form.emotionalImpact}
                onChange={(e) => set('emotionalImpact', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.followUpRequired}
                  onChange={(e) => set('followUpRequired', e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: 'var(--gold)' }}
                />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Flag for follow-up (requires further action / documentation)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ flexBasis: 260, flexShrink: 0 }}>
          {/* Severity */}
          <div className="glass-card" style={{ padding: 24, marginBottom: 16, position: 'sticky', top: 20 }}>
            <h3 className="font-display" style={{ fontSize: 16, marginBottom: 16 }}>Severity Rating</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[5, 4, 3, 2, 1].map((s) => (
                <button
                  key={s}
                  onClick={() => set('severity', s as Severity)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    borderRadius: 8,
                    border: form.severity === s ? '1px solid var(--gold)' : '1px solid var(--border)',
                    background: form.severity === s ? 'var(--gold-dim)' : 'rgba(255,255,255,0.03)',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <span style={{ color: 'var(--gold)', fontSize: 13 }}>{'★'.repeat(s)}{'☆'.repeat(5 - s)}</span>
                  <span style={{ fontSize: 12, color: form.severity === s ? 'var(--gold)' : 'var(--text-muted)', fontWeight: form.severity === s ? 600 : 400 }}>
                    {SEVERITY_LABELS[s]}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: 12, background: 'rgba(255,255,255,0.03)', borderRadius: 8, fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text-secondary)' }}>Rate based on:</strong><br/>
              Impact on your career, health, and dignity. Higher = more egregious.
            </div>
          </div>

          {/* Smart Prompts */}
          <div className="glass-card" style={{ padding: 20, marginBottom: 16 }}>
            <h3 className="font-display" style={{ fontSize: 14, marginBottom: 12, color: 'var(--gold)' }}>💡 Smart Prompts</h3>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
              Check if this incident involves subtle retaliation or age discrimination:
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Were you excluded from an email/meeting?',
                'Was "coded" age language used?',
                'Are your job duties being changed?',
                'Are you facing impossible metrics?',
              ].map((prompt, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <input type="checkbox" style={{ marginTop: 2, accentColor: 'var(--gold)' }} />
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{prompt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tips */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: 14, marginBottom: 12, color: 'var(--gold)' }}>⚖ Documentation Tips</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Log incidents immediately while details are fresh',
                'Include exact quotes wherever possible',
                'Note who else was present',
                'Describe tone and body language',
                'Connect to patterns of behavior',
                'Note any prior warnings or context',
              ].map((tip, i) => (
                <li key={i} style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }}>→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Submit bar */}
      <div
        style={{
          position: 'sticky',
          bottom: 20,
          marginTop: 24,
          display: 'flex',
          gap: 12,
          justifyContent: 'flex-end',
          padding: '16px 24px',
          background: 'rgba(8,12,24,0.9)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <Link href="/incidents" className="btn btn-ghost">Cancel</Link>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
          <Save size={16} />
          {saving ? 'Saving...' : 'Save Incident to Case File'}
        </button>
      </div>
    </div>
  );
}
