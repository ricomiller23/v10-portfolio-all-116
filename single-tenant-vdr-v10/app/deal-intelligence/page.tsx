import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { authorize } from '../../lib/auth/authorize';
import { getDealCockpitMetrics } from '../../lib/deal-engine/countdown';
import { getDbStore } from '../../db';
import DealIntelClient from './DealIntelClient';
import { ShieldAlert, Sparkles } from 'lucide-react';

export default async function DealIntelligencePage() {
  const currentUser = await getCurrentUser();
  const auth = authorize({
    user: currentUser,
    action: 'VIEW_DEAL_INTEL',
  });

  if (!auth.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Deal Cockpit Access Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'The Deal Intelligence module and findings register are strictly reserved for internal sponsor and seller leadership.'}
        </p>
        <Link href="/filerooms" className="btn btn-secondary">
          Return to Filerooms
        </Link>
      </div>
    );
  }

  const metrics = getDealCockpitMetrics();
  const store = getDbStore();

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Sparkles size={20} color="#38bdf8" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            M&A Deal Cockpit & Exclusivity Intelligence
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Target milestone tracking • Real-time countdowns • Good / Bad / Ugly findings ledger with EBITDA impact
        </p>
      </div>

      <DealIntelClient
        metrics={metrics}
        findings={store.dealFindings || []}
        targets={store.dealTargets || []}
        documents={store.documents || []}
        currentUser={currentUser}
      />
    </div>
  );
}
