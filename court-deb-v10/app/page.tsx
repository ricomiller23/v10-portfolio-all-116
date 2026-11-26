'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Users,
  FileSearch,
  Landmark,
  Plus,
  TrendingUp,
  Clock,
  Star,
  ChevronRight,
  Target,
  ShieldAlert,
} from 'lucide-react';
import { getIncidents, getPeople, getEvidence, getHistory } from '@/lib/store';
import { Incident } from '@/lib/types';
import { format } from 'date-fns';

const INCIDENT_TYPE_LABELS: Record<string, string> = {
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
  age_discrimination: 'var(--danger)',
  hostile_environment: 'var(--warning)',
  retaliation: '#e879f9',
  unequal_treatment: 'var(--info)',
  verbal_abuse: '#f97316',
  written_abuse: '#fb923c',
  exclusion: '#a78bfa',
  demotion_threat: '#ef4444',
  pip_pressure: '#f59e0b',
  favoritism: '#60a5fa',
  wrongful_discipline: '#ef4444',
  other: 'var(--text-muted)',
};

function SeverityStars({ value }: { value: number }) {
  return (
    <span>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={12}
          fill={i < value ? 'var(--gold)' : 'none'}
          color={i < value ? 'var(--gold)' : 'var(--text-muted)'}
          style={{ display: 'inline', marginRight: 1 }}
        />
      ))}
    </span>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
  sublabel,
  color,
  delay,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
  sublabel?: string;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="glass-card animate-in"
      style={{
        padding: 24,
        animationDelay: `${delay}ms`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: color,
          opacity: 0.05,
        }}
      />
      <div
        style={{
          width: 40,
          height: 40,
          background: `${color}18`,
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
          border: `1px solid ${color}30`,
        }}
      >
        <Icon size={20} color={color} />
      </div>
      <div
        style={{
          fontSize: 36,
          fontWeight: 800,
          color: 'var(--text-primary)',
          lineHeight: 1,
          fontFamily: 'Playfair Display, Georgia, serif',
          marginBottom: 6,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
        {label}
      </div>
      {sublabel && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
          {sublabel}
        </div>
      )}
    </div>
  );
}

