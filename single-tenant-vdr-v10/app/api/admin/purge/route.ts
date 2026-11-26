import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getCurrentUser } from '../../../../lib/auth/session';
import { authorize } from '../../../../lib/auth/authorize';
import { getDbStore, saveDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const auth = authorize({
      user: currentUser,
      action: 'CLOSE_OUT_PURGE',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: 'Privileged administration required' }, { status: 403 });
    }

    const { confirmationCodename } = await req.json();
    const store = getDbStore();

    if (confirmationCodename !== store.dealTerms.dealCodename) {
      return NextResponse.json({ error: 'Confirmation codename does not match' }, { status: 400 });
    }

    // 1. Export comprehensive audit log and document inventory to ~/Downloads
    const downloadsDir = path.join(process.env.HOME || '/Users/ericmiller', 'Downloads');
    const timestamp = Date.now();
    
    const auditExportPath = path.join(downloadsDir, `PROJECT_CLIFF_FINAL_AUDIT_LOG_${timestamp}.json`);
    const inventoryExportPath = path.join(downloadsDir, `PROJECT_CLIFF_FINAL_DOCUMENT_INVENTORY_${timestamp}.json`);

    fs.writeFileSync(auditExportPath, JSON.stringify(store.auditLogs, null, 2), 'utf-8');
    fs.writeFileSync(inventoryExportPath, JSON.stringify(store.documents, null, 2), 'utf-8');

    // 2. Transition deal state to archived
    store.dealTerms.state = 'archived';
    
    // Invalidate outside reviewer access
    store.users.forEach((u: any) => {
      if (u.role !== 'admin') {
        u.isActive = false;
      }
    });

    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DEAL_CLOSED_AND_ARCHIVED',
      resourceType: 'project',
      resourceId: store.dealTerms.dealCodename,
      metadataJson: {
        auditExportPath,
        inventoryExportPath,
        timestamp: new Date().toISOString(),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Deal successfully closed out and permanently archived.',
      auditExportPath,
      inventoryExportPath,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
