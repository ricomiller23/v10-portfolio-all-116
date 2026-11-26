import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim();

    if (!q || q.length < 2) {
      return NextResponse.json({ filings: [], contacts: [], issuers: [] });
    }

    const searchTerm = `%${q}%`;

    // Run all three searches in parallel
    const [filings, contacts, issuers] = await Promise.all([
      // 1. Search filings by insider name or issuer name
      db.filing.findMany({
        where: {
          OR: [
            { Insider: { fullName: { contains: q, mode: "insensitive" } } },
            { Issuer: { name: { contains: q, mode: "insensitive" } } },
            { accessionNumber: { contains: q, mode: "insensitive" } },
          ],
        },
        include: { Issuer: true, Insider: true },
        orderBy: { filedAt: "desc" },
        take: 8,
      }),

      // 2. Search contacts by name or issuer name (use the view via raw query)
      db.$queryRawUnsafe(
        `SELECT contact_id, contact_name, issuer_name, ticker, role_title, outreach_score, score_band
         FROM public.contact_queue_view
         WHERE contact_name ILIKE $1 OR issuer_name ILIKE $1 OR ticker ILIKE $1
         ORDER BY outreach_score DESC
         LIMIT 8`,
        searchTerm
      ) as Promise<unknown[]>,

      // 3. Search issuers by name or ticker
      db.$queryRawUnsafe(
        `SELECT id, issuer_name, ticker, cik, lead_status
         FROM public.issuers
         WHERE issuer_name ILIKE $1 OR ticker ILIKE $1 OR cik ILIKE $1
         LIMIT 8`,
        searchTerm
      ) as Promise<unknown[]>,
    ]);

    // Serialize (BigInt/Decimal safety)
    const result = JSON.parse(
      JSON.stringify(
        {
          filings: filings.map((f) => ({
            id: f.id,
            formType: f.formType,
            filedAt: f.filedAt,
            insiderName: f.Insider?.fullName || "Unknown",
            issuerName: f.Issuer?.name || "Unknown",
            score: f.score,
          })),
          contacts: contacts.map((c: unknown) => ({
            id: c.contact_id,
            name: c.contact_name,
            issuerName: c.issuer_name,
            ticker: c.ticker,
            role: c.role_title,
            score: c.outreach_score,
            band: c.score_band,
          })),
          issuers: issuers.map((i: unknown) => ({
            id: i.id,
            name: i.issuer_name,
            ticker: i.ticker,
            cik: i.cik,
            status: i.lead_status,
          })),
        },
        (_, v) => (typeof v === "bigint" ? v.toString() : v)
      )
    );

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("[SEARCH_API]", error);
    return NextResponse.json(
      { error: "Search failed", details: error.message },
      { status: 500 }
    );
  }
}
