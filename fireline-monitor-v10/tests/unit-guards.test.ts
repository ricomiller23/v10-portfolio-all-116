import { describe, it, expect } from "vitest";
import { toHectares, toAcres, sumRawUnits, UnitMismatchError } from "../lib/units";
import { assertHotspotsNotFires, assertAirQualityScale, DefinitionMismatchError } from "../lib/definitions";
import { FALLBACK_FIRES } from "../lib/fallback-data";

describe("FIRELINE — Unit & Definition Invariant Tests", () => {
  it("converts units with high precision (1 ha = 2.47105 acres)", () => {
    const ha = toHectares(2.47105, "acre");
    expect(Math.abs(ha - 1.0)).toBeLessThan(0.001);

    const acres = toAcres(toHectares(100, "ha"));
    expect(Math.abs(acres - 247.105)).toBeLessThan(0.01);
  });

  it("strictly blocks adding raw mixed units without conversion", () => {
    expect(() =>
      sumRawUnits([
        { value: 100, unit: "ha" },
        { value: 200, unit: "acre" }
      ])
    ).toThrow(UnitMismatchError);
  });

  it("strictly blocks combining satellite hotspots with named fires", () => {
    expect(() => assertHotspotsNotFires(14820, 38)).toThrow(DefinitionMismatchError);
  });

  it("strictly prevents blending incompatible air quality scales", () => {
    expect(() => assertAirQualityScale("us_epa_aqi", "eu_eaqi")).toThrow(DefinitionMismatchError);
    expect(() => assertAirQualityScale("us_epa_aqi", "us_epa_aqi")).not.toThrow();
  });

  it("verifies provisional flag on active fire revisions", () => {
    const activeFire = FALLBACK_FIRES.find(f => f.status === "active")!;
    expect(activeFire.revisions[0].isProvisional).toBe(true);
  });
});
