import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { authorize } from '../../lib/auth/authorize';
import { getDbStore } from '../../db';
import LaunchpadClient from './LaunchpadClient';
import { ShieldAlert, Rocket } from 'lucide-react';

export default async function LaunchpadPage() {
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
          Deal Factory Access Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'The Deal Factory & Vercel Spin-Off Provisioner is restricted to Deal Lead Administrators.'}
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
          <Rocket size={20} color="#38bdf8" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            Automated Deal Factory & Vercel Spin-Off Engine
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Document ingestion • Automatic decimal taxonomy • CRM syndicate generation • Single-tenant Vercel deployment
        </p>
      </div>

      <LaunchpadClient
        currentUser={currentUser}
        existingDeals={store.deals || []}
      />
    </div>
  );
}
