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
      action: 'VIEW_PAGE',
      resourceType: 'document',
      resourceId: docId,
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Unauthorized' }, { status: 403 });
    }

    let rawBytes = await getDocumentBytes(doc.storageKey);
    if (!rawBytes) {
      const demo = await createInstitutionalDemoPdf(
        doc.title,
        `Index ${doc.indexNumber || '1.0'} • Project Cliff Diligence Archive`,
        [
          `## Document Title: ${doc.title}`,
          `Decimal Index: ${doc.indexNumber || '1.0'}`,
          `Checksum: ${doc.sha256Checksum}`,
          `Storage Key: ${doc.storageKey}`,
          '',
          '## Executive Summary & Diligence Findings',
          '- Reviewer Clearance: Granted under Project Cliff Access Policy',
          `- User Email: ${currentUser.email}`,
          `- Organization: ${currentUser.organization}`,
          '- Watermark Protection: Server-burned on all pages via pdf-lib',
          '',
          '## Terms & Confidentiality',
          'This document constitutes confidential business and financial records of the targets.',
          'Any reproduction, copying, distribution, or unauthorized transmission is strictly prohibited.',
          'All views, timestamps, and network origins are recorded in the SHA-256 immutable audit trail.',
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
      action: 'DOCUMENT_VIEWED',
      resourceType: 'document',
      resourceId: docId,
      metadataJson: {
        title: doc.title,
        indexNumber: doc.indexNumber,
      },
    });

    return new Response(Buffer.from(watermarkedBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline',
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
