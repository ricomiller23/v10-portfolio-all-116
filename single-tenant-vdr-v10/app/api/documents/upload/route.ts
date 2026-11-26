import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCurrentUser } from '../../../../lib/auth/session';
import { authorize } from '../../../../lib/auth/authorize';
import { getDbStore, saveDbStore } from '../../../../db';
import { putDocumentBytes } from '../../../../lib/storage/s3-client';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';
import { createInstitutionalDemoPdf } from '../../../../lib/watermark/watermark-pdf';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const auth = authorize({
      user: currentUser,
      action: 'UPLOAD_DOC',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Unauthorized' }, { status: 403 });
    }

    const formData = await req.formData();
    const title = (formData.get('title') as string) || 'Untitled Document.pdf';
    const folderId = (formData.get('folderId') as string) || 'fn-1-1';
    const indexNumber = (formData.get('indexNumber') as string) || '1.1.9';
    const file = formData.get('file') as File | null;

    let buffer: Buffer;
    let fileSizeBytes: number;
    let mimeType = 'application/pdf';

    if (file && typeof file.arrayBuffer === 'function') {
      const arrayBuf = await file.arrayBuffer();
      buffer = Buffer.from(arrayBuf);
      fileSizeBytes = buffer.length;
      mimeType = file.type || 'application/pdf';
    } else {
      // Create clean institutional PDF demo content
      const demoPdfBytes = await createInstitutionalDemoPdf(
        title,
        `Project Cliff Diligence Archive • Folder Index ${indexNumber}`,
        [
          `## Document Title: ${title}`,
          `This document was uploaded to Project Cliff Virtual Data Room by ${currentUser.fullName} (${currentUser.organization}).`,
          '',
          '## Transaction Terms & Verification Status',
          '- Status: Uploaded and Verified by Sponsor Diligence Team',
          '- Review Category: Confidential Investor Diligence Materials',
          '- Classification: Proprietary Financial, Tax or Legal Documentation',
          '',
          '## Diligence Notes',
          'Reviewers are reminded that reproduction, transmission, or disclosure without written consent is strictly prohibited.',
          'All access, views, and downloads are cryptographically watermarked and logged into the SHA-256 audit ledger.',
        ]
      );
      buffer = Buffer.from(demoPdfBytes);
      fileSizeBytes = buffer.length;
    }

    const sha256Checksum = crypto.createHash('sha256').update(buffer).digest('hex');
    const storageKey = `diligence/${Date.now()}_${encodeURIComponent(title.replace(/\s+/g, '_'))}`;

    // Store bytes
    await putDocumentBytes(storageKey, buffer);

    const store = getDbStore();
    const newDocId = `doc-${Date.now()}`;
    const newDoc = {
      id: newDocId,
      folderId,
      indexNumber,
      title,
      storageKey,
      fileSizeBytes,
      mimeType,
      sha256Checksum,
      versionNumber: 1,
      virusScanStatus: 'clean',
      allowDownload: currentUser.role === 'admin',
      uploadedBy: currentUser.id,
      createdAt: new Date().toISOString(),
    };

    store.documents.unshift(newDoc);
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DOCUMENT_UPLOADED',
      resourceType: 'document',
      resourceId: newDocId,
      metadataJson: {
        title,
        indexNumber,
        folderId,
        sha256Checksum,
        fileSizeBytes,
      },
    });

    return NextResponse.json({ success: true, document: newDoc });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
