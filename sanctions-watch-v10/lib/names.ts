export class LegalMismatchError extends Error {
  constructor(message: string) {
    super(`[SANCTIONS.WATCH LEGAL VIOLATION] ${message}`);
    this.name = "LegalMismatchError";
  }
}

/**
 * TRAP 2 & 6 GUARD: Records are NOT people.
 * Summing designation records across authorities and describing them as "sanctioned people" throws!
 */
export function assertNoCrossAuthoritySum(authorities: string[]): void {
  if (new Set(authorities).size > 1) {
    throw new LegalMismatchError(
      "Direct summation across different authority designation records to produce a 'total people sanctioned' figure is legally and statistically prohibited. One entity frequently holds multiple designations across OFAC, EU, UK, and UN lists."
    );
  }
}

/**
 * TRAP 3 GUARD: No automated merging across distinct authorities.
 * Merging entities requires an explicit, audited human clearance record.
 */
export function assertNoAutoMerge(entityAId: string, entityBId: string, hasExplicitClearance = false): void {
  if (!hasExplicitClearance && entityAId !== entityBId) {
    throw new LegalMismatchError(
      "Automated cross-authority entity merging based on string/transliteration similarity is prohibited. Candidate links must be placed in review queue with full evidentiary provenance."
    );
  }
}
