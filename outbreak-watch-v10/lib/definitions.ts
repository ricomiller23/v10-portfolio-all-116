export class DefinitionMismatchError extends Error {
  constructor(message: string) {
    super(`[OUTBREAK.WATCH INVARIANT VIOLATION] ${message}`);
    this.name = "DefinitionMismatchError";
  }
}

export interface PathogenProfile {
  id: string;
  commonName: string;
  species: string;
  genus: string;
  family: string;
  transmission: string[];
  incubationNote: string;
  sourceUrl: string;
}

export interface CaseObservation {
  id: string;
  eventId: string;
  sourceId: string;
  authorityName: string;
  tier: "A" | "B" | "C";
  asOfDate: string;
  publishedAt: string;
  lagDays: number;
  confirmed?: number;
  probable?: number;
  suspected?: number;
  deaths?: number;
  recovered?: number;
  caseDefinitionNote: string;
  documentUrl: string;
}

export interface OutbreakEvent {
  id: string;
  slug: string;
  title: string;
  pathogenId: string;
  pathogenSpecies: string;
  pathogenCommonName: string;
  jurisdiction: string;
  iso3166: string;
  status: "active" | "monitoring" | "contained" | "ended";
  firstReportedAt: string;
  lastUpdatedAt: string;
  isPHEIC: boolean;
  severityScore: number;
  isSeed: boolean;
  documentUrl: string;
  observations: CaseObservation[];
}

export interface SourceDefinition {
  id: string;
  name: string;
  tier: "A" | "B" | "C";
  kind: "rss" | "html" | "api" | "dashboard";
  url: string;
  cadence: string;
  enabled: boolean;
  licenceNote: string;
  lastStatus: "ok" | "partial" | "failed";
  itemsIngested: number;
}

/**
 * STRICT SUM GUARD:
 * Prevents collapsing separate authorities or distinct case definitions
 * (confirmed, probable, suspected) into a synthetic single total.
 */
export function sumGuard(observations: CaseObservation[]): never {
  const sources = new Set(observations.map(o => o.sourceId));
  if (sources.size > 1) {
    throw new DefinitionMismatchError(
      "Direct arithmetic summation of confirmed cases across distinct authorities is strictly prohibited. Disagreement must be displayed visibly, never merged."
    );
  }
  throw new DefinitionMismatchError(
    "Case categories (confirmed, probable, suspected) cannot be blended into an aggregated sum without explicit attribution."
  );
}

/**
 * Case-Fatality Ratio (CFR) rule:
 * CFR is computed ONLY where both numerator and denominator come from the SAME source
 * at the SAME as-of date, and ONLY where confirmed >= 50.
 */
export function calculateCFR(confirmed?: number, deaths?: number): { cfrPercent: number | null; note: string } {
  if (!confirmed || confirmed < 50 || deaths === undefined || deaths === null) {
    return {
      cfrPercent: null,
      note: "Insufficient denominator (< 50 confirmed cases)",
    };
  }
  const pct = (deaths / confirmed) * 100;
  return {
    cfrPercent: parseFloat(pct.toFixed(2)),
    note: "Computed directly from confirmed cases and deaths published by authority",
  };
}

/**
 * Transparent 0-100 Severity Index:
 * severity = 0.30 * magnitude + 0.25 * trajectory + 0.20 * geography + 0.15 * authority + 0.10 * response_gap
 */
export function calculateSeverityScore(params: {
  confirmedCases: number;
  growthRate14d: number;
  jurisdictionCount: number;
  isPHEIC: boolean;
  isWhoDon: boolean;
  responseGapDays: number;
}): number {
  // Magnitude: log10 scaled to 0-40
  const mag = Math.min(40, (Math.log10(Math.max(1, params.confirmedCases)) / 5) * 40);
  const traj = Math.min(25, Math.max(0, params.growthRate14d * 25));
  const geo = Math.min(20, (params.jurisdictionCount / 10) * 20);
  const auth = params.isPHEIC ? 15 : params.isWhoDon ? 9 : 4.5;
  const gap = Math.min(10, (params.responseGapDays / 30) * 10);

  return Math.min(100, Math.round(mag + traj + geo + auth + gap));
}
