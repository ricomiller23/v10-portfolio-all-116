import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth/session';
import { getDbStore, saveDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (currentUser.role !== 'admin' && currentUser.role !== 'seller_team') {
      return NextResponse.json({ error: 'Only deal sponsors can modify tracker statuses' }, { status: 403 });
    }

    const { itemId, status } = await req.json();
    const store = getDbStore();
    const item = store.trackerItems.find((t: any) => t.id === itemId);

    if (!item) {
      return NextResponse.json({ error: 'Tracker item not found' }, { status: 404 });
    }

    const oldStatus = item.status;
    item.status = status;
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'TRACKER_STATUS_UPDATED',
      resourceType: 'tracker_item',
      resourceId: itemId,
      metadataJson: { oldStatus, newStatus: status, title: item.title },
    });

    return NextResponse.json({ success: true, item });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
