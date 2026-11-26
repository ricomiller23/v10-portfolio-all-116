import { NextRequest, NextResponse } from 'next/server';
import { FALLBACK_CALENDAR } from '@/lib/fallback-data';

export const revalidate = 60;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const importance = searchParams.get('importance');
  const country = searchParams.get('country');
  const days = parseInt(searchParams.get('days') || '30', 10);

  let filtered = [...FALLBACK_CALENDAR];

  if (importance) {
    filtered = filtered.filter((c) => c.importance.toLowerCase() === importance.toLowerCase());
  }

  if (country) {
    filtered = filtered.filter((c) => c.country_iso.toUpperCase() === country.toUpperCase());
  }

  // Sort chronological for future calendar events
  filtered.sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime());

  return NextResponse.json(
    {
      items: filtered,
      total: filtered.length,
      asOf: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600',
      },
    }
  );
}
