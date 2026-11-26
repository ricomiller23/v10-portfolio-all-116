import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");
    const type = searchParams.get("type") || "law"; // law or accounting

    if (!name) {
      return NextResponse.json(
        { success: false, error: "Missing required parameter: name" },
        { status: 400 }
      );
    }

    const trimmedName = name.trim();

    // Query contacts table for records that have this firm as their legal/accounting advisor.
    // We look for the scraped address in contacts.metadata (populated by backfill-otc-all.ts).
    const matchingContacts = await db.contacts.findMany({
      where:
        type === "law"
          ? { legal_counsel: { contains: trimmedName, mode: "insensitive" } }
          : { accounting_firm: { contains: trimmedName, mode: "insensitive" } },
      select: {
        metadata: true,
        issuers: {
          select: {
            ticker: true,
            issuer_name: true,
            cik: true,
          },
        },
      },
      take: 20,
    });

    // Also check filings_3a10 if needed
    const matchingFilings = await db.filings_3a10.findMany({
      where:
        type === "law"
          ? { legal_counsel: { contains: trimmedName, mode: "insensitive" } }
          : { accounting_firm: { contains: trimmedName, mode: "insensitive" } },
      select: { ticker: true, company_name: true, cik: true },
      take: 20,
    });

    // Extract address from metadata
    const addressField =
      type === "law" ? "legal_counsel_address" : "accounting_firm_address";

    let address: string | null = null;
    let sourceIssuer: string | null = null;

    // Find first contact that has the address scraped
    for (const c of matchingContacts) {
      const meta = c.metadata as Record<string, string> | null;
      if (meta?.[addressField]) {
        address = meta[addressField];
        sourceIssuer = c.issuers?.issuer_name || null;
        break;
      }
    }

    // Collect all represented issuers (from contacts + filings)
    const seenTickers = new Set<string>();
    const representedIssuers: Array<{ ticker: string; name: string; cik: string }> = [];

    for (const c of matchingContacts) {
      if (c.issuers?.ticker) {
        const tickers = c.issuers.ticker.split(/[,\s]+/).filter(Boolean);
        for (const t of tickers) {
          if (!seenTickers.has(t)) {
            seenTickers.add(t);
            representedIssuers.push({
              ticker: t,
              name: c.issuers.issuer_name || t,
              cik: c.issuers.cik || "",
            });
          }
        }
      }
    }
    for (const f of matchingFilings) {
      if (f.ticker && !seenTickers.has(f.ticker)) {
        seenTickers.add(f.ticker);
        representedIssuers.push({
          ticker: f.ticker,
          name: f.company_name || f.ticker,
          cik: f.cik || "",
        });
      }
    }

    // Build the OTCMarkets source link (first issuer's profile page)
    const firstTicker = representedIssuers[0]?.ticker;

    return NextResponse.json({
      success: true,
      data: {
        name: trimmedName,
        type,
        address_display: address || "Not Listed",
        sourceIssuer,
        otcMarketsUrl: firstTicker
          ? `https://www.otcmarkets.com/stock/${firstTicker}/profile`
          : null,
        phone: null,
        email: null,
        website: null,
        isGoodStanding: null,
        description: address
          ? `${type === "law" ? "Securities counsel" : "Independent auditor"} with registered address at ${address}.`
          : `${type === "law" ? "Law firm" : "Accounting firm"} representing ${representedIssuers.length} issuer(s). Address data will appear after running the OTC profile scraper.`,
      },
    });
  } catch (error) {
    console.error("[firms-contact-api] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch firm contact info",
        detail: String(error),
      },
      { status: 500 }
    );
  }
}
