export class UnitMismatchError extends Error {
  constructor(message: string) {
    super(`[FIRELINE UNIT INVARIANT VIOLATION] ${message}`);
    this.name = "UnitMismatchError";
  }
}

export type Hectares = number & { readonly __unit: "ha" };
export type Acres = number & { readonly __unit: "acre" };
export type Km2 = number & { readonly __unit: "km2" };

// Conversion constant: 1 hectare = 2.47105 acres => 1 acre = 0.404686 hectares
export const ACRE_TO_HECTARE = 1 / 2.47105;
export const KM2_TO_HECTARE = 100;

export function toHectares(value: number, unit: "ha" | "acre" | "km2"): Hectares {
  if (unit === "ha") return value as Hectares;
  if (unit === "acre") return (value * ACRE_TO_HECTARE) as Hectares;
  if (unit === "km2") return (value * KM2_TO_HECTARE) as Hectares;
  throw new UnitMismatchError(`Unrecognized area unit: ${unit}`);
}

export function toAcres(hectares: Hectares): Acres {
  return (hectares * 2.47105) as Acres;
}

/**
 * Strict Unit Guard:
 * Adding raw area numbers with mismatched units without canonical conversion throws!
 */
export function sumRawUnits(items: { value: number; unit: string }[]): never {
  const units = new Set(items.map(i => i.unit));
  if (units.size > 1) {
    throw new UnitMismatchError(
      `Attempted arithmetic sum on mixed units: [${Array.from(units).join(", ")}]. You must convert all terms to canonical Hectares before summation.`
    );
  }
  throw new UnitMismatchError("Unit verification required.");
}

export function sumHectares(values: Hectares[]): Hectares {
  const sum = values.reduce((acc, curr) => acc + curr, 0);
  return sum as Hectares;
}
