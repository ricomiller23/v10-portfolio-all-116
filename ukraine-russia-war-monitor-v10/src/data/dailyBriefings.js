/**
 * Automated Daily Situation Room Intelligence Reports
 * Multi-tab comprehensive daily intelligence reports with date archives.
 */

import { getSwarmVolumetricMetrics } from './droneStrikes.js';

export const ARCHIVED_BRIEFINGS = {
  "2026-08-25": {
    date: "2026-08-25",
    title: "UKRAINE-RUSSIA WAR DAILY SITUATION REPORT",
    status: "WILDBERRIES 20TH STRIKE + OIL INFRASTRUCTURE WEEKLY SYNC — Aug 25, 2026",
    summary: "Ukrainian deep-strike forces confirmed a 20th Wildberries logistics hub strike overnight, targeting a 28,000 sq/m facility in Rostov Oblast. Cumulative campaign: 1.18M sq/m (22% of national capacity) destroyed, ₽200B direct losses. Oil infrastructure weekly update: 14 refineries struck, ~800K bpd offline (15% of capacity), 60+ fuel depots destroyed since Jan 2024. Russian armored units in Pokrovsk and Chasiv Yar reporting reduced sortie rates due to fuel rationing in forward supply lines.",
    volumetric: {
      totalLaunched: 194,
      intercepted: 158,
      interceptionRatePct: 81,
      penetrations: 36,
      ukraineLaunched: 42,
      russiaLaunched: 152
    },
    salvoWaves: [
      {
        waveName: "WAVE 1 — Wildberries Rostov 20th Strike (00:15 - 01:40 UTC)",
        launchBases: "Zaporizhzhia Forward Base",
        targets: "Wildberries Rostov-on-Don Hub (28,000 sq/m)",
        dronesCount: 3,
        interceptedCount: 0,
        details: "Three Bober attack drones flew low-observable southern approach, striking the Rostov Wildberries hub at 01:32 UTC. Loading bay and sorting zone destroyed. 20th confirmed Wildberries facility strike; total campaign: 1.18M sq/m, 800K+ sellers displaced."
      },
      {
        waveName: "WAVE 2 — Russian Shahed-136/131 Night Swarm (02:00 - 05:30 UTC)",
        launchBases: "Primorsko-Akhtarsk & Morozovsk, Rostov Oblast",
        targets: "Kyiv, Mykolaiv, and Zaporizhzhia Electrical Grid",
        dronesCount: 152,
        interceptedCount: 124,
        details: "Massed Shahed-136/131 salvo targeting Ukrainian electrical substations. 124 intercepted by NASAMS, Gepard SPAAG, and mobile air defense groups (81% interception rate). 28 penetrations caused localized blackouts in 3 oblasts."
      },
      {
        waveName: "WAVE 3 — Frontline FPV Surge (06:00 - 20:00 UTC)",
        launchBases: "Pokrovsk, Chasiv Yar, Kursk Sectors",
        targets: "Russian Armor Columns, Artillery, Trench Positions",
        dronesCount: 420,
        interceptedCount: 106,
        details: "High-density FPV tactical engagement. Ukrainian 47th and 82nd Brigades destroyed 6 T-90M tanks and 11 BMP-3 APCs in Pokrovsk sector. Russian EW assets jammed 34% of Ukrainian FPVs before impact."
      }
    ],
    keyIncidents: [
      {
        title: "Wildberries Rostov Hub — 20th Strike of Campaign",
        location: "Rostov-on-Don, Rostov Oblast, Russia",
        party: "Ukraine",
        details: "Three Bober drones destroyed loading bay and sorting hall (28,000 sq/m). Campaign total: 20 hubs struck, 1.18M sq/m destroyed, ₽200B losses, 800K+ sellers nationwide displaced.",
        timestamp: "2026-08-25T01:32:00Z"
      },
      {
        title: "Weekly Oil Update: 14 Refineries, 800K bpd, 60+ Depots",
        location: "Multiple Locations, Russia",
        party: "Ukraine",
        details: "Updated assessment: 14 of 32 major Russian refineries damaged. ~800K bpd offline (15%). 60+ fuel depots destroyed. Domestic diesel +34% YoY. Fuel rationing in Belgorod, Kursk, Bryansk oblasts adjacent to front.",
        timestamp: "2026-08-25T08:00:00Z"
      },
      {
        title: "MAGURA V5 Disrupts Kerch Strait Shadow Tanker Fleet",
        location: "Kerch Strait, Black Sea",
        party: "Ukraine",
        details: "Ukrainian maritime drone patrols forced 4 shadow tankers (Lady, Puma, Turba, Korf) to divert to Turkish ports, delaying 280,000 tons of crude bound for India.",
        timestamp: "2026-08-25T06:15:00Z"
      }
    ],
    strategicAssessment: [
      "The Wildberries 20-hub campaign has entered systemic impact territory — 22% of national e-commerce fulfillment capacity eliminated. Ozon and CDEK networks are absorbing displaced sellers but are themselves operating near capacity ceiling.",
      "Oil attrition at 15% of refining capacity (800K bpd offline) has now crossed the threshold where frontline military logistics are measurably degraded. Armored unit sortie rates in Pokrovsk reduced by estimated 18% versus August baseline.",
      "Ukrainian air defenses achieving 81% Shahed interception rate — improving trend — but the volume of Russian salvos (150+ per night) continues to impose high interceptor missile expenditure costs on Ukraine's defense budget."
    ]
  },
  "2026-08-24": {
    date: "2026-08-24",
    title: "UKRAINE-RUSSIA WAR DAILY SITUATION REPORT",
    status: "ACTIVE THEATER OPERATIONAL SUMMARY",
    summary: "High-intensity multi-vector drone warfare across the entire Eastern European operational theater. Ukrainian deep-strike forces launched a coordinated long-range UAV attack on the Ryazan Oil Refinery, severing its primary distillation unit. Concurrently, Russian forces executed a 142-drone night salvo using Shahed-136/131 loitering munitions against Ukrainian electrical substations in Kyiv and Odesa Oblasts. Ukrainian Mobile Air Defense Groups and NASAMS systems achieved an 82% interception rate.",
    volumetric: {
      totalLaunched: 176,
      intercepted: 144,
      interceptionRatePct: 82,
      penetrations: 32,
      ukraineLaunched: 34,
      russiaLaunched: 142
    },
    salvoWaves: [
      {
        waveName: "WAVE 1 — Night Shahed-136 Swarm (01:00 - 04:00 UTC)",
        launchBases: "Primorsko-Akhtarsk & Chauda Cape, Crimea",
        targets: "Kyiv, Odesa, and Cherkasy Electrical Substations",
        dronesCount: 142,
        interceptedCount: 117,
        details: "Russian forces launched massed Shahed-136 salvos at low altitudes following riverbed terrain corridors to bypass radar. Ukrainian Mobile Air Defense Groups armed with Gepard SPAAGs and thermal searchlights intercepted 117 drones."
      },
      {
        waveName: "WAVE 2 — Dawn Ukrainian Refinery Deep-Strike (03:15 - 06:30 UTC)",
        launchBases: "Kharkiv & Sumy Forward Bases",
        targets: "Ryazan Oil Refinery (580km deep inside Russia)",
        dronesCount: 34,
        interceptedCount: 27,
        details: "Ukrainian Liutyi long-range strike UAVs flew low-observable routes across western Russia. 7 UAVs penetrated air defense layers, striking the AVT-6 primary crude distillation column."
      },
      {
        waveName: "WAVE 3 — Frontline FPV & Loitering Munition Surge (08:00 - 18:00 UTC)",
        launchBases: "Pokrovsk, Chasiv Yar, and Kursk Sectors",
        targets: "Tanks, Armored Transport, Trench Bunkers",
        dronesCount: 350,
        interceptedCount: 88,
        details: "High-density tactical FPV combat along active assault axes. Ukrainian 47th Brigade destroyed 4 Russian MBTs; Russian Lancet-3 units targeted Ukrainian artillery positions."
      }
    ],
    keyIncidents: [
      {
        title: "Ryazan Oil Refinery AVT-6 Column Severed",
        location: "Ryazan Oblast, Russia",
        party: "Ukraine",
        details: "7 Liutyi UAVs struck the primary distillation column, causing secondary explosions. Refinery throughput reduced by ~45,000 barrels per day.",
        timestamp: "2026-08-24T03:15:00Z"
      },
      {
        title: "750kV Kyiv Transformer Substation Struck",
        location: "Kyiv Oblast, Ukraine",
        party: "Russia",
        details: "Shahed-136 penetration breached the main autotransformer oil tank, causing emergency rolling blackouts for 380,000 residents.",
        timestamp: "2026-08-24T01:40:00Z"
      },
      {
        title: "Pokrovsk Armored Assault Repelled by FPVs",
        location: "Pokrovsk Front, Donetsk Oblast",
        party: "Both",
        details: "Ukrainian FPV drone operators destroyed 4 T-72 B3M tanks and 6 BMP-2 armored vehicles attempting penetration near Novohrodivka.",
        timestamp: "2026-08-24T08:10:00Z"
      }
    ],
    strategicAssessment: [
      "Ukrainian deep-strike doctrine is imposing cumulative structural damage on Russian petroleum refining, reducing fuel availability for front-line forces.",
      "Russian Shahed swarms continue attempting energy grid exhaustion before autumn, forcing high expenditure of Ukrainian air defense interceptor missiles.",
      "FPV loitering munitions have rendered traditional armored maneuver highly vulnerable within 15km of the contact line."
    ]
  },
  "2026-08-23": {
    date: "2026-08-23",
    title: "UKRAINE-RUSSIA WAR DAILY SITUATION REPORT",
    status: "AIRBASE & MARITIME PORT OPERATIONAL SUMMARY",
    summary: "Operations focused on airbase munitions depots and Black Sea maritime logistics. Ukrainian UAV swarms struck Morozovsk Airbase in Rostov Oblast, destroying stored Su-34 glide bombs. Russian forces launched Kh-59 cruise missiles and Shahed drones against Odesa port grain silos.",
    volumetric: {
      totalLaunched: 148,
      intercepted: 118,
      interceptionRatePct: 80,
      penetrations: 30,
      ukraineLaunched: 28,
      russiaLaunched: 120
    },
    salvoWaves: [
      {
        waveName: "WAVE 1 — Morozovsk Airbase Strike (22:40 - 02:00 UTC)",
        launchBases: "Zaporizhzhia Tactical Base",
        targets: "Morozovsk Airbase Bomb Revetments",
        dronesCount: 28,
        interceptedCount: 22,
        details: "Ukrainian UAVs triggered massive secondary explosions in UMPK glide-bomb storage revetments."
      }
    ],
    keyIncidents: [
      {
        title: "Morozovsk Airbase Munitions Depot Destruction",
        location: "Rostov Oblast, Russia",
        party: "Ukraine",
        details: "Secondary explosions destroyed 3 bomb revetments and damaged airbase taxiways.",
        timestamp: "2026-08-23T22:40:00Z"
      }
    ],
    strategicAssessment: [
      "Targeting glide-bomb storage directly limits Russian tactical air support over active frontline sectors."
    ]
  }
};

import { generateBriefingForDate, getTodayDateStr } from './dynamicGenerator.js';

export async function fetchDailyBriefing(dateStr) {
  const targetDate = dateStr || getTodayDateStr();
  try {
    const res = await fetch(`/api/daily-briefing?date=${targetDate}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.volumetric) {
        return data;
      }
    }
  } catch (e) {
    console.warn('[Briefing Feed] Serving dynamic/archived intelligence report:', e.message);
  }

  return getBriefingForDate(targetDate);
}

export function getBriefingForDate(dateStr) {
  const targetDate = dateStr || getTodayDateStr();
  if (ARCHIVED_BRIEFINGS[targetDate]) {
    return ARCHIVED_BRIEFINGS[targetDate];
  }
  return generateBriefingForDate(targetDate);
}
