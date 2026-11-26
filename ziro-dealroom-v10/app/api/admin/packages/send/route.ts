import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { packageId, contactId, contact, documentCodes, allowDownloads, watermark, expiresInDays } = body;

    const send = dealroomStore.createPackageSend({
      packageId: packageId || "pkg-investor-intro",
      contactId,
      contact,
      documentCodes,
      allowDownloads: allowDownloads !== false,
      watermark: watermark !== false,
      expiresInDays: expiresInDays || 30
    });

    return NextResponse.json({ success: true, send, link: `/p/${send.token}` });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
