'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserCheck, ShieldAlert, RefreshCw } from 'lucide-react';

interface SimulatedUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  teamId?: string;
  organization: string;
}

interface RoleSimulatorProps {
  currentUser: SimulatedUser;
  availableUsers: SimulatedUser[];
}

export default function RoleSimulator({ currentUser, availableUsers }: RoleSimulatorProps) {
  const router = useRouter();
  const [switching, setSwitching] = useState(false);

  const handleSwitchUser = async (userId: string) => {
    setSwitching(true);
    try {
      await fetch('/api/auth/switch-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      router.refresh();
      window.location.reload();
    } catch (err) {
      console.error('Failed to switch user:', err);
    } finally {
      setSwitching(false);
    }
  };

  const roleColors: Record<string, string> = {
    admin: '#7c3aed',
    seller_team: '#2563eb',
    reviewer: '#059669',
    question_only: '#d97706',
    viewer: '#475569',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#94a3b8' }}>
        <UserCheck size={14} color="#38bdf8" />
        <span style={{ fontWeight: 600 }}>Viewing As:</span>
      </div>
      <select
        value={currentUser.id}
        disabled={switching}
        onChange={(e) => handleSwitchUser(e.target.value)}
        style={{
          backgroundColor: '#1e293b',
          color: '#f8fafc',
          border: '1px solid #334155',
          borderRadius: '6px',
          padding: '4px 8px',
          fontSize: '12px',
          fontWeight: 500,
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {availableUsers.map((u) => (
          <option key={u.id} value={u.id}>
            {u.fullName} ({u.role.toUpperCase()} • {u.organization})
          </option>
        ))}
      </select>
      <span
        style={{
          backgroundColor: roleColors[currentUser.role] || '#475569',
          color: '#ffffff',
          fontSize: '10px',
          fontWeight: 700,
          padding: '2px 6px',
          borderRadius: '4px',
          textTransform: 'uppercase',
        }}
      >
        {currentUser.role.replace('_', ' ')}
      </span>
    </div>
  );
}
