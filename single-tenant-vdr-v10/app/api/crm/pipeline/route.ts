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
      return NextResponse.json({ error: 'Admin permission required' }, { status: 403 });
    }

    const { dealId, state } = await req.json();
    const store = getDbStore();
    const deal = (store.deals || []).find((d: any) => d.id === dealId || d.dealCodename === dealId);

    if (!deal) {
      return NextResponse.json({ error: 'Deal not found' }, { status: 404 });
    }

    const oldState = deal.state;
    deal.state = state;
    deal.updatedAt = new Date().toISOString();
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DEAL_PIPELINE_STAGE_UPDATED',
      resourceType: 'deal',
      resourceId: deal.dealCodename,
      metadataJson: { previousStage: oldState, newStage: state },
    });

    return NextResponse.json({ success: true, deal });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
