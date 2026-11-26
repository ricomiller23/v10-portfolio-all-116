import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCurrentUser } from '../../../../lib/auth/session';
import { getDbStore, saveDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const { signerName, title, company } = await req.json();

    if (!signerName || !title) {
      return NextResponse.json({ error: 'Signer name and professional title are required' }, { status: 400 });
    }

    const timestamp = new Date().toISOString();
    const signatureHash = crypto
      .createHash('sha256')
      .update(`${currentUser.id}|${currentUser.email}|${signerName}|${title}|${timestamp}|127.0.0.1`)
      .digest('hex');

    const store = getDbStore();
    const user = store.users.find((u: any) => u.id === currentUser.id);

    if (user) {
      user.ndaAcceptedAt = timestamp;
      user.ndaSignatureHash = signatureHash;
      saveDbStore(store);
    }

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'NDA_DIGITALLY_EXECUTED',
      resourceType: 'nda',
      resourceId: signatureHash,
      metadataJson: {
        signerName,
        title,
        company,
        signatureHash,
      },
    });

    return NextResponse.json({ success: true, signatureHash, timestamp });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
