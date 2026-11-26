import { ReturnBasis, FlowType, EventStage } from './types';

export class DefinitionMismatchError extends Error {
  constructor(category: string, valueA: string, valueB: string) {
    super(
      `[DEFINITION_INVARIANT_VIOLATION]: Cannot combine or compare incompatible financial definitions under '${category}': '${valueA}' vs '${valueB}'. Invariant §11 requires strict category segregation.`
    );
    this.name = 'DefinitionMismatchError';
  }
}

/**
 * MANDATORY INVARIANT (§11):
 * - Price Return cannot be combined with Total Return (dividend reinvestment differs).
 * - Gross Flows cannot be combined with Net Flows (liquidations omitted in gross).
 * - Announced, Priced, and Settled issuance events cannot be aggregated.
 */
export function assertSameReturnBasis(a: ReturnBasis, b: ReturnBasis): void {
  if (a !== b) {
    throw new DefinitionMismatchError('ReturnBasis', a, b);
  }
}

export function assertSameFlowType(a: FlowType, b: FlowType): void {
  if (a !== b) {
    throw new DefinitionMismatchError('FlowType', a, b);
  }
}

export function assertSameEventStage(a: EventStage, b: EventStage): void {
  if (a !== b) {
    throw new DefinitionMismatchError('EventStage', a, b);
  }
}
