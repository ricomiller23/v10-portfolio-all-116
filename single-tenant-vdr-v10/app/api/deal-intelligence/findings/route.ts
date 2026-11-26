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
      action: 'VIEW_DEAL_INTEL',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: 'Unauthorized to record deal findings' }, { status: 403 });
    }

    const body = await req.json();
    const store = getDbStore();
    const newId = `df-${Date.now()}`;

    const newFinding = {
      id: newId,
      targetId: body.targetId,
      severity: body.severity || 'bad',
      category: body.category || 'General Diligence',
      title: body.title,
      description: body.description || '',
      sourceDocumentId: body.sourceDocumentId || null,
      sourcePageRef: body.sourcePageRef || 'Internal Sponsor Audit',
      certaintyTag: 'confirmed',
      status: 'open',
      financialImpactCents: body.financialImpactCents || 0,
      createdAt: new Date().toISOString(),
    };

    store.dealFindings.unshift(newFinding);
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DEAL_FINDING_RECORDED',
      resourceType: 'deal_finding',
      resourceId: newId,
      metadataJson: {
        severity: newFinding.severity,
        title: newFinding.title,
        financialImpactCents: newFinding.financialImpactCents,
      },
    });

    return NextResponse.json({ success: true, finding: newFinding });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
