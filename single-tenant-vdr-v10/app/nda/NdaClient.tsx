'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, FileCheck, Lock, AlertCircle, ArrowRight } from 'lucide-react';

interface NdaClientProps {
  currentUser: any;
  ndaText: string;
}

export default function NdaClient({ currentUser, ndaText }: NdaClientProps) {
  const router = useRouter();
  const [signerName, setSignerName] = useState(currentUser.fullName || '');
  const [title, setTitle] = useState('Authorized Deal Representative');
  const [company, setCompany] = useState(currentUser.organization || '');
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleExecuteNda = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setError('You must acknowledge and accept the confidentiality terms before entering.');
      return;
    }
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/auth/nda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signerName, title, company }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Execution failed');

      router.push('/filerooms');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px 0' }}>
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '32px',
        boxShadow: 'var(--shadow-lg)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px' }}>
          <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.12)', padding: '10px', borderRadius: '8px' }}>
            <Lock size={24} color="#38bdf8" />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc' }}>
              Confidentiality & Non-Disclosure Agreement
            </h1>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Mandatory digital execution required for Virtual Data Room access
            </p>
          </div>
        </div>

        {currentUser.ndaAcceptedAt ? (
          <div style={{
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
          }}>
            <ShieldCheck size={40} color="#34d399" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#34d399' }}>
              NDA Already Executed & Verified
            </h3>
            <p style={{ fontSize: '13px', color: '#cbd5e1', marginTop: '6px' }}>
              Signed by <strong>{currentUser.fullName}</strong> on {new Date(currentUser.ndaAcceptedAt).toLocaleDateString()}.
            </p>
            <div style={{ marginTop: '16px' }}>
              <button
                onClick={() => router.push('/filerooms')}
                className="btn btn-primary"
              >
                Proceed to Filerooms
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleExecuteNda} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Scrollable Legal Agreement Box */}
            <div style={{
              backgroundColor: '#070a12',
              border: '1px solid #1e293b',
              borderRadius: '6px',
              padding: '16px',
              height: '240px',
              overflowY: 'auto',
              fontSize: '12px',
              color: '#cbd5e1',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              fontFamily: 'monospace',
            }}>
              {ndaText}
            </div>

            {error && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171', padding: '10px 14px', borderRadius: '6px', fontSize: '12px' }}>
                {error}
              </div>
            )}

            {/* Signature Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Full Legal Name
                </label>
                <input
                  type="text"
                  value={signerName}
                  onChange={(e) => setSignerName(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Professional Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Represented Entity / Organization
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', backgroundColor: 'var(--bg-tertiary)', padding: '12px', borderRadius: '6px' }}>
              <input
                type="checkbox"
                id="nda-agree"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: '3px', cursor: 'pointer' }}
              />
              <label htmlFor="nda-agree" style={{ fontSize: '12px', color: '#f1f5f9', cursor: 'pointer', lineHeight: 1.4 }}>
                I hereby confirm that I am an authorized representative of the organization identified above. I have read, understand, and agree to be bound by the terms of this Non-Disclosure Agreement. I acknowledge that all document reviews, timestamps, and IP addresses are watermarked and recorded into the SHA-256 audit ledger.
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting || !agreed}
              className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: '14px', width: '100%' }}
            >
              <FileCheck size={16} />
              {submitting ? 'Generating Digital Receipt...' : 'Execute Agreement & Enter Data Room'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
