import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../lib/auth/session';
import { authorize } from '../../lib/auth/authorize';
import { getDbStore } from '../../db';
import QnaClient from './QnaClient';
import { ShieldAlert, HelpCircle } from 'lucide-react';

interface PageProps {
  searchParams: Promise<{ docId?: string }>;
}

export default async function QnaPage(props: PageProps) {
  const searchParams = await props.searchParams;
  const currentUser = await getCurrentUser();
  const auth = authorize({
    user: currentUser,
    action: 'VIEW_OWN_QNA',
  });

  if (!auth.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Q&A Access Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'Your assigned role does not include access to the diligence Q&A module.'}
        </p>
        <Link href="/filerooms" className="btn btn-secondary">
          Return to Filerooms
        </Link>
      </div>
    );
  }

  const store = getDbStore();
  const isAdminOrSeller = currentUser.role === 'admin' || currentUser.role === 'seller_team';

  // Apply Competitor Buyer Isolation
  const visibleQuestions = isAdminOrSeller
    ? (store.qnaQuestions || [])
    : (store.qnaQuestions || []).filter((q: any) => q.submittingTeamId === currentUser.teamId);

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <HelpCircle size={20} color="#38bdf8" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            Due Diligence Q&A Workflow
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Strict competitor isolation • Category routing • Legal counsel answer approval pipeline
        </p>
      </div>

      <QnaClient
        currentUser={currentUser}
        questions={visibleQuestions}
        answers={store.qnaAnswers || []}
        categories={store.qnaCategories || []}
        teams={store.teams || []}
        documents={store.documents || []}
        users={store.users || []}
        initialDocId={searchParams.docId}
      />
    </div>
  );
}
