import { NextRequest, NextResponse } from 'next/server';
import { FALLBACK_OBSERVATIONS } from '@/lib/fallback-data';

export const revalidate = 60;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get('country');
  const indicator = searchParams.get('indicator');
  const since = searchParams.get('since');
  const limit = parseInt(searchParams.get('limit') || '50', 10);

  let filtered = [...FALLBACK_OBSERVATIONS];

  if (country) {
    filtered = filtered.filter((o) => o.country_iso.toUpperCase() === country.toUpperCase());
  }

  if (indicator) {
    filtered = filtered.filter((o) => o.indicator_slug.toLowerCase() === indicator.toLowerCase());
  }

  if (since) {
    const sinceDate = new Date(since).getTime();
    if (!isNaN(sinceDate)) {
      filtered = filtered.filter((o) => new Date(o.release_time).getTime() > sinceDate);
    }
  }

  // Sort reverse-chronological by release_time
  filtered.sort((a, b) => new Date(b.release_time).getTime() - new Date(a.release_time).getTime());

  const items = filtered.slice(0, limit);
  const etag = `W/"obs-${items.length}-${items[0]?.id || 'empty'}"`;

  if (request.headers.get('if-none-match') === etag) {
    return new NextResponse(null, { status: 304 });
  }

  return NextResponse.json(
    {
      items,
      total: filtered.length,
      generatedAt: new Date().toISOString(),
      stale: false,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600',
        ETag: etag,
      },
    }
  );
}
