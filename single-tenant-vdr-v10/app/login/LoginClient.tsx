'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ShieldCheck, KeyRound, ArrowRight, UserCheck } from 'lucide-react';

interface LoginClientProps {
  users: any[];
}

export default function LoginClient({ users }: LoginClientProps) {
  const router = useRouter();
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [step, setStep] = useState<'select' | 'mfa'>('select');
  const [totpCode, setTotpCode] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleProceedToMfa = (u: any) => {
    setSelectedUser(u);
    setStep('mfa');
    setError('');
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.length !== 6) {
      setError('Please enter a valid 6-digit TOTP code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/switch-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: selectedUser.id }),
      });

      if (!res.ok) throw new Error('Authentication failed');

      if (!selectedUser.ndaAcceptedAt && selectedUser.role !== 'admin') {
        router.push('/nda');
      } else {
        router.push('/filerooms');
      }
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '520px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '32px',
        boxShadow: 'var(--shadow-lg)',
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px',
            borderRadius: '10px',
            backgroundColor: 'rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            marginBottom: '12px',
          }}>
            <Lock size={22} color="#38bdf8" />
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
            Project Cliff Virtual Data Room
          </h1>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>
            Single-Tenant Institutional Diligence Portal • Mandatory MFA Enforced
          </p>
        </div>

        {error && (
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171', padding: '10px 14px', borderRadius: '6px', fontSize: '12px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        {step === 'select' ? (
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '10px' }}>
              Select Authorized Deal Participant Credential:
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {users.map((u) => (
                <div
                  key={u.id}
                  onClick={() => handleProceedToMfa(u)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '13px', color: '#f1f5f9', display: 'block' }}>{u.fullName}</strong>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{u.email} • {u.organization}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className={`role-badge role-${u.role}`}>{u.role.replace('_', ' ')}</span>
                    <ArrowRight size={14} color="#64748b" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleVerifyMfa} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: '12px 14px',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              fontSize: '12px',
            }}>
              Authenticating: <strong style={{ color: '#f8fafc' }}>{selectedUser.fullName}</strong>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                {selectedUser.email} • {selectedUser.organization}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Enter 6-Digit Authenticator TOTP Code
              </label>
              <div style={{ position: 'relative' }}>
                <KeyRound size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <input
                  type="text"
                  maxLength={6}
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px 10px 38px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '16px',
                    letterSpacing: '0.25em',
                    fontWeight: 700,
                    outline: 'none',
                  }}
                />
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '4px', display: 'block' }}>
                Simulated demo challenge: enter any 6 digits (pre-filled with 123456)
              </span>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={() => setStep('select')}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ flex: 2 }}
              >
                <ShieldCheck size={16} />
                {loading ? 'Verifying...' : 'Verify MFA & Enter'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
