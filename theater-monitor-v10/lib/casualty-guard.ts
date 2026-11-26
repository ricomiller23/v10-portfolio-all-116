import { CasualtyClaim } from './types';

export class InvariantViolationError extends Error {
  constructor(message: string) {
    super(`[CASUALTY_INVARIANT_VIOLATION]: ${message}`);
    this.name = 'InvariantViolationError';
  }
}

/**
 * MANDATORY INVARIANT (§11):
 * Casualty figures are NEVER averaged across sources.
 * Conflicting claims must be displayed side-by-side with explicit source attribution.
 * Computing an arithmetic mean or synthetic midpoint is strictly forbidden.
 */
export function assertNoAveraging(attemptedAverage: any): void {
  if (attemptedAverage !== undefined && attemptedAverage !== null) {
    throw new InvariantViolationError(
      'Casualty figures must never be averaged across differing methodologies or reporting bodies.'
    );
  }
}

export interface EmpiricalBounds {
  minBound: number;
  maxBound: number;
  reportingSources: string[];
  spreadText: string;
}

export function computeEmpiricalBounds(claims: CasualtyClaim[]): EmpiricalBounds {
  if (!claims || claims.length === 0) {
    return { minBound: 0, maxBound: 0, reportingSources: [], spreadText: 'No data' };
  }

  let min = Infinity;
  let max = -Infinity;
  const sources: string[] = [];

  for (const c of claims) {
    sources.push(c.source);
    if (c.minEstimate !== undefined && c.minEstimate < min) min = c.minEstimate;
    if (c.maxEstimate !== undefined && c.maxEstimate > max) max = c.maxEstimate;
    if (c.minEstimate !== undefined && c.maxEstimate === undefined && c.minEstimate > max) {
      max = c.minEstimate;
    }
  }

  if (min === Infinity) min = 0;
  if (max === -Infinity) max = 0;

  return {
    minBound: min,
    maxBound: max,
    reportingSources: sources,
    spreadText: `${min.toLocaleString()} — ${max.toLocaleString()} (Disputed spread across ${sources.length} sources)`,
  };
}

export function formatAttributedClaims(claims: CasualtyClaim[]): { source: string; figure: string; note: string }[] {
  return claims.map(claim => ({
    source: claim.source,
    figure: claim.figureText,
    note: claim.methodologyNote,
  }));
}
