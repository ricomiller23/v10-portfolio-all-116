import React from 'react';
import Link from 'next/link';
import { getCurrentUser } from '../../../lib/auth/session';
import { getDbStore } from '../../../db';
import { authorize } from '../../../lib/auth/authorize';
import DocumentViewerClient from './DocumentViewerClient';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ docId: string }>;
}

export default async function ViewerPage(props: PageProps) {
  const params = await props.params;
  const { docId } = params;
  const currentUser = await getCurrentUser();
  const store = getDbStore();
  const doc = store.documents.find((d: any) => d.id === docId);

  if (!doc) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Document Not Found
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '20px' }}>
          The requested document does not exist or has been relocated in the decimal tree.
        </p>
        <Link href="/filerooms" className="btn btn-secondary">
          <ArrowLeft size={16} />
          Return to Filerooms
        </Link>
      </div>
    );
  }

  const auth = authorize({
    user: currentUser,
    action: 'VIEW_PAGE',
    resourceType: 'document',
    resourceId: docId,
  });

  if (!auth.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Access Denied
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {auth.reason || 'You do not have permission to view this document.'}
        </p>
        <Link href="/filerooms" className="btn btn-secondary">
          Return to Filerooms
        </Link>
      </div>
    );
  }

  const downloadAuth = authorize({
    user: currentUser,
    action: 'DOWNLOAD_FILE',
    resourceType: 'document',
    resourceId: docId,
  });

  return (
    <DocumentViewerClient
      doc={doc}
      currentUser={currentUser}
      canDownload={downloadAuth.authorized}
      categories={store.qnaCategories || []}
    />
  );
}
