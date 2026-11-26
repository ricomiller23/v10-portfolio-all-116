'use client';

import React, { useState } from 'react';
import type { Target } from '@/lib/types';
import { useNav } from '@/context/NavContext';

export default function ExecutiveOutreachModal({ target }: { target: Target }) {
  const { setOutreachTarget, applyToTarget, showToast } = useNav();
  const [copied, setCopied] = useState(false);

  const managerName = target.hiringManager || 'Hiring Team';
  const managerEmail = target.hiringManagerEmail || `careers@${target.company.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;

  const emailSubject = `CONFIDENTIAL | Executive Inquiry: ${target.role} — Eric Miller`;
  const emailBody = `Dear ${managerName},

I am writing regarding the ${target.role} opportunity at ${target.company}.

With extensive experience bridging financial technology architecture, executive operations, and AI deployment (including leading platform engineering at ONLI.AI and operational leadership at Just AZC), my background directly aligns with your current technical stack: ${target.techStack.join(', ')}.

${target.strategy}

I welcome a confidential discussion at your convenience.

Best regards,

Eric Miller
Scottsdale, AZ
ricomiller@icloud.com
(480) 287-2227
`;

  const mailtoLink = `mailto:${encodeURIComponent(managerEmail)}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`To: ${managerEmail}\nSubject: ${emailSubject}\n\n${emailBody}`);
    setCopied(true);
    showToast('Pitch and contact info copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 3000);
  };

  const handleApplyAndClose = () => {
    applyToTarget(target, 'DIRECT_EMAIL', `Direct outreach sent to ${managerName} (${managerEmail})`);
    setOutreachTarget(null);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={() => setOutreachTarget(null)}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 14,
          maxWidth: 680,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
          padding: 28,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: '1.25rem' }}>🎯</span>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Direct Executive Outreach
              </h3>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Target: <strong style={{ color: 'var(--text-primary)' }}>{target.role}</strong> at{' '}
              <strong style={{ color: 'var(--text-accent)' }}>{target.company}</strong>
            </p>
          </div>
          <button
            onClick={() => setOutreachTarget(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '1.25rem',
              cursor: 'pointer',
              padding: 4,
            }}
          >
            ✕
          </button>
        </div>

        {/* Contact Strip */}
        <div
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-default)',
            borderRadius: 8,
            padding: '12px 16px',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <p className="label-tactical" style={{ marginBottom: 2 }}>Decision Maker</p>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              👤 {managerName}
            </p>
          </div>
          <div>
            <p className="label-tactical" style={{ marginBottom: 2 }}>Target Email</p>
            <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--acq-blue)' }}>
              ✉️ {managerEmail}
            </p>
          </div>
          <div>
            <p className="label-tactical" style={{ marginBottom: 2 }}>Strike Score</p>
            <span className="badge badge-high">{target.scores.strikeScore}% Match</span>
          </div>
        </div>

        {/* Pitch Body Preview */}
        <div style={{ marginBottom: 20 }}>
          <p className="label-tactical" style={{ marginBottom: 6 }}>Pre-Drafted Executive Pitch</p>
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-default)',
              borderRadius: 8,
              padding: 16,
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
              maxHeight: 220,
              overflowY: 'auto',
            }}
          >
            {emailBody}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={handleCopy}
            className="btn"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
            }}
          >
            {copied ? '✓ Copied' : '📋 Copy Pitch'}
          </button>

          <a
            href={mailtoLink}
            onClick={() => {
              applyToTarget(target, 'DIRECT_EMAIL', `Launched email draft to ${managerEmail}`);
            }}
            className="btn btn-primary"
            style={{ textDecoration: 'none' }}
          >
            ✉️ Open Mail Client
          </a>

          <button
            type="button"
            onClick={handleApplyAndClose}
            className="btn btn-crimson"
          >
            ✓ Mark Applied &amp; Track
          </button>
        </div>
      </div>
    </div>
  );
}
