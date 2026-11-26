import { cookies } from 'next/headers';
import { getDbStore } from '../../db';

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('vdr_user_id')?.value || 'u-admin-1'; // Default to lead admin for convenience
  const store = getDbStore();
  
  const user = store.users.find((u: any) => u.id === userId);
  if (!user) {
    return store.users[0]; // fallback
  }
  return user;
}

export function getAllSimulatedUsers() {
  const store = getDbStore();
  return store.users.map((u: any) => ({
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    role: u.role,
    teamId: u.teamId,
    organization: u.organization,
    ndaAcceptedAt: u.ndaAcceptedAt,
  }));
}