function RecentIncidentRow({ incident, index }: { incident: Incident; index: number }) {
  const color = TYPE_COLORS[incident.type] || 'var(--text-muted)';
  return (
    <Link
      href={`/incidents/${incident.id}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '14px 0',
        borderBottom: '1px solid var(--border)',
        textDecoration: 'none',
        transition: 'all 0.15s',
        animationDelay: `${index * 60}ms`,
      }}
      className="animate-in"
    >
      <div
        style={{
          width: 4,
          height: 44,
          borderRadius: 2,
          background: color,
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {incident.title}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 11,
              background: `${color}18`,
              color,
              border: `1px solid ${color}30`,
              borderRadius: 100,
              padding: '2px 8px',
              fontWeight: 600,
              letterSpacing: '0.3px',
            }}
          >
            {INCIDENT_TYPE_LABELS[incident.type]}
          </span>
          <span
            style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}
          >
            <Clock size={10} />
            {format(new Date(incident.date), 'MMM d, yyyy')}
          </span>
          <SeverityStars value={incident.severity} />
        </div>
      </div>
      <div
        style={{
          fontSize: 11,
          color: 'var(--text-muted)',
          fontFamily: 'monospace',
          flexShrink: 0,
        }}
      >
        {incident.caseNumber}
      </div>
      <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
    </Link>
  );
}

export default function DashboardPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [peopleCnt, setPeopleCnt] = useState(0);
  const [evidenceCnt, setEvidenceCnt] = useState(0);
  const [historyCnt, setHistoryCnt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIncidents(getIncidents());
    setPeopleCnt(getPeople().length);
    setEvidenceCnt(getEvidence().length);
    setHistoryCnt(getHistory().length);
    setLoaded(true);
  }, []);

  const highSeverity = incidents.filter((i) => i.severity >= 4).length;
  const recent = incidents.slice(0, 5);

  // type breakdown
  const typeCounts = incidents.reduce((acc: Record<string, number>, i) => {
    acc[i.type] = (acc[i.type] || 0) + 1;
    return acc;
  }, {});
  const topTypes = Object.entries(typeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div>
      {/* Header */}
      <div className="page-header animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '2px',
              color: 'var(--gold)',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            Case Overview
          </div>
          <h1 className="page-title font-display">
            COURT <span className="text-gradient">DEB</span>
          </h1>
          <p className="page-subtitle">
            Workplace Abuse &amp; Discrimination Documentation System
          </p>
        </div>
        <Link href="/incidents/new" className="btn btn-primary">
          <Plus size={16} /> Log Incident
        </Link>
      </div>

      {/* Stats */}
      {loaded && (
        <div className="grid-4" style={{ marginBottom: 36 }}>
          <StatCard
            icon={AlertTriangle}
            value={incidents.length}
            label="Total Incidents"
            sublabel={`${highSeverity} high severity`}
            color="var(--danger)"
            delay={0}
          />
          <StatCard
            icon={Users}
            value={peopleCnt}
            label="People Involved"
            sublabel="Managers, HR, peers"
            color="var(--warning)"
            delay={80}
          />
          <StatCard
            icon={FileSearch}
            value={evidenceCnt}
            label="Evidence Items"
            sublabel="Documented proof"
            color="var(--info)"
            delay={160}
          />
          <StatCard
            icon={Landmark}
            value={historyCnt}
            label="Prior Lawsuits"
            sublabel="Pattern of conduct"
            color="#a78bfa"
            delay={240}
          />
        </div>
      )}

      {/* Two-column content */}
      <div className="grid-2" style={{ gap: 28 }}>
        {/* Recent incidents */}
        <div className="glass-card animate-in animate-in-delay-2" style={{ padding: 28 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}
          >
            <h2 className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>
              Recent Incidents
            </h2>
            <Link href="/incidents" className="btn btn-ghost btn-sm">
              View all <ChevronRight size={14} />
            </Link>
          </div>
          {recent.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <div className="empty-state-title">No incidents logged yet</div>
              <div className="empty-state-desc">
                Start documenting workplace abuses by logging your first incident.
              </div>
              <Link href="/incidents/new" className="btn btn-primary" style={{ marginTop: 20 }}>
                <Plus size={14} /> Log First Incident
              </Link>
            </div>
          ) : (
            recent.map((inc, i) => (
              <RecentIncidentRow key={inc.id} incident={inc} index={i} />
            ))
          )}
          
          {/* Visual Timeline Builder */}
          {incidents.length > 0 && (
            <div style={{ marginTop: 40, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 32 }}>
              <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>
                Chronological Escalation Timeline
              </h2>
              <div style={{ position: 'relative', paddingLeft: 16 }}>
                <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 2, background: 'var(--border)' }} />
                {incidents.slice().reverse().slice(-5).map((inc, i) => (
                  <div key={inc.id} style={{ position: 'relative', paddingBottom: i === 4 ? 0 : 24, paddingLeft: 20 }}>
                    <div style={{ 
                      position: 'absolute', left: -21, top: 4, width: 10, height: 10, borderRadius: 5, 
                      background: inc.severity >= 4 ? 'var(--danger)' : 'var(--border-accent)',
                      border: '2px solid var(--bg)'
                    }} />
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{new Date(inc.date).toLocaleDateString()}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: inc.severity >= 4 ? 'var(--danger)' : 'var(--text-primary)' }}>{inc.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{inc.narrative}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Case Readiness */}
          <div className="glass-card animate-in animate-in-delay-3" style={{ padding: 24, background: 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.02))', borderColor: 'rgba(201,168,76,0.2)' }}>
            <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={16} color="var(--gold)" /> Case Readiness
            </h2>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>
              Preparation for negotiation leverage
            </div>
            
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }}>
                <span>Documentation Strength</span>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{Math.min(100, Math.round((incidents.length / 5) * 100))}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${Math.min(100, (incidents.length / 5) * 100)}%`, background: 'var(--gold)' }} />
              </div>
            </div>
            <Link href="/strategy" style={{ fontSize: 11, color: 'var(--gold)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              View Strategy Playbook <ChevronRight size={12} />
            </Link>
          </div>

          {/* Pattern Recognition Engine */}
          <div className="glass-card animate-in animate-in-delay-3" style={{ padding: 28, background: 'rgba(99,102,241,0.03)', borderColor: 'rgba(99,102,241,0.2)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <Target size={18} color="#6366f1" />
              <h2 className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>
                Pattern Recognition
              </h2>
            </div>
            
            {incidents.length < 3 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>
                Log at least 3 incidents for the engine to detect retaliation patterns.
              </div>
            ) : (
              <div>
                <div style={{ padding: 12, background: 'rgba(239,68,68,0.08)', borderRadius: 8, borderLeft: '3px solid var(--danger)', marginBottom: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--danger)', textTransform: 'uppercase', marginBottom: 4 }}>Primary Vector Identified</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>{topTypes[0]?.[0] ? INCIDENT_TYPE_LABELS[topTypes[0][0]] : 'Hostility'}</strong> is the most frequent behavior ({topTypes[0]?.[1]} incidents). This establishes a clear pattern of targeted behavior.
                  </div>
                </div>
                
                <h3 style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>Frequency Distribution</h3>
                {topTypes.map(([type, count]) => {
                  const pct = Math.round((count / incidents.length) * 100);
                  const color = TYPE_COLORS[type] || 'var(--text-muted)';
                  return (
                    <div key={type} style={{ marginBottom: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 11 }}>
                        <span style={{ color: 'var(--text-secondary)' }}>{INCIDENT_TYPE_LABELS[type]}</span>
                        <span style={{ color, fontWeight: 700 }}>{pct}%</span>
                      </div>
                      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="glass-card animate-in animate-in-delay-3" style={{ padding: 24 }}>
            <h2 className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
              Quick Actions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { href: '/incidents/new', label: 'Log New Incident', icon: AlertTriangle, color: 'var(--danger)' },
                { href: '/people', label: 'Add Person of Interest', icon: Users, color: 'var(--warning)' },
                { href: '/evidence', label: 'Catalog Evidence', icon: FileSearch, color: 'var(--info)' },
                { href: '/history', label: 'Add Bank History', icon: Landmark, color: '#a78bfa' },
                { href: '/export', label: 'Generate Case Report', icon: FileSearch, color: 'var(--gold)' },
              ].map(({ href, label, icon: Icon, color }) => (
                <Link
                  key={href}
                  href={href.includes('detail') ? href : href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    textDecoration: 'none',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = color;
                    (e.currentTarget as HTMLElement).style.background = `${color}10`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                  }}
                >
                  <Icon size={16} color={color} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
                    {label}
                  </span>
                  <ChevronRight size={14} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Strategy Spotlight */}
          <div className="glass-card animate-in animate-in-delay-4" style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', padding: 8, borderRadius: 8 }}>
                <ShieldAlert size={18} color="#60a5fa" />
              </div>
              <div>
                <h3 className="font-display" style={{ fontSize: 14, color: '#60a5fa', marginBottom: 4 }}>Strategy Spotlight</h3>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Did you know? In Arizona, employment is <strong>at-will</strong>. Maximize leverage by specifically documenting instances of <strong>Age Discrimination</strong> and <strong>Retaliation</strong>, which are statutory exceptions.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal disclaimer */}
      <div
        className="animate-in"
        style={{
          marginTop: 36,
          padding: '16px 20px',
          background: 'rgba(201,168,76,0.05)',
          border: '1px solid rgba(201,168,76,0.15)',
          borderRadius: 10,
          fontSize: 12,
          color: 'var(--text-muted)',
          lineHeight: 1.8,
        }}
      >
        <strong style={{ color: 'var(--gold)' }}>⚖ Attorney-Client Privilege Notice:</strong> This documentation system is intended for use in preparation for potential litigation. All data is stored exclusively in your browser&apos;s local storage. For maximum security, share exports only with your retained attorney. Document everything contemporaneously — date, time, location, and witnesses — as this strengthens evidentiary value.
      </div>
    </div>
  );
}
