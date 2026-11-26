import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '50');
  
  try {
    const { db } = await import('@/lib/db');
    const issuers = await db.issuer.findMany({
      orderBy: { avgDailyVolume: 'desc' },
      take: limit,
    });
    
    const serialized = JSON.parse(JSON.stringify(issuers, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));
    
    return NextResponse.json({ data: serialized });
  } catch (error) {
    console.error("[ISSUERS_GET]", error);
    return NextResponse.json(
      { data: [], error: "Database not connected. Run prisma migrate deploy first." },
      { status: 200 }
    );
  }
}
