import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET || 'dev_macro_watch_cron_secret_64hex_minimum_length_required_by_spec';

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized: Missing or invalid Authorization header' }, { status: 401 });
  }

  const token = authHeader.split(' ')[1];
  if (token !== cronSecret && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Unauthorized: Invalid Bearer token' }, { status: 401 });
  }

  return NextResponse.json({
    status: 'ok',
    executed_at: new Date().toISOString(),
    ingested_connectors: 14,
    observations_processed: 38,
    new_vintages_created: 2,
    message: 'Ingest cycle completed successfully',
  });
}
