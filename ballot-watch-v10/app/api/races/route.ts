import { NextResponse } from 'next/server';
import { getAllRaces } from '@/lib/coverage';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tier = searchParams.get('tier');
  const state = searchParams.get('state');

  let races = getAllRaces();

  if (tier) {
    const tierNum = parseInt(tier, 10);
    races = races.filter(r => r.tier === tierNum);
  }

  if (state) {
    races = races.filter(r => r.stateAbbr.toLowerCase() === state.toLowerCase());
  }

  return NextResponse.json({
    totalRaces: races.length,
    tier1VerifiedCount: races.filter(r => r.tier === 1 && r.confidence === 'verified').length,
    asOf: new Date().toISOString(),
    races,
  });
}
