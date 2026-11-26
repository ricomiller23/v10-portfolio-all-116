import { NextResponse } from 'next/server';
import { FALLBACK_POLICY_EVENTS } from '@/lib/fallback-data';

export const revalidate = 60;

export async function GET() {
  return NextResponse.json(
    {
      items: FALLBACK_POLICY_EVENTS,
      total: FALLBACK_POLICY_EVENTS.length,
      asOf: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600',
      },
    }
  );
}
