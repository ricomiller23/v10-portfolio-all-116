import { describe, it, expect } from "vitest";
import { assertNoCrossAuthoritySum, assertNoAutoMerge, LegalMismatchError } from "../lib/names";
import { LEGAL_EFFECT_REGISTRY } from "../lib/legal-effects";
import { FALLBACK_ENTITIES } from "../lib/fallback-data";

describe("SANCTIONS.WATCH — Legal Invariant & Guard Tests", () => {
  it("strictly blocks summing designation records across distinct authorities as 'people'", () => {
    expect(() => assertNoCrossAuthoritySum(["OFAC", "EU", "UK_OFSI"])).toThrow(LegalMismatchError);
  });

  it("strictly prohibits automated cross-authority merging without clearance", () => {
    expect(() => assertNoAutoMerge("ent-polar-marine-logistics", "ent-vessel-ocean-drifter", false)).toThrow(
      LegalMismatchError
    );
    expect(() => assertNoAutoMerge("ent-1", "ent-1", false)).not.toThrow();
  });

  it("verifies all major lists resolve statutory legal effect summaries", () => {
    expect(LEGAL_EFFECT_REGISTRY["ofac-sdn"].summary).toContain("Blocks all property");
    expect(LEGAL_EFFECT_REGISTRY["bis-entity-list"].summary).toContain("export, re-export");
    expect(LEGAL_EFFECT_REGISTRY["uk-ofsi"].summary).toContain("asset freezes");
  });
});
