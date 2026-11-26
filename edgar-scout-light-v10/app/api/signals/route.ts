import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { db } = await import('@/lib/db');
    const agedDebtFilings = await db.filing.findMany({
      where: {
        hasAgedDebt: true
      },
      include: {
        Issuer: true,
        Insider: true,
        AgedDebt: true
      },
      orderBy: { filedAt: 'desc' }
    });

    const restrictedFilings = await db.filing.findMany({
      where: {
        hasRestricted: true
      },
      include: {
        Issuer: true,
        Insider: true,
        RestrictedShareLot: true
      },
      orderBy: { filedAt: 'desc' }
    });

    const s3a10Filings = await db.filing.findMany({
      where: {
        has3a10: true
      },
      include: {
        Issuer: true,
        Insider: true
      },
      orderBy: { filedAt: 'desc' }
    });

    const payload = {
      agedDebt: agedDebtFilings,
      restricted: restrictedFilings,
      s3a10: s3a10Filings
    };

    const serialized = JSON.parse(JSON.stringify(payload, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("[SIGNALS_API_ERROR]", error);
    return NextResponse.json({ agedDebt: [], restricted: [], s3a10: [] }, { status: 500 });
  }
}
