import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { authorize } from '../../lib/auth/authorize';
import { getDbStore } from '../../db';
import AuditClient from './AuditClient';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export default async function AuditPage() {
  const currentUser = await getCurrentUser();
  const auth = authorize({
    user: currentUser,
    action: 'VIEW_AUDIT_LOGS',
  });

  if (!auth.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Audit Trail Access Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'Cryptographic audit ledger inspection is strictly restricted to Deal Lead Administrators.'}
        </p>
        <Link href="/filerooms" className="btn btn-secondary">
          Return to Filerooms
        </Link>
      </div>
    );
  }

  const store = getDbStore();

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <ShieldCheck size={20} color="#10b981" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            Cryptographic SHA-256 Audit Trail
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Tamper-evident blockchain-style hash chain • Every view, download, Q&A inquiry and admin action hashed
        </p>
      </div>

      <AuditClient logs={store.auditLogs || []} />
    </div>
  );
}
