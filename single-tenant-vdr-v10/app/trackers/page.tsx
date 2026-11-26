import React from 'react';
import { getCurrentUser } from '../../lib/auth/session';
import { getDbStore } from '../../db';
import TrackersClient from './TrackersClient';
import { ListTodo } from 'lucide-react';

export default async function TrackersPage() {
  const currentUser = await getCurrentUser();
  const store = getDbStore();

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <ListTodo size={20} color="#38bdf8" />
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#f8fafc' }}>
            Diligence Request List & Workstream Tracker
          </h1>
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Centralized checklist tracking corporate, financial, environmental, and tax deliverables
        </p>
      </div>

      <TrackersClient
        currentUser={currentUser}
        items={store.trackerItems || []}
        documents={store.documents || []}
      />
    </div>
  );
}
