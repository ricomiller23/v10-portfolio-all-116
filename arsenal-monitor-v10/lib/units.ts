import { UnitType } from './types';

export class UnitMismatchError extends Error {
  constructor(unitA: string, unitB: string) {
    super(
      `[UNIT_INVARIANT_VIOLATION]: Cannot aggregate or compare incompatible unit systems: '${unitA}' and '${unitB}'. SIPRI TIV, DSCA Authorised Value, Financial Cost, and Physical Quantities are mathematically disjoint.`
    );
    this.name = 'UnitMismatchError';
  }
}

/**
 * MANDATORY INVARIANT (§11):
 * Units across defence data are mathematically non-interchangeable.
 * - 'money': Actual financial spending / contract payments.
 * - 'tiv': SIPRI Trend-Indicator Values (index of military capability volume, NOT dollars).
 * - 'authorised_value': DSCA Congressional ceiling caps (not executed revenue).
 * - 'quantity': Physical weapon counts.
 */
export function assertComparable(unitA: UnitType, unitB: UnitType): void {
  if (unitA !== unitB) {
    throw new UnitMismatchError(unitA, unitB);
  }
}

export function formatUnitValue(value: number, unit: UnitType): string {
  switch (unit) {
    case 'money':
      return `$${value.toLocaleString()} Million USD (Real Cost)`;
    case 'tiv':
      return `${value.toLocaleString()} SIPRI TIV (Trend-Indicator Value)`;
    case 'authorised_value':
      return `$${value.toLocaleString()} Million USD (DSCA Ceiling Cap)`;
    case 'quantity':
      return `${value.toLocaleString()} Units`;
    default:
      return `${value}`;
  }
}
