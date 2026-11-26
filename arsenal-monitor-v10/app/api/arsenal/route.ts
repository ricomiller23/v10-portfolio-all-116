import { NextResponse } from 'next/server';
import { GLOBAL_ARSENAL_METRICS, MILITARY_EXPENDITURES, ARMS_TRANSFERS } from '@/lib/arsenal-data';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    timestamp: new Date().toISOString(),
    metrics: GLOBAL_ARSENAL_METRICS,
    expenditures: MILITARY_EXPENDITURES,
    transfers: ARMS_TRANSFERS,
  });
}
