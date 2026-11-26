import React from 'react';
import { getDbStore } from '../../db';
import LoginClient from './LoginClient';

export default async function LoginPage() {
  const store = getDbStore();

  return (
    <div className="page-container">
      <LoginClient users={store.users || []} />
    </div>
  );
}
