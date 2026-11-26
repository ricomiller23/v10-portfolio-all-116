/**
 * Russian Macroeconomic Loss & Demographic Recruitment Intelligence Data Module
 * Last synced: 2026-08-25 08:00 EST
 * Sources: russian-oil-analysis.vercel.app & wildberries-analysis.vercel.app
 */

export const MACROECONOMIC_LOSS_SUMMARY = {
  syncDate: "2026-08-25",
  totalEstimatedLossUSD: "$32.6 Billion USD",
  petroleumRefiningLossUSD: "$30.0 Billion USD (14 refineries struck; ~800K bpd offline)",
  eCommerceLogisticsLossUSD: "$2.2 Billion USD (20+ Wildberries hubs; 1.18M sq/m destroyed)",
  navalFleetVesselsLossUSD: "$4.2 Billion USD",
  powerGridInfrastructureLossUSD: "$3.5 Billion USD",
  lngExportTerminalLossUSD: "$2.5 Billion USD",
  refineryCapacityOutageBpd: "~800,000 barrels/day (-15% total Russian refining capacity; 14 of 32 refineries struck)",
  wildberriesCapacityLost: "1.18M sq/m (~22% of 5.2M total capacity; 20+ hubs struck since Jul 18, 2026)",
  fuelDepotsDestroyed: "60+ military & civilian fuel depots struck since Jan 2024",
  portTerminalsHit: "3 Black Sea oil export terminals struck (Novorossiysk, Tuapse, Kavkaz)",
  keyTakeaways: [
    "Ukrainian UAV/missile strikes on 14 Russian oil refineries have taken ~800,000 bpd offline (15% of capacity), forcing Russia's first-ever gasoline export ban and causing fuel rationing in border oblasts adjacent to the front.",
    "The Wildberries logistics strike campaign has destroyed 20+ mega-hubs, eliminating 1.18M sq/m (22%) of Russia's largest e-commerce network. ₽200B ($2.2B USD) in direct losses; 800K+ sellers displaced, millions of orders cancelled.",
    "Combined oil + logistics infrastructure damage totals ~$32.6B USD — ~1.8% of Russia's annual GDP — placing sustained fiscal pressure on the wartime economy alongside $300B/year defense spending.",
    "60+ military fuel depots destroyed has created measurable logistics bottlenecks at forward bases; Russian armored units operating on reduced sortie rates in Pokrovsk and Chasiv Yar sectors.",
    "MAGURA V5 and Sea Baby maritime drone strikes destroyed 35% of Black Sea Fleet landing ships and disrupted 3 major oil export terminals — cutting Black Sea crude exports for 3–6 week periods each time."
  ]
};


export const MONTHLY_CASUALTIES_TIMELINE = [
  { month: "Jan 2026", killedEstimated: 11200, woundedEstimated: 24500, totalMonthly: 35700, keyTheater: "Pokrovsk & Chasiv Yar Assaults" },
  { month: "Feb 2026", killedEstimated: 12500, woundedEstimated: 26800, totalMonthly: 39300, keyTheater: "Avdiivka Flank & Kupyansk" },
  { month: "Mar 2026", killedEstimated: 10800, woundedEstimated: 23100, totalMonthly: 33900, keyTheater: "Robotyne Salient & Kherson" },
  { month: "Apr 2026", killedEstimated: 11900, woundedEstimated: 25400, totalMonthly: 37300, keyTheater: "Chasiv Yar Canal District" },
  { month: "May 2026", killedEstimated: 13400, woundedEstimated: 28900, totalMonthly: 42300, keyTheater: "Kharkiv Border Offensive" },
  { month: "Jun 2026", killedEstimated: 12800, woundedEstimated: 27200, totalMonthly: 40000, keyTheater: "Vovchansk & Pokrovsk Axes" },
  { month: "Jul 2026", killedEstimated: 14100, woundedEstimated: 30200, totalMonthly: 44300, keyTheater: "Pokrovsk Breakthrough Push" },
  { month: "Aug 2026", killedEstimated: 13800, woundedEstimated: 29500, totalMonthly: 43300, keyTheater: "Kursk Incursion & Pokrovsk" }
];

export const REGIONAL_RECRUITMENT_ORIGINS = [
  {
    region: "Republic of Buryatia (Siberia)",
    recruitsPer100k: 485,
    signingBonusRub: "1,900,000 RUB ($21,500 USD)",
    gdpPerCapitaUsd: "$4,200",
    disproportionateRatio: "4.8x higher than Moscow",
    primaryUnits: "11th Separate Guards Air Assault Brigade",
    notes: "High economic reliance on military sign-on bonuses due to lower regional employment opportunities."
  },
  {
    region: "Tuva Republic (Southern Siberia)",
    recruitsPer100k: 520,
    signingBonusRub: "1,850,000 RUB ($20,900 USD)",
    gdpPerCapitaUsd: "$3,800",
    disproportionateRatio: "5.2x higher than Moscow",
    primaryUnits: "55th Separate Motorized Rifle Brigade (Mountain)",
    notes: "Highest per-capita casualty rate among Russian federal subjects."
  },
  {
    region: "Republic of Bashkortostan (Volga)",
    recruitsPer100k: 390,
    signingBonusRub: "2,100,000 RUB ($23,800 USD)",
    gdpPerCapitaUsd: "$6,500",
    disproportionateRatio: "3.9x higher than Moscow",
    primaryUnits: "Bashkir Volunteer Battalions (Shaimuratov)",
    notes: "Heavy regional mobilization with high regional government cash top-ups."
  },
  {
    region: "Republic of Dagestan (North Caucasus)",
    recruitsPer100k: 360,
    signingBonusRub: "1,750,000 RUB ($19,800 USD)",
    gdpPerCapitaUsd: "$4,900",
    disproportionateRatio: "3.6x higher than Moscow",
    primaryUnits: "136th Separate Guards Motorized Rifle Brigade",
    notes: "Significant enlistment from rural mountainous districts."
  },
  {
    region: "Chechen Republic (North Caucasus)",
    recruitsPer100k: 310,
    signingBonusRub: "1,600,000 RUB ($18,100 USD)",
    gdpPerCapitaUsd: "$4,100",
    disproportionateRatio: "3.1x higher than Moscow",
    primaryUnits: "Akhmat Special Forces (Rosgvardia)",
    notes: "Deployed primarily for rear-area security, barrier troop roles, and PR operations."
  },
  {
    region: "Krasnodar Krai (Southern Russia)",
    recruitsPer100k: 240,
    signingBonusRub: "1,950,000 RUB ($22,000 USD)",
    gdpPerCapitaUsd: "$7,800",
    disproportionateRatio: "2.4x higher than Moscow",
    primaryUnits: "7th Guards Mountain Air Assault Division",
    notes: "Major Southern Military District recruitment hub."
  },
  {
    region: "Moscow City & Moscow Oblast",
    recruitsPer100k: 98,
    signingBonusRub: "2,300,000 RUB ($26,000 USD)",
    gdpPerCapitaUsd: "$22,500",
    disproportionateRatio: "1.0x (Baseline)",
    primaryUnits: "1st Guards Tank Army (Contractors)",
    notes: "Highest signing bonuses in Russia to attract voluntary enlistment without political backlash in capital."
  },
  {
    region: "St. Petersburg & Leningrad Oblast",
    recruitsPer100k: 115,
    signingBonusRub: "2,100,000 RUB ($23,800 USD)",
    gdpPerCapitaUsd: "$16,800",
    disproportionateRatio: "1.1x (Baseline)",
    primaryUnits: "Leningrad Military District Command",
    notes: "Low mobilization rate relative to population density."
  }
];
