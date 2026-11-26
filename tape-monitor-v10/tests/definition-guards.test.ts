import { describe, it, expect } from 'vitest';
import {
  assertSameReturnBasis,
  assertSameFlowType,
  assertSameEventStage,
  DefinitionMismatchError
} from '../lib/definitions';
import {
  GLOBAL_TAPE_METRICS,
  EQUITIES,
  FIXED_INCOME,
  CAPITAL_ISSUANCE
} from '../lib/tape-data';

describe('TAPE Monitor: Invariant & Definition Guard Tests', () => {
  it('strictly blocks combining Price Return with Total Return', () => {
    expect(() => assertSameReturnBasis('PRICE_RETURN', 'TOTAL_RETURN')).toThrow(
      DefinitionMismatchError
    );
    expect(() => assertSameReturnBasis('PRICE_RETURN', 'PRICE_RETURN')).not.toThrow();
  });

  it('strictly blocks combining Gross Flows with Net Flows', () => {
    expect(() => assertSameFlowType('GROSS_FLOW', 'NET_FLOW')).toThrow(
      DefinitionMismatchError
    );
    expect(() => assertSameFlowType('NET_FLOW', 'NET_FLOW')).not.toThrow();
  });

  it('strictly blocks combining Announced, Priced, and Settled stages', () => {
    expect(() => assertSameEventStage('ANNOUNCED', 'PRICED')).toThrow(
      DefinitionMismatchError
    );
    expect(() => assertSameEventStage('PRICED', 'SETTLED')).toThrow(
      DefinitionMismatchError
    );
    expect(() => assertSameEventStage('SETTLED', 'SETTLED')).not.toThrow();
  });

  it('verifies S&P 500 close anchor at 7,747.71 with 27 record closes', () => {
    expect(GLOBAL_TAPE_METRICS.sp500ClosePrice).toBe(7747.71);
    expect(GLOBAL_TAPE_METRICS.sp500RecordCloses2026).toBe(27);
  });

  it('verifies US 10-Year Treasury yield touched 5.00% ceiling', () => {
    expect(GLOBAL_TAPE_METRICS.us10YearPeakPercent).toBe(5.00);
    const tenYear = FIXED_INCOME.find(f => f.id === 'us-treasury-10y');
    expect(tenYear).toBeDefined();
    if (tenYear) {
      expect(tenYear.peakYield2026).toBe(5.00);
    }
  });

  it('verifies SIFMA corporate debt issuance anchor at $1,899.8B (+29.8% YoY)', () => {
    expect(GLOBAL_TAPE_METRICS.sifmaYtdCorporateBondIssuanceBillionUsd).toBe(1899.8);
    expect(GLOBAL_TAPE_METRICS.sifmaYoyIssuanceGrowthPercent).toBe(29.8);
  });
});
