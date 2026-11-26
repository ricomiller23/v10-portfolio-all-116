export interface WeaponInfo {
  name: string;
  category: "drone" | "cruise_missile" | "ballistic_missile" | "hypersonic" | "air_defense" | "artillery";
  origin: "russia" | "ukraine" | "western" | "iran";
  aliases: string[];
}

export const WEAPON_REGISTRY: WeaponInfo[] = [
  { name: "Shahed-136 / Geran-2", category: "drone", origin: "iran", aliases: ["shahed", "geran", "geran-2", "shahed-136", "one-way attack drone"] },
  { name: "Shahed-131 / Geran-1", category: "drone", origin: "iran", aliases: ["geran-1", "shahed-131"] },
  { name: "Shahed-238 (Jet)", category: "drone", origin: "iran", aliases: ["shahed-238", "jet-powered drone", "turbojet drone"] },
  { name: "Iskander-M (Ballistic)", category: "ballistic_missile", origin: "russia", aliases: ["iskander", "iskander-m", "ballistic missile"] },
  { name: "Iskander-K (Cruise)", category: "cruise_missile", origin: "russia", aliases: ["iskander-k"] },
  { name: "Kh-101 / Kh-555", category: "cruise_missile", origin: "russia", aliases: ["kh-101", "kh-555", "air-launched cruise missile", "alcm"] },
  { name: "Kh-59 / Kh-69", category: "cruise_missile", origin: "russia", aliases: ["kh-59", "kh-69", "guided air missile"] },
  { name: "Kalibr", category: "cruise_missile", origin: "russia", aliases: ["kalibr", "sea-launched cruise missile"] },
  { name: "Kh-47M2 Kinzhal", category: "hypersonic", origin: "russia", aliases: ["kinzhal", "aeroballistic"] },
  { name: "3M22 Zircon", category: "hypersonic", origin: "russia", aliases: ["zircon", "tsirkon"] },
  { name: "S-300 / S-400 (Surface Attack)", category: "ballistic_missile", origin: "russia", aliases: ["s-300", "s-400"] },
  { name: "Liutyi (Long-Range Drone)", category: "drone", origin: "ukraine", aliases: ["liutyi", "lyutyi", "ukrainian deep-strike drone"] },
  { name: "Bober (Beaver)", category: "drone", origin: "ukraine", aliases: ["bober", "beaver"] },
  { name: "FP-1 Drone", category: "drone", origin: "ukraine", aliases: ["fp-1"] },
  { name: "R-360 Neptune", category: "cruise_missile", origin: "ukraine", aliases: ["neptune", "r-360"] },
  { name: "ATACMS", category: "ballistic_missile", origin: "western", aliases: ["atacms"] },
  { name: "Storm Shadow / SCALP-EG", category: "cruise_missile", origin: "western", aliases: ["storm shadow", "scalp", "scalp-eg"] },
  { name: "HIMARS / GMLRS", category: "artillery", origin: "western", aliases: ["himars", "gmlrs"] }
];

export function extractWeapons(text: string): string[] {
  const found: string[] = [];
  const lower = text.toLowerCase();
  for (const w of WEAPON_REGISTRY) {
    if (w.aliases.some(a => lower.includes(a))) {
      found.push(w.name);
    }
  }
  return found;
}
