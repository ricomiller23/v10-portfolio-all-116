import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { fetchFilingContent } from "@/lib/edgar/fetchFilings";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ cik: string }> }
) {
  const { cik } = await params;

  try {
    // 1. Find the latest filing for this insider — INCLUDE the issuer relation
    const latestFiling = await db.filing.findFirst({
      where: { insider: { cik } },
      orderBy: { filedAt: "desc" },
      include: { issuer: true },
    });

    let extractedPhone: string | null = null;
    let extractedAddress: string | null = null;

    if (latestFiling) {
      // 2. Fetch the raw SEC filing text using the ISSUER CIK (not the insider CIK)
      const content = await fetchFilingContent(
        latestFiling.issuer.cik,
        latestFiling.accessionNumber
      );

      // 3. Extract phone — priority order: XML tag → BUSINESS PHONE → generic PHONE
      const phoneMatch =
        content.match(/<rptOwnerPhone>(.*?)<\/rptOwnerPhone>/i) ||
        content.match(/BUSINESS PHONE:\s+([\d\s.()-]{7,20})/i) ||
        content.match(/PHONE:\s+([\d\s.()-]{7,20})/i) ||
        content.match(/Telephone\s*[:\-]\s*([\d\s.()-]{7,20})/i);

      // 4. Extract address
      const addrMatch =
        content.match(/<rptOwnerStreet1>(.*?)<\/rptOwnerStreet1>/i) ||
        content.match(/STREET 1:\s+(.*)/i);

      if (phoneMatch) extractedPhone = phoneMatch[1].trim();
      if (addrMatch) extractedAddress = addrMatch[1].trim();
    }

    // 5. Update the insider record
    await db.insider.update({
      where: { cik },
      data: {
        phone: extractedPhone || undefined,
        address1: extractedAddress || undefined,
        enrichedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      phone: extractedPhone,
      address: extractedAddress,
      source: extractedPhone ? "SEC Filing" : "none",
    });
  } catch (error) {
    console.error("[ENRICH]", error);
    return NextResponse.json(
      { error: "Failed to enrich contact", detail: String(error) },
      { status: 500 }
    );
  }
}
