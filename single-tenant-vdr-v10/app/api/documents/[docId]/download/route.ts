import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../../lib/auth/session';
import { authorize } from '../../../../../lib/auth/authorize';
import { getDbStore } from '../../../../../db';
import { getDocumentBytes } from '../../../../../lib/storage/s3-client';
import { burnWatermark, createInstitutionalDemoPdf } from '../../../../../lib/watermark/watermark-pdf';
import { logAuditEvent } from '../../../../../lib/audit/hash-chain';

interface RouteParams {
  params: Promise<{ docId: string }>;
}

export async function GET(req: Request, props: RouteParams) {
  try {
    const params = await props.params;
    const { docId } = params;
    const currentUser = await getCurrentUser();
    const store = getDbStore();
    const doc = store.documents.find((d: any) => d.id === docId);

    if (!doc) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    const auth = authorize({
      user: currentUser,
      action: 'DOWNLOAD_FILE',
      resourceType: 'document',
      resourceId: docId,
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Download restricted by VDR policy' }, { status: 403 });
    }

    let rawBytes = await getDocumentBytes(doc.storageKey);
    if (!rawBytes) {
      // Generate clean institutional PDF on the fly
      const demo = await createInstitutionalDemoPdf(
        doc.title,
        `Index: ${doc.indexNumber || '1.0'} • SHA-256: ${doc.sha256Checksum?.substring(0, 16)}`,
        [
          `## Document Title: ${doc.title}`,
          `Index: ${doc.indexNumber || '1.0'}`,
          `Checksum: ${doc.sha256Checksum}`,
          '',
          '## Institutional Deal Diligence Note',
          '- Reviewer Authorized: Yes',
          `- Reviewer Organization: ${currentUser.organization}`,
          '- Confidentiality Protocol: Strict Single-Tenant VDR Watermark Applied',
        ]
      );
      rawBytes = Buffer.from(demo);
    }

    // Server-burn dynamic watermarks onto all pages
    const watermarkedBytes = await burnWatermark(rawBytes, {
      userEmail: currentUser.email,
      ipAddress: '127.0.0.1',
    });

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'DOCUMENT_DOWNLOADED',
      resourceType: 'document',
      resourceId: docId,
      metadataJson: {
        title: doc.title,
        indexNumber: doc.indexNumber,
        fileSizeBytes: watermarkedBytes.length,
      },
    });

    const safeFilename = doc.title.endsWith('.pdf') ? doc.title : `${doc.title}.pdf`;

    return new Response(Buffer.from(watermarkedBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
