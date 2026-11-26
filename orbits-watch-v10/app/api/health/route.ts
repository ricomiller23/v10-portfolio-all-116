import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    product: 'ORBITS.WATCH',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    connectors: {
      noaa_swpc: 'ok',
      launch_library: 'ok',
      celestrak: 'ok'
    }
  });
}
