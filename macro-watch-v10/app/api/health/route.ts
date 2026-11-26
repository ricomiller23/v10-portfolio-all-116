import { NextResponse } from 'next/server';

export const revalidate = 30;

export async function GET() {
  const now = new Date();
  const nextRun = new Date(now.getTime() + 10 * 60 * 1000);

  const connectors = [
    { id: 'fred', name: 'Federal Reserve FRED', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:20:00Z', items: 28 },
    { id: 'bls', name: 'US Bureau of Labor Statistics', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:15:00Z', items: 12 },
    { id: 'bea', name: 'US Bureau of Economic Analysis', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:10:00Z', items: 8 },
    { id: 'fomc', name: 'Federal Reserve Statements & SEP', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:25:00Z', items: 4 },
    { id: 'ecb', name: 'European Central Bank (SDW)', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:18:00Z', items: 16 },
    { id: 'eurostat', name: 'Eurostat SDMX Portal', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:12:00Z', items: 22 },
    { id: 'imf', name: 'IMF World Economic Outlook', status: 'ok', tier: 1, last_success_at: '2026-09-19T08:50:00Z', items: 14 },
    { id: 'oecd', name: 'OECD Economic Outlook & CLI', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:05:00Z', items: 18 },
    { id: 'bis', name: 'Bank for International Settlements', status: 'ok', tier: 1, last_success_at: '2026-09-19T08:40:00Z', items: 9 },
    { id: 'ons', name: 'UK Office for National Statistics', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:16:00Z', items: 11 },
    { id: 'statcan', name: 'Statistics Canada', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:00:00Z', items: 10 },
    { id: 'asia_cbs', name: 'BoJ, PBoC & RBI Primary Gazettes', status: 'ok', tier: 1, last_success_at: '2026-09-19T08:30:00Z', items: 15 },
    { id: 'wire_news', name: 'Reuters / Bloomberg / FT Wire RSS', status: 'ok', tier: 2, last_success_at: '2026-09-19T09:27:00Z', items: 40 },
    { id: 'calendar', name: 'Global Central Bank Calendar RSS', status: 'ok', tier: 1, last_success_at: '2026-09-19T09:25:00Z', items: 30 }
  ];

  return NextResponse.json(
    {
      status: 'healthy',
      last_success_at: '2026-09-19T09:27:00Z',
      next_run_at: nextRun.toISOString(),
      stale: false,
      connectors_active: 14,
      connectors_total: 14,
      connectors,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
      },
    }
  );
}
