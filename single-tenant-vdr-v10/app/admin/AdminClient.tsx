'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Settings, 
  Lock, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  Users, 
  Layers, 
  ShieldAlert,
  Download,
  FileCheck
} from 'lucide-react';

interface AdminClientProps {
  dealTerms: any;
  users: any[];
  teams: any[];
}

export default function AdminClient({
  dealTerms,
  users: initialUsers,
  teams,
}: AdminClientProps) {
  const router = useRouter();
  const [dealState, setDealState] = useState(dealTerms.state);
  const [updatingState, setUpdatingState] = useState(false);
  
  // Close-out purge state
  const [isPurgeModalOpen, setIsPurgeModalOpen] = useState(false);
  const [confirmCodename, setConfirmCodename] = useState('');
  const [isPurging, setIsPurging] = useState(false);
  const [purgeResult, setPurgeResult] = useState<string | null>(null);

  const states = ['setup', 'pre_launch', 'launched', 'closing', 'archived'];

  const handleUpdateLifecycle = async (newState: string) => {
    setUpdatingState(true);
    try {
      const res = await fetch('/api/admin/lifecycle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state: newState }),
      });
      if (!res.ok) throw new Error('Failed to update deal lifecycle');
      setDealState(newState);
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setUpdatingState(false);
    }
  };

  const handleExecutePurge = async () => {
    if (confirmCodename !== dealTerms.dealCodename) {
      alert(`Please enter exactly '${dealTerms.dealCodename}' to confirm.`);
      return;
    }
    setIsPurging(true);
    try {
      const res = await fetch('/api/admin/purge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirmationCodename: confirmCodename }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Purge failed');
      setPurgeResult(data.message);
      setDealState('archived');
      setIsPurgeModalOpen(false);
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsPurging(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Deal Lifecycle Stepper */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '24px',
      }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} color="#38bdf8" />
            Deal Lifecycle State Machine
          </h2>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>
            Current deal status governs permission gates, reviewer login clearances, and data room access rules
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {states.map((st, idx) => {
            const isCurrent = dealState === st;
            return (
              <button
                key={st}
                onClick={() => handleUpdateLifecycle(st)}
                disabled={updatingState}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backgroundColor: isCurrent ? 'var(--brand-blue)' : 'var(--bg-tertiary)',
                  color: isCurrent ? '#ffffff' : '#cbd5e1',
                  border: isCurrent ? '1px solid #60a5fa' : '1px solid var(--border-subtle)',
                  textTransform: 'uppercase',
                }}
              >
                <span>{idx + 1}.</span>
                <span>{st.replace('_', ' ')}</span>
                {isCurrent && <CheckCircle2 size={14} />}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: '16px', fontSize: '12px', color: '#94a3b8', backgroundColor: 'var(--bg-secondary)', padding: '12px', borderRadius: '6px' }}>
          Active State: <strong style={{ color: '#38bdf8', textTransform: 'uppercase' }}>{dealState.replace('_', ' ')}</strong>
          {dealState === 'setup' && ' • Outside reviewers are denied access while materials are staged.'}
          {dealState === 'launched' && ' • Outside buyers and lenders have access under strict NDA & watermarking rules.'}
          {dealState === 'archived' && ' • Virtual data room is locked in read-only archive mode.'}
        </div>
      </div>

      {/* Close-Out & Archival */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid rgba(239, 68, 68, 0.3)',
        borderRadius: '8px',
        padding: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f87171', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Trash2 size={18} color="#ef4444" />
              Deal Close-Out Archive & Irreversible Purge
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8', maxWidth: '600px', marginTop: '4px' }}>
              Executes final cryptographic audit export, exports document checksum inventory to <code>~/Downloads</code>, invalidates reviewer tokens, and locks the data room permanently.
            </p>
          </div>

          <button
            onClick={() => setIsPurgeModalOpen(true)}
            className="btn btn-danger"
            style={{ fontSize: '12px', padding: '8px 16px' }}
          >
            Initiate Deal Close-Out
          </button>
        </div>

        {purgeResult && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '6px', fontSize: '12px', color: '#34d399' }}>
            <FileCheck size={16} style={{ display: 'inline', marginRight: '6px' }} />
            {purgeResult} Complete audit and inventory archives preserved in <code>~/Downloads</code>.
          </div>
        )}
      </div>

      {/* Users and Access Directory */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '24px',
      }}>
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users size={18} color="#38bdf8" />
          Deal Participants & Clearance Directory
        </h2>

        <table className="data-table">
          <thead>
            <tr>
              <th>Full Name & Email</th>
              <th>Organization & Syndicate</th>
              <th>Assigned Role</th>
              <th>MFA Authentication</th>
              <th>NDA Signature Status</th>
              <th>Account Status</th>
            </tr>
          </thead>
          <tbody>
            {initialUsers.map((u) => {
              const team = teams.find((t) => t.id === u.teamId);

              return (
                <tr key={u.id}>
                  <td>
                    <strong style={{ color: '#f1f5f9', fontSize: '13px' }}>{u.fullName}</strong>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{u.email}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: '12px', color: '#cbd5e1' }}>{u.organization}</div>
                    <div style={{ fontSize: '10px', color: '#94a3b8' }}>{team?.name || 'Unassigned'}</div>
                  </td>
                  <td>
                    <span className={`role-badge role-${u.role}`}>{u.role.replace('_', ' ')}</span>
                  </td>
                  <td>
                    <span className="badge badge-good">TOTP Active</span>
                  </td>
                  <td>
                    {u.ndaAcceptedAt ? (
                      <span className="badge badge-good">Signed</span>
                    ) : (
                      <span className="badge badge-ugly">Pending</span>
                    )}
                  </td>
                  <td>
                    {u.isActive ? (
                      <span className="badge badge-good">Active</span>
                    ) : (
                      <span className="badge badge-ugly">Revoked</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Purge Double Confirmation Modal */}
      {isPurgeModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '500px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', marginBottom: '14px' }}>
              <AlertTriangle size={24} />
              <h3 style={{ fontSize: '16px', fontWeight: 700 }}>
                Confirm Irreversible Close-Out
              </h3>
            </div>
            <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '16px' }}>
              This action will close out <strong>{dealTerms.dealName}</strong>. A cryptographically signed copy of all audit logs and document inventories will be exported to <code>~/Downloads</code>. Outside reviewer credentials will be permanently deactivated.
            </p>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#f8fafc', marginBottom: '6px' }}>
                Type <code style={{ color: '#ef4444', backgroundColor: '#070a12', padding: '2px 6px', borderRadius: '4px' }}>{dealTerms.dealCodename}</code> to confirm:
              </label>
              <input
                type="text"
                placeholder={dealTerms.dealCodename}
                value={confirmCodename}
                onChange={(e) => setConfirmCodename(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  color: '#f8fafc',
                  fontSize: '13px',
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setIsPurgeModalOpen(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExecutePurge}
                disabled={isPurging || confirmCodename !== dealTerms.dealCodename}
                className="btn btn-danger"
              >
                {isPurging ? 'Exporting & Archiving...' : 'Confirm Permanent Close-Out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
