import { NextResponse } from 'next/server';
import { FALLBACK_FORECASTS } from '@/lib/fallback-data';

export const revalidate = 300;

export async function GET() {
  return NextResponse.json(
    {
      items: FALLBACK_FORECASTS,
      total: FALLBACK_FORECASTS.length,
      asOf: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  );
}
