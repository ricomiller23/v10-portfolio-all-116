import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { authorize } from '../../lib/auth/authorize';
import { getDbStore } from '../../db';
import AdminClient from './AdminClient';
import { ShieldAlert, Settings } from 'lucide-react';

export default async function AdminPage() {
  const currentUser = await getCurrentUser();
  const auth = authorize({
    user: currentUser,
    action: 'MANAGE_PERMISSIONS',
  });

  if (!auth.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Deal Administration Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'Deal lifecycle progression and permissions administration is restricted to Deal Lead Administrators.'}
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
          <Settings size={20} color="#38bdf8" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            Deal Governance & Permission Administration
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Deal lifecycle control • Syndicate clearances • Close-out archive & irreversible purge terminal
        </p>
      </div>

      <AdminClient
        dealTerms={store.dealTerms}
        users={store.users || []}
        teams={store.teams || []}
      />
    </div>
  );
}
