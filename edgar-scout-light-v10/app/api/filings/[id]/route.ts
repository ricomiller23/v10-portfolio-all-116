import { NextResponse } from "next/server";
import { getCloudStoredFilings, fetchLiveFilingsFromSec } from "@/lib/edgar/liveFallback";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const { db } = await import('@/lib/db');
    const filing = await db.filing.findUnique({
      where: { id },
      include: {
        Issuer: true,
        Insider: true,
        Transaction: true,
        RestrictedShareLot: true,
        AgedDebt: true,
      }
    });

    if (filing) {
      const serialized = JSON.parse(JSON.stringify(filing, (key, value) => {
        if (typeof value === 'bigint') return value.toString();
        if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
        return value;
      }));
      return NextResponse.json(serialized);
    }
  } catch (error) {
    console.warn("[FILING_BY_ID_GET] DB lookup error, checking fallback store:", error);
  }

  // Fallback to Cloud/Local cache
  try {
    const cached = await getCloudStoredFilings();
    let match = cached.find((f) => f.id === id || f.accessionNumber === id);
    if (match) {
      return NextResponse.json(match);
    }

    // Try fetching fresh live filings
    const fresh = await fetchLiveFilingsFromSec();
    match = fresh.find((f) => f.id === id || f.accessionNumber === id);
    if (match) {
      return NextResponse.json(match);
    }
  } catch (err) {
    console.error("[FILING_BY_ID_GET] Fallback error:", err);
  }

  return NextResponse.json({ error: "Filing not found" }, { status: 404 });
}
