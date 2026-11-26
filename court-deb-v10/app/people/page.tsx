'use client';

import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Users, Pencil, Trash2, X, Save } from 'lucide-react';
import { getPeople, savePerson, deletePerson } from '@/lib/store';
import { Person } from '@/lib/types';

const BLANK: Omit<Person, 'id' | 'createdAt'> = {
  name: '',
  role: '',
  department: '',
  notes: '',
  behaviorPatterns: '',
  statementsRecorded: '',
};

export default function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([]);
  const [modal, setModal] = useState<Partial<Person> | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const refresh = () => setPeople(getPeople());
  useEffect(() => { refresh(); }, []);

  const handleSave = () => {
    if (!modal) return;
    const now = new Date().toISOString();
    const person: Person = {
      id: modal.id || uuidv4(),
      name: modal.name || '',
      role: modal.role || '',
      department: modal.department || '',
      notes: modal.notes || '',
      behaviorPatterns: modal.behaviorPatterns || '',
      statementsRecorded: modal.statementsRecorded || '',
      createdAt: modal.createdAt || now,
    };
    savePerson(person);
    refresh();
    setModal(null);
  };

  const handleDelete = (id: string) => {
    deletePerson(id);
    refresh();
    setConfirmDelete(null);
  };

  const set = (field: string, value: string) =>
    setModal((m) => m ? { ...m, [field]: value } : m);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Registry</div>
          <h1 className="page-title font-display">People of Interest</h1>
          <p className="page-subtitle">Track managers, HR, and colleagues involved in incidents</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ ...BLANK })}>
          <Plus size={16} /> Add Person
        </button>
      </div>

      {people.length === 0 ? (
        <div className="glass-card">
          <div className="empty-state">
            <div className="empty-state-icon"><Users size={48} color="var(--text-muted)" /></div>
            <div className="empty-state-title">No people recorded yet</div>
            <div className="empty-state-desc">Add the managers, HR representatives, and colleagues involved in incidents.</div>
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setModal({ ...BLANK })}>
              <Plus size={14} /> Add First Person
            </button>
          </div>
        </div>
      ) : (
        <div className="grid-2">
          {people.map((person, i) => (
            <div key={person.id} className="glass-card animate-in" style={{ padding: 24, animationDelay: `${i * 50}ms`, borderTop: '2px solid var(--gold-dim)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
                    border: '1px solid var(--border-accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, fontWeight: 700, color: 'var(--gold)',
                    fontFamily: 'Playfair Display, serif',
                  }}>
                    {person.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{person.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{person.role}{person.department ? ` · ${person.department}` : ''}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-ghost btn-icon" onClick={() => setModal(person)}><Pencil size={14} /></button>
                  <button className="btn btn-danger btn-icon" onClick={() => setConfirmDelete(person.id)}><Trash2 size={14} /></button>
                </div>
              </div>

              {person.behaviorPatterns && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Behavior Patterns</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6, borderLeft: '2px solid var(--border-accent)' }}>
                    {person.behaviorPatterns}
                  </div>
                </div>
              )}

              {person.statementsRecorded && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Recorded Statements</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '8px 12px', background: 'rgba(239,68,68,0.04)', borderRadius: 6, borderLeft: '2px solid rgba(239,68,68,0.3)', fontStyle: 'italic' }}>
                    &ldquo;{person.statementsRecorded}&rdquo;
                  </div>
                </div>
              )}

              {person.notes && (
                <div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Notes</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>{person.notes}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 620 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 className="font-display" style={{ fontSize: 22 }}>{modal.id ? 'Edit Person' : 'Add Person of Interest'}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" placeholder="First Last" value={modal.name || ''} onChange={(e) => set('name', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Role / Title</label>
                <input className="form-input" placeholder="e.g. Branch Manager" value={modal.role || ''} onChange={(e) => set('role', e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-input" placeholder="e.g. Retail Banking Operations" value={modal.department || ''} onChange={(e) => set('department', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Behavior Patterns Observed</label>
              <textarea className="form-textarea" style={{ minHeight: 90 }} placeholder="Describe patterns of discriminatory, hostile, or retaliatory behavior..." value={modal.behaviorPatterns || ''} onChange={(e) => set('behaviorPatterns', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Recorded Statements (Direct Quotes)</label>
              <textarea className="form-textarea" style={{ minHeight: 90 }} placeholder="Record any statements made that were discriminatory, threatening, or hostile..." value={modal.statementsRecorded || ''} onChange={(e) => set('statementsRecorded', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Additional Notes</label>
              <textarea className="form-textarea" style={{ minHeight: 70 }} placeholder="Other relevant context..." value={modal.notes || ''} onChange={(e) => set('notes', e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={!modal.name?.trim()}>
                <Save size={14} /> Save Person
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12, color: 'var(--danger)' }}>Remove Person?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>This will remove this person from your registry. Incidents they&apos;re linked to will not be affected.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>Remove</button>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
