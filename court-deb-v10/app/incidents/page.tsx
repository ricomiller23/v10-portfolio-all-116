'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, AlertTriangle, Clock, Star, Search, Filter, Trash2, Eye } from 'lucide-react';
import { getIncidents, deleteIncident } from '@/lib/store';
import { Incident, IncidentType } from '@/lib/types';
import { format } from 'date-fns';

const TYPE_LABELS: Record<string, string> = {
  age_discrimination: 'Age Discrimination',
  hostile_environment: 'Hostile Environment',
  retaliation: 'Retaliation',
  unequal_treatment: 'Unequal Treatment',
  verbal_abuse: 'Verbal Abuse',
  written_abuse: 'Written Abuse',
  exclusion: 'Exclusion',
  demotion_threat: 'Demotion Threat',
  pip_pressure: 'PIP Pressure',
  favoritism: 'Favoritism',
  wrongful_discipline: 'Wrongful Discipline',
  other: 'Other',
};

const TYPE_COLORS: Record<string, string> = {
  age_discrimination: '#ef4444',
  hostile_environment: '#f59e0b',
  retaliation: '#e879f9',
  unequal_treatment: '#3b82f6',
  verbal_abuse: '#f97316',
  written_abuse: '#fb923c',
  exclusion: '#a78bfa',
  demotion_threat: '#ef4444',
  pip_pressure: '#f59e0b',
  favoritism: '#60a5fa',
  wrongful_discipline: '#ef4444',
  other: '#6b7280',
};

function SeverityBadge({ value }: { value: number }) {
  const colors = ['', '#22c55e', '#84cc16', '#f59e0b', '#f97316', '#ef4444'];
  const labels = ['', 'Minor', 'Low', 'Moderate', 'High', 'Severe'];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 8px',
        borderRadius: 100,
        fontSize: 11,
        fontWeight: 600,
        background: `${colors[value]}18`,
        color: colors[value],
        border: `1px solid ${colors[value]}30`,
      }}
    >
      {'★'.repeat(value)}{'☆'.repeat(5 - value)} {labels[value]}
    </span>
  );
}

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<IncidentType | ''>('');
  const [filterSeverity, setFilterSeverity] = useState<number>(0);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => {
    setIncidents(getIncidents());
  }, []);

  const filtered = incidents.filter((i) => {
    const matchSearch =
      !search ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.narrative.toLowerCase().includes(search.toLowerCase()) ||
      i.caseNumber.toLowerCase().includes(search.toLowerCase());
    const matchType = !filterType || i.type === filterType;
    const matchSeverity = !filterSeverity || i.severity >= filterSeverity;
    return matchSearch && matchType && matchSeverity;
  });

  const handleDelete = (id: string) => {
    deleteIncident(id);
    setIncidents(getIncidents());
    setConfirmDelete(null);
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
            Documentation
          </div>
          <h1 className="page-title font-display">Incident Log</h1>
          <p className="page-subtitle">{incidents.length} incidents documented · {filtered.length} shown</p>
        </div>
        <Link href="/incidents/new" className="btn btn-primary">
          <Plus size={16} /> Log New Incident
        </Link>
      </div>

      {/* Filters */}
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="form-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search incidents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="form-select"
          style={{ width: 'auto', minWidth: 180 }}
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as IncidentType | '')}
        >
          <option value="">All types</option>
          {Object.entries(TYPE_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
        <select
          className="form-select"
          style={{ width: 'auto', minWidth: 160 }}
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(Number(e.target.value))}
        >
          <option value={0}>Any severity</option>
          <option value={3}>Moderate+ (3★)</option>
          <option value={4}>High+ (4★)</option>
          <option value={5}>Severe (5★)</option>
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 12 }}>
          <Filter size={14} />
          {filtered.length} results
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="glass-card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <AlertTriangle size={48} color="var(--text-muted)" />
            </div>
            <div className="empty-state-title">No incidents found</div>
            <div className="empty-state-desc">
              {incidents.length === 0
                ? 'Start documenting workplace abuses immediately. Every incident logged strengthens your case.'
                : 'Try adjusting your search or filters.'}
            </div>
            {incidents.length === 0 && (
              <Link href="/incidents/new" className="btn btn-primary" style={{ marginTop: 20 }}>
                <Plus size={14} /> Log First Incident
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((inc, i) => {
            const color = TYPE_COLORS[inc.type] || '#6b7280';
            return (
              <div
                key={inc.id}
                className="glass-card animate-in"
                style={{
                  padding: 20,
                  animationDelay: `${i * 40}ms`,
                  borderLeft: `3px solid ${color}`,
                  display: 'flex',
                  gap: 16,
                  alignItems: 'flex-start',
                }}
              >
                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: 'monospace',
                        color: 'var(--text-muted)',
                        background: 'rgba(255,255,255,0.05)',
                        padding: '2px 8px',
                        borderRadius: 4,
                        border: '1px solid var(--border)',
                      }}
                    >
                      {inc.caseNumber}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        background: `${color}18`,
                        color,
                        border: `1px solid ${color}30`,
                        borderRadius: 100,
                        padding: '2px 10px',
                        fontWeight: 600,
                      }}
                    >
                      {TYPE_LABELS[inc.type]}
                    </span>
                    <SeverityBadge value={inc.severity} />
                    {inc.followUpRequired && (
                      <span className="badge badge-danger">⚠ Follow-up Required</span>
                    )}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
                    {inc.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 10, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {inc.narrative}
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 11, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={11} />
                      {format(new Date(inc.date), 'EEEE, MMMM d, yyyy')} at {inc.time}
                    </span>
                    {inc.location && <span>📍 {inc.location}</span>}
                    {inc.witnesses.length > 0 && <span>👁 {inc.witnesses.length} witness{inc.witnesses.length > 1 ? 'es' : ''}</span>}
                    {inc.personsInvolved.length > 0 && <span>⚠ {inc.personsInvolved.join(', ')}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <Link
                    href={`/incidents/detail?id=${inc.id}`}
                    className="btn btn-ghost btn-icon"
                    data-tooltip="View / Edit"
                  >
                    <Eye size={15} />
                  </Link>
                  <button
                    className="btn btn-danger btn-icon"
                    onClick={() => setConfirmDelete(inc.id)}
                    data-tooltip="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirm delete modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12, color: 'var(--danger)' }}>
              Delete Incident?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
              This will permanently remove this incident from your case file. This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>
                Yes, Delete
              </button>
              <button className="btn btn-ghost" onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
