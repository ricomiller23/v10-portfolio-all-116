import React from 'react';
import { getCurrentUser } from '../../lib/auth/session';
import { getDbStore } from '../../db';
import NdaClient from './NdaClient';

export default async function NdaPage() {
  const currentUser = await getCurrentUser();
  const store = getDbStore();

  return (
    <div className="page-container">
      <NdaClient
        currentUser={currentUser}
        ndaText={store.dealTerms.ndaText}
      />
    </div>
  );
}
