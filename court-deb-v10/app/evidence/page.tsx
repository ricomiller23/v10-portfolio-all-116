'use client';

import { useEffect, useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, FileSearch, X, Save, Trash2, Pencil, Upload, Image as ImageIcon } from 'lucide-react';
import { Evidence, EvidenceType, EvidenceStatus } from '@/lib/types';
import { saveEvidenceToDB, getAllEvidenceFromDB, deleteEvidenceFromDB } from '@/lib/db';

const EV_TYPES: { value: EvidenceType; label: string; icon: string }[] = [
  { value: 'email', label: 'Email', icon: '✉️' },
  { value: 'text_message', label: 'Text Message', icon: '💬' },
  { value: 'voicemail', label: 'Voicemail', icon: '📞' },
  { value: 'document', label: 'Document', icon: '📄' },
  { value: 'recording', label: 'Recording', icon: '🎙️' },
  { value: 'photo', label: 'Photo / Screenshot', icon: '📷' },
  { value: 'witness_statement', label: 'Witness Statement', icon: '🗣️' },
  { value: 'performance_review', label: 'Performance Review', icon: '📊' },
  { value: 'policy_document', label: 'Policy Document', icon: '📋' },
  { value: 'other', label: 'Other', icon: '📁' },
];

const STATUS_CONFIG: Record<EvidenceStatus, { label: string; color: string; bg: string; border: string }> = {
  in_hand: { label: 'In Hand', color: '#22c55e', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)' },
  need_to_obtain: { label: 'Need to Obtain', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
  submitted_to_attorney: { label: 'Submitted to Attorney', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.25)' },
};

const BLANK: Omit<Evidence, 'id' | 'createdAt'> = {
  title: '', type: 'email', date: '', description: '', significance: '',
  status: 'need_to_obtain', linkedIncidents: [],
};

export default function EvidencePage() {
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [modal, setModal] = useState<Partial<Evidence> | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<EvidenceStatus | ''>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refresh = async () => {
    const data = await getAllEvidenceFromDB();
    setEvidence(data);
  };
  useEffect(() => { refresh(); }, []);

  const filtered = filterStatus ? evidence.filter((e) => e.status === filterStatus) : evidence;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      set('fileData', reader.result as string);
      set('fileName', file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!modal) return;
    const now = new Date().toISOString();
    const ev: Evidence = {
      id: modal.id || uuidv4(),
      title: modal.title || '',
      type: modal.type || 'other',
      date: modal.date || '',
      description: modal.description || '',
      significance: modal.significance || '',
      status: modal.status || 'need_to_obtain',
      linkedIncidents: modal.linkedIncidents || [],
      fileData: modal.fileData,
      fileName: modal.fileName,
      createdAt: modal.createdAt || now,
    };
    await saveEvidenceToDB(ev);
    refresh();
    setModal(null);
  };

  const set = (field: string, value: unknown) =>
    setModal((m) => m ? { ...m, [field]: value } : m);

  const counts = {
    in_hand: evidence.filter((e) => e.status === 'in_hand').length,
    need_to_obtain: evidence.filter((e) => e.status === 'need_to_obtain').length,
    submitted_to_attorney: evidence.filter((e) => e.status === 'submitted_to_attorney').length,
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Catalog</div>
          <h1 className="page-title font-display">Evidence Tracker</h1>
          <p className="page-subtitle">Catalog every piece of evidence supporting your case</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ ...BLANK })}>
          <Plus size={16} /> Add Evidence
        </button>
      </div>

      {/* Status summary */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {(Object.entries(STATUS_CONFIG) as [EvidenceStatus, typeof STATUS_CONFIG[EvidenceStatus]][]).map(([status, cfg]) => (
          <button
            key={status}
            onClick={() => setFilterStatus(filterStatus === status ? '' : status)}
            style={{
              padding: '16px 20px',
              background: filterStatus === status ? cfg.bg : 'rgba(255,255,255,0.03)',
              border: `1px solid ${filterStatus === status ? cfg.border : 'var(--border)'}`,
              borderRadius: 10,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: cfg.color, fontFamily: 'Playfair Display, serif', marginBottom: 4 }}>
              {counts[status]}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{cfg.label}</div>
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="glass-card">
          <div className="empty-state">
            <div className="empty-state-icon"><FileSearch size={48} color="var(--text-muted)" /></div>
            <div className="empty-state-title">No evidence catalogued yet</div>
            <div className="empty-state-desc">Start cataloguing emails, texts, documents, and other evidence that supports your case.</div>
            <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setModal({ ...BLANK })}>
              <Plus size={14} /> Add Evidence
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((ev, i) => {
            const cfg = STATUS_CONFIG[ev.status];
            const typeInfo = EV_TYPES.find((t) => t.value === ev.type);
            return (
              <div key={ev.id} className="glass-card animate-in" style={{ padding: 20, animationDelay: `${i * 40}ms`, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 28, flexShrink: 0, lineHeight: 1 }}>{typeInfo?.icon || '📁'}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{ev.title}</span>
                    <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 100, fontWeight: 600, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                      {cfg.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, display: 'flex', gap: 16 }}>
                    <span>{typeInfo?.label}</span>
                    {ev.date && <span>📅 {new Date(ev.date).toLocaleDateString()}</span>}
                  </div>
                  {ev.description && (
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{ev.description}</div>
                  )}
                  {ev.significance && (
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '8px 12px', background: 'rgba(201,168,76,0.05)', borderRadius: 6, borderLeft: '2px solid var(--border-accent)' }}>
                      <strong style={{ color: 'var(--gold)' }}>Case significance:</strong> {ev.significance}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <button className="btn btn-ghost btn-icon" onClick={() => setModal(ev)}><Pencil size={14} /></button>
                  <button className="btn btn-danger btn-icon" onClick={() => setConfirmDelete(ev.id)}><Trash2 size={14} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modal !== null && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 className="font-display" style={{ fontSize: 22 }}>{modal.id ? 'Edit Evidence' : 'Add Evidence Item'}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
            </div>

            <div className="form-group">
              <label className="form-label">Evidence Title *</label>
              <input className="form-input" placeholder="e.g. Email from John Smith re: performance meeting exclusion" value={modal.title || ''} onChange={(e) => set('title', e.target.value)} />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Evidence Type</label>
                <select className="form-select" value={modal.type || 'email'} onChange={(e) => set('type', e.target.value)}>
                  {EV_TYPES.map(({ value, label, icon }) => (
                    <option key={value} value={value}>{icon} {label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date of Evidence</label>
                <input type="date" className="form-input" value={modal.date || ''} onChange={(e) => set('date', e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {(Object.entries(STATUS_CONFIG) as [EvidenceStatus, typeof STATUS_CONFIG[EvidenceStatus]][]).map(([status, cfg]) => (
                  <button
                    key={status}
                    onClick={() => set('status', status)}
                    style={{
                      flex: 1, padding: '8px', borderRadius: 8, cursor: 'pointer', fontSize: 11, fontWeight: 600,
                      border: modal.status === status ? `1px solid ${cfg.border}` : '1px solid var(--border)',
                      background: modal.status === status ? cfg.bg : 'transparent',
                      color: modal.status === status ? cfg.color : 'var(--text-muted)',
                      transition: 'all 0.15s',
                    }}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" style={{ minHeight: 80 }} placeholder="What is this evidence? Where is it stored / how do you access it?" value={modal.description || ''} onChange={(e) => set('description', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Case Significance</label>
              <textarea className="form-textarea" style={{ minHeight: 80 }} placeholder="Why is this evidence important to your case? What does it prove?" value={modal.significance || ''} onChange={(e) => set('significance', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Media / Document Upload (Local Storage Only)</label>
              <div 
                style={{ 
                  border: '1px dashed var(--border-accent)', 
                  padding: 24, 
                  borderRadius: 8, 
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.02)',
                  cursor: 'pointer'
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  onChange={handleFileUpload} 
                  accept="image/*,audio/*,application/pdf"
                />
                {modal.fileName ? (
                  <div style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <ImageIcon size={18} /> {modal.fileName}
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)' }}>
                    <Upload size={24} style={{ margin: '0 auto 8px auto' }} />
                    <p style={{ fontSize: 13, margin: 0 }}>Click to attach photo, audio, or PDF.</p>
                    <p style={{ fontSize: 11, opacity: 0.6, marginTop: 4 }}>Stored securely in browser IndexedDB (never uploaded to the cloud)</p>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 32 }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={!modal.title?.trim()}>
                <Save size={14} /> Save Evidence
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12, color: 'var(--danger)' }}>Remove Evidence Item?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>This will remove this evidence and any attached media from your local database.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={async () => { await deleteEvidenceFromDB(confirmDelete); refresh(); setConfirmDelete(null); }}>Remove</button>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
