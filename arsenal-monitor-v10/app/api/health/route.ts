import { NextResponse } from 'next/server';
import { MILITARY_EXPENDITURES, ARMS_TRANSFERS } from '@/lib/arsenal-data';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'arsenal-monitor',
    expendituresMonitored: MILITARY_EXPENDITURES.length,
    transfersTracked: ARMS_TRANSFERS.length,
    activeConnectors: [
      'SIPRI-Milex-Database-v2026',
      'SIPRI-Arms-Transfers-TIV',
      'DSCA-Section-36b-Arms-Export-Control',
      'US-DoD-Comptroller-Greenbook',
      'EDA-European-Defence-Agency-Data',
      'IISS-Military-Balance-Feeds',
      'NATO-Defence-Expenditure-Statistical-Release'
    ],
    unitTypingContract: 'STRICT_FOUR_UNIT_DISJOINT_ENFORCED',
  });
}
