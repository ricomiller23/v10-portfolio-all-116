import { NextResponse } from 'next/server';
import { INDICATORS } from '@/lib/indicators';
import { FALLBACK_OBSERVATIONS } from '@/lib/fallback-data';
import { buildVintageLadder } from '@/lib/vintage';

export const revalidate = 300;

export async function GET() {
  const enriched = INDICATORS.map((ind) => {
    const matchingObs = FALLBACK_OBSERVATIONS.filter((o) => o.indicator_slug === ind.slug);
    const ladder = buildVintageLadder(matchingObs);
    const latest = matchingObs[0];
    return {
      ...ind,
      observationCount: matchingObs.length,
      ladderCount: ladder.length,
      latestValue: latest ? latest.value : null,
      latestPeriod: latest ? latest.period_label : null,
      latestSurprise: latest ? latest.surprise : null,
    };
  });

  return NextResponse.json(
    {
      indicators: enriched,
      total: enriched.length,
      asOf: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    }
  );
}
