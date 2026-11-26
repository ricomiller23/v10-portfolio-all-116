import otcUniverse from './otc-universe.json';

export type OtcTier = "OTCQX" | "OTCQB" | "Pink Current" | "Pink Limited" | "Pink No Information" | "Pink" | "Other";

const { cikToData, nameToTier } = otcUniverse as { 
  cikToData: Record<string, { ticker: string, tier: string }>,
  nameToTier: Record<string, string>
};

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getOtcData(cik: string, name?: string): { ticker: string, tier: string } | null {
  const paddedCik = cik.padStart(10, '0');
  
  // 1. Try CIK mapping
  if (cikToData[paddedCik]) {
    return cikToData[paddedCik];
  }
  
  // 2. Try Name mapping as fallback
  if (name) {
    const normalizedName = normalize(name);
    if (nameToTier[normalizedName]) {
      return {
        ticker: "", // Ticker is not easily available from nameToTier map without extra work
        tier: nameToTier[normalizedName]
      };
    }
  }
  
  return null;
}

export function isAllowedTier(cik: string, name?: string): boolean {
  const data = getOtcData(cik, name);
  if (!data) return false;
  
  const tier = data.tier.toUpperCase();
  // Allowed: OTCQX, OTCQB, and any Pink (Pink Current, Pink Limited, Pink No Information)
  return (
    tier.includes("OTCQX") || 
    tier.includes("OTCQB") || 
    tier.includes("PINK")
  );
}

export function mapToMarketTier(otcTier: string): unknown {
  const t = otcTier.toUpperCase();
  if (t.includes("OTCQX")) return "OTCQX";
  if (t.includes("OTCQB")) return "OTCQB";
  if (t.includes("PINK CURRENT") || t === "PINK") return "PINK_CURRENT";
  if (t.includes("PINK LIMITED")) return "PINK_LIMITED";
  if (t.includes("PINK NO INFO")) return "PINK_NO_INFO";
  return "OTHER";
}
