import { NextResponse } from 'next/server';
import { SEED_SPACE_WEATHER_EVENTS } from '../../../lib/fallback-data';

export async function GET() {
  return NextResponse.json(SEED_SPACE_WEATHER_EVENTS);
}
