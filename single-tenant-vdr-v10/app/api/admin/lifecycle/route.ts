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
      return NextResponse.json({ error: 'Privileged administration required' }, { status: 403 });
    }

    const { state } = await req.json();
    const store = getDbStore();
    const oldState = store.dealTerms.state;
    store.dealTerms.state = state;
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DEAL_LIFECYCLE_STATE_TRANSITIONED',
      resourceType: 'project',
      resourceId: store.dealTerms.dealCodename,
      metadataJson: { previousState: oldState, newState: state },
    });

    return NextResponse.json({ success: true, state });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
