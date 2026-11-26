import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { getDealCockpitMetrics } from '../../lib/deal-engine/countdown';
import { getDbStore } from '../../db';
import DealBookClient from './DealBookClient';
import { BookOpen } from 'lucide-react';

export default async function DealBookPage() {
  const currentUser = await getCurrentUser();
  const store = getDbStore();
  const metrics = getDealCockpitMetrics();

  return (
    <div className="page-container">
      <DealBookClient
        metrics={metrics}
        dealTerms={store.dealTerms}
        targets={store.dealTargets || []}
        findings={store.dealFindings || []}
        documents={store.documents || []}
        currentUser={currentUser}
      />
    </div>
  );
}
