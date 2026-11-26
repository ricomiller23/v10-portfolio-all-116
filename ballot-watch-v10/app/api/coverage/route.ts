import { NextResponse } from 'next/server';
import { buildCoverageReport } from '@/lib/coverage';
import { STATE_MATRIX, getMatrixTotals } from '@/lib/state-coverage-matrix';

export async function GET() {
  const report = buildCoverageReport();
  const totals = getMatrixTotals();

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    truthInAdvertisingStandard: {
      countyBenchmark: totals.censusCountiesTotal,
      countiesCovered: totals.countiesCovered,
      claimsEveryRace: false,
    },
    tierSummary: report.tiers,
    matrixTotals: totals,
    stateMatrix: STATE_MATRIX,
  });
}
