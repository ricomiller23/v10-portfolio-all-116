import React from 'react';
import { getCurrentUser } from '../../lib/auth/session';
import { getDbStore } from '../../db';
import { authorize } from '../../lib/auth/authorize';
import { logAuditEvent } from '../../lib/audit/hash-chain';
import FileroomsClient from './FileroomsClient';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

interface PageProps {
  searchParams: Promise<{ room?: string; folder?: string }>;
}

export default async function FileroomsPage(props: PageProps) {
  const searchParams = await props.searchParams;
  const currentUser = await getCurrentUser();
  const store = getDbStore();

  // Authorize check for BROWSE_INDEX
  const authResult = authorize({
    user: currentUser,
    action: 'BROWSE_INDEX',
  });

  if (!authResult.authorized) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <ShieldAlert size={48} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Access Restricted
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', maxWidth: '500px', margin: '0 auto 20px' }}>
          {authResult.reason || 'You do not possess adequate security clearance to browse this virtual fileroom.'}
        </p>
        {!currentUser.ndaAcceptedAt && (
          <Link href="/nda" className="btn btn-primary">
            Review and Execute NDA →
          </Link>
        )}
      </div>
    );
  }

  // Audit logging for fileroom index access
  logAuditEvent({
    userId: currentUser.id,
    userEmail: currentUser.email,
    action: 'FILEROOM_INDEX_ACCESSED',
    resourceType: 'fileroom',
    resourceId: searchParams.room || 'root',
  });

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
          Institutional Data Filerooms
        </h1>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Datasite decimal indexing • Multi-target diligence archives • Granular permission isolation
        </p>
      </div>

      <FileroomsClient
        currentUser={currentUser}
        filerooms={store.filerooms || []}
        folders={store.folderNodes || []}
        documents={store.documents || []}
        initialRoomId={searchParams.room}
        initialFolderId={searchParams.folder}
      />
    </div>
  );
}
