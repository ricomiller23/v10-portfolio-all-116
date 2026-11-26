import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth/session';
import { authorize } from '../../../../lib/auth/authorize';
import { getDbStore, saveDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const auth = authorize({
      user: currentUser,
      action: 'MANAGE_PERMISSIONS',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: 'Admin permission required to manage CRM participants' }, { status: 403 });
    }

    const { fullName, email, organization, role, teamId } = await req.json();
    if (!fullName || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    const store = getDbStore();
    const newUserId = `u-crm-${Date.now()}`;
    const newUser = {
      id: newUserId,
      email,
      fullName,
      organization: organization || 'Participant Entity',
      role: role || 'reviewer',
      teamId: teamId || 't-buyer-alpha',
      mfaSecret: 'JBSWY3DPEHPK3PXP',
      mfaEnabled: true,
      ndaAcceptedAt: null,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'CRM_PARTICIPANT_ENROLLED',
      resourceType: 'user',
      resourceId: newUserId,
      metadataJson: { fullName, email, organization, role },
    });

    return NextResponse.json({ success: true, user: newUser });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
