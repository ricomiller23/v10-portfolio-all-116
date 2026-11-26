import { NextResponse } from "next/server";
import { fetchFilingContent } from "@/lib/edgar/fetchFilings";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const insiders = await db.insider.findMany({
      where: { phone: null },
      include: { filings: { take: 1, orderBy: { filedAt: "desc" } } },
    });

    let updated = 0;
    const results = [];

    for (const insider of insiders) {
      if (!insider.filings.length) continue;
      const filing = insider.filings[0];

      try {
        const issuer = await db.issuer.findUnique({ where: { id: filing.issuerId } });
        if (!issuer) continue;

        const content = await fetchFilingContent(issuer.cik, filing.accessionNumber);

        const phoneMatch =
          content.match(/<rptOwnerPhone>(.*?)<\/rptOwnerPhone>/i) ||
          content.match(/BUSINESS PHONE:\s+([\d\s.()-]{7,20})/i) ||
          content.match(/PHONE:\s+([\d\s.()-]{7,20})/i) ||
          content.match(/Telephone\s*[:\-]\s*([\d\s.()-]{7,20})/i);

        if (phoneMatch && phoneMatch[1]) {
          const phone = phoneMatch[1].trim();
          await db.insider.update({
            where: { id: insider.id },
            data: { phone },
          });
          results.push(`Updated ${insider.fullName} with phone: ${phone}`);
          updated++;
        }
      } catch (e) {
        console.error(`Failed to process ${insider.fullName}:`, e);
      }
    }

    return NextResponse.json({ success: true, updated, results });
  } catch (error) {
    console.error("[BACKFILL_PHONES]", error);
    return NextResponse.json({ error: "Failed to backfill" }, { status: 500 });
  }
}
