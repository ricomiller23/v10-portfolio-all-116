import { NextResponse } from 'next/server';
import { getReadableFilingUrl } from '@/lib/edgar/urls';
import { fetchLiveFilingsFromSec, filterFallbackFilings } from '@/lib/edgar/liveFallback';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  "Pragma": "no-cache",
  "Expires": "0",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const form = searchParams.get('form');
  const limit = parseInt(searchParams.get('limit') || '20');
  const cursor = searchParams.get('cursor');
  const cik = searchParams.get('cik');
  const filter = searchParams.get('filter');
  const query = searchParams.get('query');
  
  try {
    const { db } = await import('@/lib/db');
    
    let whereClause: any = {};
    if (form) {
      if (form === "FORM_3" || form === "F3") {
        whereClause.formType = { in: ["FORM_3", "F3"] };
      } else if (form === "FORM_4" || form === "F4") {
        whereClause.formType = { in: ["FORM_4", "F4"] };
      } else if (form === "S1") {
        whereClause.formType = { in: ["S1", "S1A"] };
      } else if (form === "13D") {
        whereClause.formType = { in: ["SC13D", "SC13G"] };
      } else {
        whereClause.formType = form as any;
      }
    }

    if (cik) {
      const paddedCik = cik.padStart(10, '0');
      whereClause.OR = [
        { Insider: { cik: paddedCik } },
        { Issuer: { cik: paddedCik } }
      ];
    }

    if (filter === 'debt') {
      whereClause.hasAgedDebt = true;
    } else if (filter === 'restricted') {
      whereClause.hasRestricted = true;
    } else if (filter === '3a10') {
      whereClause.has3a10 = true;
    } else if (filter === 'today') {
      const today = new Date();
      today.setHours(today.getHours() - 24);
      whereClause.filedAt = { gte: today };
    }
    
    const filings = await db.filing.findMany({
      where: whereClause,
      orderBy: { filedAt: 'desc' },
      take: limit + 1,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      include: {
        Issuer: true,
        Insider: true,
        Transaction: true,
        RestrictedShareLot: true,
        AgedDebt: true,
      }
    });

    if (filings && filings.length > 0) {
      let nextCursor = null;
      if (filings.length > limit) {
        const nextItem = filings.pop();
        nextCursor = nextItem?.id || null;
      }
      
      const formattedFilings = filings.map((f: any) => ({
        ...f,
        primaryDocUrl: getReadableFilingUrl(f),
        rawHtmlUrl: getReadableFilingUrl({ ...f, formType: 'INDEX' })
      }));
      
      const serialized = JSON.parse(JSON.stringify(formattedFilings, (key, value) => {
        if (typeof value === 'bigint') return value.toString();
        if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
        return value;
      }));
      
      return NextResponse.json({ data: serialized, nextCursor }, { headers: NO_CACHE_HEADERS });
    }

    // If database returned 0 items, also seamlessly merge from Live SEC feed
    console.log("[FILINGS_GET] Database empty or inactive, invoking Live SEC EDGAR engine...");
    const liveFilings = await fetchLiveFilingsFromSec(form);
    const paged = filterFallbackFilings(liveFilings, { form, filter, cik, query, limit, cursor });
    return NextResponse.json(paged, { headers: NO_CACHE_HEADERS });
  } catch (error: any) {
    console.warn("[FILINGS_GET] Database error, falling back to Live SEC EDGAR feed:", error.message);
    try {
      const liveFilings = await fetchLiveFilingsFromSec(form);
      const paged = filterFallbackFilings(liveFilings, { form, filter, cik, query, limit, cursor });
      return NextResponse.json(paged, { headers: NO_CACHE_HEADERS });
    } catch (fallbackError: any) {
      console.error("[FILINGS_GET] Fallback error:", fallbackError);
      return NextResponse.json(
        { data: [], error: "Unable to retrieve filings from database or live SEC feeds." },
        { status: 500, headers: NO_CACHE_HEADERS }
      );
    }
  }
}
