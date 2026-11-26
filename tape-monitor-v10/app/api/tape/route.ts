import { NextResponse } from 'next/server';
import { GLOBAL_TAPE_METRICS, EQUITIES, FIXED_INCOME, CAPITAL_ISSUANCE } from '@/lib/tape-data';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    timestamp: new Date().toISOString(),
    metrics: GLOBAL_TAPE_METRICS,
    equities: EQUITIES,
    fixedIncome: FIXED_INCOME,
    capitalIssuance: CAPITAL_ISSUANCE,
  });
}
