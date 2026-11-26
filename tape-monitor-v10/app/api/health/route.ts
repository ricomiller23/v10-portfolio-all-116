import { NextResponse } from 'next/server';
import { EQUITIES, FIXED_INCOME, CAPITAL_ISSUANCE } from '@/lib/tape-data';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'tape-monitor',
    equitiesMonitored: EQUITIES.length,
    fixedIncomeBenchmarks: FIXED_INCOME.length,
    issuanceSeries: CAPITAL_ISSUANCE.length,
    activeConnectors: [
      'SIFMA-Research-Corporate-Debt',
      'SPDJI-Direct-Index-Feeds',
      'Nasdaq-Global-Indexes-API',
      'US-Treasury-Daily-Par-Yield-Curve',
      'Cboe-Global-Markets-TNX',
      'Deutsche-Bundesbank-Securities-DB',
      'LSEG-FTSE-Russell-Tickers'
    ],
    definitionContract: 'STRICT_BASIS_SEGREGATION_ENFORCED',
  });
}
