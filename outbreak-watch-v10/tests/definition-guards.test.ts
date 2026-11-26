import { describe, it, expect } from "vitest";
import { sumGuard, calculateCFR, calculateSeverityScore, DefinitionMismatchError } from "../lib/definitions";
import { resolvePathogenSpecies } from "../lib/taxonomy";
import { FALLBACK_OUTBREAK_EVENTS } from "../lib/fallback-data";

describe("OUTBREAK.WATCH — Invariant & Definition Guard Tests", () => {
  it("strictly throws when attempting to sum confirmed cases across multiple authorities", () => {
    const drcEvent = FALLBACK_OUTBREAK_EVENTS.find(e => e.id === "evt-drc-bundibugyo-2026")!;
    expect(() => sumGuard(drcEvent.observations)).toThrow(DefinitionMismatchError);
  });

  it("calculates CFR only when confirmed cases >= 50", () => {
    const valid = calculateCFR(6757, 3267);
    expect(valid.cfrPercent).toBe(48.35);

    const smallDenominator = calculateCFR(42, 5);
    expect(smallDenominator.cfrPercent).toBeNull();
    expect(smallDenominator.note).toContain("Insufficient denominator");
  });

  it("resolves pathogen species precision correctly", () => {
    const bundi = resolvePathogenSpecies("Bundibugyo");
    expect(bundi.species).toBe("Bundibugyo virus");
    expect(bundi.genus).toBe("Orthoebolavirus");

    const mpox = resolvePathogenSpecies("Mpox Clade 1b");
    expect(mpox.species).toBe("Monkeypox virus");
  });

  it("calculates transparent 0-100 severity index", () => {
    const score = calculateSeverityScore({
      confirmedCases: 6757,
      growthRate14d: 0.25,
      jurisdictionCount: 1,
      isPHEIC: false,
      isWhoDon: true,
      responseGapDays: 1
    });
    expect(score).toBeGreaterThan(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});
