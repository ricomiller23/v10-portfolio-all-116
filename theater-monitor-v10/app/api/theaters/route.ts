import { NextResponse } from 'next/server';
import { THEATERS, GLOBAL_CONFLICT_METRICS } from '@/lib/theaters';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    timestamp: new Date().toISOString(),
    metrics: GLOBAL_CONFLICT_METRICS,
    theatersCount: THEATERS.length,
    theaters: THEATERS,
  });
}
