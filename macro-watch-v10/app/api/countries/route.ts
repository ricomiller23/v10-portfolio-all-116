import { NextResponse } from 'next/server';
import { COUNTRIES } from '@/lib/countries';
import { calculateRegionScore } from '@/lib/severity';

export const revalidate = 300;

export async function GET() {
  const enriched = COUNTRIES.map((c) => {
    const scoreBreakdown = calculateRegionScore(c.iso);
    return {
      ...c,
      scoreBreakdown,
    };
  });

  return NextResponse.json(
    {
      countries: enriched,
      asOf: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  );
}
