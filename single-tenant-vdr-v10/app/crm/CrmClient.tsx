'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  Layers, 
  Clock, 
  ExternalLink, 
  Globe, 
  Plus, 
  ShieldCheck, 
  FileCheck, 
  AlertTriangle,
  Building,
  Mail,
  UserCheck
} from 'lucide-react';

interface CrmClientProps {
  currentUser: any;
  deals: any[];
  users: any[];
  teams: any[];
}

export default function CrmClient({
  currentUser,
  deals: initialDeals,
  users: initialUsers,
  teams,
}: CrmClientProps) {
  const router = useRouter();
  const [deals, setDeals] = useState(initialDeals);
  const [users, setUsers] = useState(initialUsers);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'directory' | 'radar'>('pipeline');
  
  // Add participant modal
  const [isAddParticipantOpen, setIsAddParticipantOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [role, setRole] = useState<'reviewer' | 'question_only' | 'viewer'>('reviewer');
  const [selectedTeamId, setSelectedTeamId] = useState(teams[0]?.id || 't-buyer-alpha');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(cents / 100);
  };

  const handleCreateParticipant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/crm/participants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: name, email, organization, role, teamId: selectedTeamId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to enroll participant');

      setUsers([...users, data.user]);
      setIsAddParticipantOpen(false);
      setName('');
      setEmail('');
      setOrganization('');
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateDealStage = async (dealId: string, newState: string) => {
    try {
      const res = await fetch('/api/crm/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dealId, state: newState }),
      });

      if (!res.ok) throw new Error('Failed to update stage');

      setDeals(deals.map((d) => (d.id === dealId ? { ...d, state: newState } : d)));
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Tab Switcher & Action Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '14px',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`btn ${activeTab === 'pipeline' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13px' }}
          >
            <Layers size={14} />
            M&A Deal Pipeline ({deals.length})
          </button>
          <button
            onClick={() => setActiveTab('directory')}
            className={`btn ${activeTab === 'directory' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13px' }}
          >
            <Users size={14} />
            Syndicate Directory ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('radar')}
            className={`btn ${activeTab === 'radar' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13px' }}
          >
            <Clock size={14} />
            Exclusivity Countdown Radar
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setIsAddParticipantOpen(true)}
            className="btn btn-secondary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            <Plus size={14} />
            Enroll Participant
          </button>
          <Link href="/launchpad" className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 14px' }}>
            + Spin Off New Deal Room
          </Link>
        </div>
      </div>

      {/* TAB 1: DEAL PIPELINE */}
      {activeTab === 'pipeline' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
          {deals.map((deal) => (
            <div
              key={deal.id}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span className={`deal-phase-pill phase-${deal.state}`}>
                    {deal.state.replace('_', ' ')}
                  </span>
                  <span className="index-code">{deal.dealCodename}</span>
                </div>

                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
                  {deal.dealName}
                </h3>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#38bdf8', marginBottom: '12px' }}>
                  {formatCurrency(deal.headlineTevCents)}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: '#94a3b8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Targets Included:</span>
                    <strong style={{ color: '#f1f5f9' }}>{deal.targetCount} Targets</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Diligence Documents:</span>
                    <strong style={{ color: '#f1f5f9' }}>{deal.documentCount} Sourced</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Active Syndicates:</span>
                    <strong style={{ color: '#f1f5f9' }}>{deal.participantCount} Participants</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Exclusivity Expiration:</span>
                    <strong style={{ color: '#fbbf24' }}>{new Date(deal.exclusivityEnd).toLocaleDateString()}</strong>
                  </div>
                </div>
              </div>

              {/* Stage dropdown & Direct Link */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <select
                  value={deal.state}
                  onChange={(e) => handleUpdateDealStage(deal.id, e.target.value)}
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#f8fafc',
                    textTransform: 'uppercase',
                  }}
                >
                  <option value="setup">Setup (Staging)</option>
                  <option value="pre_launch">Pre-Launch</option>
                  <option value="launched">Launched (Live)</option>
                  <option value="closing">Closing (Definitive)</option>
                  <option value="archived">Archived (Closed)</option>
                </select>

                <a
                  href={deal.deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ fontSize: '11px', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <Globe size={12} color="#38bdf8" />
                  <span>Vercel App</span>
                  <ExternalLink size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: SYNDICATE DIRECTORY */}
      {activeTab === 'directory' && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            CRM Participant & Syndicate Governance Directory
          </h2>

          <table className="data-table">
            <thead>
              <tr>
                <th>Participant</th>
                <th>Organization & Syndicate</th>
                <th>Access Clearance Role</th>
                <th>MFA Security</th>
                <th>NDA Signature Receipt</th>
                <th>Access Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const team = teams.find((t) => t.id === u.teamId);

                return (
                  <tr key={u.id}>
                    <td>
                      <strong style={{ fontSize: '13px', color: '#f1f5f9' }}>{u.fullName}</strong>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>{u.email}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px', color: '#cbd5e1' }}>{u.organization}</div>
                      <div style={{ fontSize: '10px', color: '#94a3b8' }}>{team?.name || 'Syndicate Member'}</div>
                    </td>
                    <td>
                      <span className={`role-badge role-${u.role}`}>{u.role.replace('_', ' ')}</span>
                    </td>
                    <td>
                      <span className="badge badge-good">TOTP Active</span>
                    </td>
                    <td>
                      {u.ndaAcceptedAt ? (
                        <span className="badge badge-good" title={`Signed: ${u.ndaAcceptedAt}`}>
                          Digitally Executed
                        </span>
                      ) : (
                        <span className="badge badge-ugly">Pending Execution</span>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-good">Authorized</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: EXCLUSIVITY RADAR */}
      {activeTab === 'radar' && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '6px' }}>
            Portfolio-Wide Exclusivity & Closing Radar
          </h2>
          <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
            Real-time multi-deal monitoring preventing unexecuted LOI extension lapses
          </p>

          <table className="data-table">
            <thead>
              <tr>
                <th>Deal Name</th>
                <th>Codename</th>
                <th>Headline TEV</th>
                <th>Exclusivity Deadline</th>
                <th>Remaining Days</th>
                <th>Vercel Deal Room</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((d) => {
                const daysLeft = Math.ceil((new Date(d.exclusivityEnd).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

                return (
                  <tr key={d.id}>
                    <td>
                      <strong style={{ fontSize: '13px', color: '#f1f5f9' }}>{d.dealName}</strong>
                    </td>
                    <td>
                      <span className="index-code">{d.dealCodename}</span>
                    </td>
                    <td>
                      <strong style={{ color: '#38bdf8' }}>{formatCurrency(d.headlineTevCents)}</strong>
                    </td>
                    <td>{new Date(d.exclusivityEnd).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${daysLeft <= 14 ? 'badge-ugly' : daysLeft <= 30 ? 'badge-bad' : 'badge-good'}`}>
                        {daysLeft > 0 ? `${daysLeft} Days Remaining` : 'Expired'}
                      </span>
                    </td>
                    <td>
                      <a
                        href={d.deployedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: '12px', color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <span>Launch VDR</span>
                        <ExternalLink size={11} />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Enroll Participant Modal */}
      {isAddParticipantOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
              Enroll Deal Participant in CRM
            </h3>
            <form onSubmit={handleCreateParticipant} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rachel Sterling"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Corporate Email
                </label>
                <input
                  type="email"
                  placeholder="e.g. rachel@apexcap.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Syndicate Organization
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apex Capital Syndicate"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Assigned Clearance Role
                </label>
                <select
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                >
                  <option value="reviewer">Reviewer (Buyer Syndicate - Isolated Q&A)</option>
                  <option value="question_only">Question Only (Prospective Bidding Syndicate)</option>
                  <option value="viewer">Viewer (Third-Party Financial Auditor)</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddParticipantOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                >
                  {isSubmitting ? 'Enrolling...' : 'Enroll & Generate Clearance'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
