import { describe, it, expect } from 'vitest';
import { assertComparable, UnitMismatchError } from '../lib/units';
import { GLOBAL_ARSENAL_METRICS, MILITARY_EXPENDITURES, ARMS_TRANSFERS } from '../lib/arsenal-data';

describe('ARSENAL Monitor: Unit Invariants & Data Integrity', () => {
  it('strictly throws UnitMismatchError when attempting to mix incompatible unit systems', () => {
    expect(() => assertComparable('tiv', 'money')).toThrow(UnitMismatchError);
    expect(() => assertComparable('authorised_value', 'money')).toThrow(
      'Cannot aggregate or compare incompatible unit systems'
    );
    expect(() => assertComparable('quantity', 'tiv')).toThrow(UnitMismatchError);
    expect(() => assertComparable('money', 'money')).not.toThrow();
    expect(() => assertComparable('tiv', 'tiv')).not.toThrow();
  });

  it('verifies SIPRI 2026 anchor metrics ($2,887B world military expenditure)', () => {
    expect(GLOBAL_ARSENAL_METRICS.worldMilitaryExpenditureBillionUsd).toBe(2887);
    expect(GLOBAL_ARSENAL_METRICS.realGrowthPercent).toBe(2.9);
    expect(GLOBAL_ARSENAL_METRICS.consecutiveGrowthYears).toBe(11);
    expect(GLOBAL_ARSENAL_METRICS.topSpenderCountry).toBe('United States');
  });

  it('mandates that all NOTIFIED DSCA records carry the explicit statutory disclosure', () => {
    const notifiedDsca = ARMS_TRANSFERS.filter(
      t => t.unitType === 'authorised_value' && t.notificationStatus === 'NOTIFIED'
    );
    expect(notifiedDsca.length).toBeGreaterThan(0);
    for (const t of notifiedDsca) {
      expect(t.dscaMandatoryLabel).toBe('Notified — not a concluded sale');
    }
  });

  it('verifies military expenditures have valid GDP shares and positive values', () => {
    expect(MILITARY_EXPENDITURES.length).toBeGreaterThanOrEqual(10);
    for (const exp of MILITARY_EXPENDITURES) {
      expect(exp.spendingCurrentBillionUsd).toBeGreaterThan(0);
      expect(exp.gdpSharePercent).toBeGreaterThan(0);
      expect(exp.sourceUrl).toMatch(/^https?:\/\//);
    }
  });
});
