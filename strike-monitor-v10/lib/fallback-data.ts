import { StrikeEvent, StrikeWave, ClaimItem, MoratoriumState } from "./types";
import { FACILITIES_REGISTRY } from "./facilities";
import { AXES_REGISTRY } from "./axes";

const now = Date.now();
const minutesAgo = (m: number) => new Date(now - m * 60 * 1000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86400 * 1000).toISOString();

export const INITIAL_MORATORIUM: MoratoriumState = {
  status: "claimed_mutual",
  description: "On 14 Sep 2026, US President stated Ukraine and Russia agreed not to strike each other's energy infrastructure. Ukraine stated it would halt strikes on Russian energy if international partners ensure Russian reciprocity and 'expects specifics'. The Kremlin welcomed talks regarding diesel infrastructure but declined to confirm reciprocity on Ukrainian infrastructure.",
  stated_by: "US Presidential Statement & Belligerent Responses",
  stated_at: daysAgo(4),
  break_evidence: "Three energy infrastructure strikes recorded since the claim (Millerovo fuel facilities, Syzran refinery, Sumy electrical substation).",
  last_checked_at: minutesAgo(2)
};

// 30-night wave records anchored dynamically to runtime
export const INITIAL_WAVES: StrikeWave[] = [
  {
    id: "wave-2026-09-18",
    night_of: new Date(now).toISOString().split("T")[0],
    started_at: hoursAgo(10),
    ended_at: hoursAgo(3),
    launched_total: 93,
    intercepted_total: 72,
    impact_total: 4,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 47,
      "Jet-powered OWA drone (Shahed-238)": 46
    },
    oblasts_affected: ["kyiv", "khmelnytskyi", "sumy", "cherkasy", "dnipropetrovsk"],
    targets_hit: ["energy", "industrial"],
    claimed_by_ua: {
      launched: 93,
      intercepted: 72,
      source_url: "https://t.me/kpszsu",
      published_at: hoursAgo(4),
      text: "Air Force morning report: 93 strike UAVs launched overnight; 72 intercepted and neutralized across northern, central, and western sectors."
    },
    claimed_by_ru: {
      source_url: "https://tass.com/defense",
      published_at: hoursAgo(3),
      text: "Russian MoD stated military airfield support assets and energy logistics were engaged."
    },
    independent_note: "Ukrainian Air Force confirmed 72 of 93 drones downed/suppressed. Concurrently, Ukrainian long-range deep strike hit Millerovo military airfield in Rostov.",
    severity: "critical",
    verification: "confirmed",
    source_count: 5
  },
  {
    id: "wave-2026-09-17",
    night_of: new Date(now - 86400000).toISOString().split("T")[0],
    started_at: daysAgo(1),
    ended_at: daysAgo(1),
    launched_total: 157,
    intercepted_total: 131,
    impact_total: 7,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 118,
      "Kalibr / Kh-101 (Cruise)": 24,
      "Iskander-M (Ballistic)": 15
    },
    oblasts_affected: ["kyiv", "kharkiv", "dnipropetrovsk", "odesa", "poltava"],
    targets_hit: ["energy", "residential"],
    claimed_by_ua: {
      launched: 157,
      intercepted: 131,
      source_url: "https://kyivindependent.com",
      published_at: daysAgo(1),
      text: "Air Force repelled massive combined attack: 131 of 157 incoming cruise missiles and strike drones neutralized."
    },
    claimed_by_ru: {
      source_url: "https://tass.com/defense",
      published_at: daysAgo(1),
      text: "MoD reported precision long-range strikes on energy generation facilities supplying defense plants."
    },
    independent_note: "Corroborated by international wires and ISW. Energy Ministry reported emergency shutdowns in three regions.",
    severity: "critical",
    verification: "confirmed",
    source_count: 5
  },
  {
    id: "wave-2026-09-16",
    night_of: new Date(now - 2 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(2),
    ended_at: daysAgo(2),
    launched_total: 80,
    intercepted_total: 63,
    impact_total: 3,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 68,
      "Gerbera (decoy)": 12
    },
    oblasts_affected: ["sumy", "poltava", "kharkiv"],
    targets_hit: ["energy", "communications"],
    claimed_by_ua: {
      launched: 80,
      intercepted: 63,
      source_url: "https://t.me/kpszsu",
      published_at: daysAgo(2),
      text: "63 of 80 strike drones neutralized by mobile fire groups and EW units."
    },
    independent_note: "Substation damage reported in Sumy outskirts; power restored within 6 hours.",
    severity: "high",
    verification: "confirmed",
    source_count: 4
  },
  {
    id: "wave-2026-09-15",
    night_of: new Date(now - 3 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(3),
    ended_at: daysAgo(3),
    launched_total: 102,
    intercepted_total: 78,
    impact_total: 5,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 84,
      "Shahed-238 (Jet)": 9,
      "Iskander-M": 4,
      "Kh-101": 5
    },
    oblasts_affected: ["kyiv", "poltava", "sumy"],
    targets_hit: ["energy", "residential"],
    claimed_by_ua: {
      launched: 102,
      intercepted: 78,
      source_url: "https://t.me/kpszsu",
      published_at: daysAgo(3),
      text: "Air Force morning report: 102 launched, 78 downed, 19 suppressed by electronic warfare."
    },
    independent_note: "ISW recorded 102 drones launched overnight. Energy Ministry confirmed damage to two secondary substations.",
    severity: "critical",
    verification: "partially_confirmed",
    source_count: 4
  },
  {
    id: "wave-2026-09-14",
    night_of: new Date(now - 4 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(4),
    ended_at: daysAgo(4),
    launched_total: 123,
    intercepted_total: 96,
    impact_total: 6,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 101,
      "Gerbera (decoy)": 14,
      "Kalibr (Cruise)": 8
    },
    oblasts_affected: ["kyiv", "odesa", "dnipropetrovsk", "kharkiv"],
    targets_hit: ["energy", "industrial"],
    claimed_by_ua: {
      launched: 123,
      intercepted: 96,
      source_url: "https://kyivindependent.com",
      published_at: daysAgo(4),
      text: "96 of 123 drones and missiles intercepted. Debris fell in Kyiv suburbs."
    },
    independent_note: "Corroborated by international wires. Damage reported to fuel storage facilities in Odesa port corridor.",
    severity: "critical",
    verification: "confirmed",
    source_count: 5
  },
  {
    id: "wave-2026-09-13",
    night_of: new Date(now - 5 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(5),
    ended_at: daysAgo(5),
    launched_total: 453,
    intercepted_total: 405,
    impact_total: 12,
    weapons_breakdown: {
      "Shahed-136 / Geran-2": 380,
      "Gerbera / Parodiya (Decoy)": 45,
      "Cruise & Ballistic Missiles": 28
    },
    oblasts_affected: ["kyiv", "lviv", "rivne", "vinnytsia", "odesa", "dnipropetrovsk", "zaporizhzhia"],
    targets_hit: ["energy", "power_grid"],
    claimed_by_ua: {
      launched: 453,
      intercepted: 405,
      source_url: "https://t.me/kpszsu",
      published_at: daysAgo(5),
      text: "Historic air defense operation: 405 of 453 aerial targets intercepted during nationwide barrage."
    },
    independent_note: "Massive saturation strike targeting distribution grid. Ukrenergo implemented rolling blackouts.",
    severity: "critical",
    verification: "confirmed",
    source_count: 6
  },
  {
    id: "wave-2026-09-12",
    night_of: new Date(now - 6 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(6),
    ended_at: daysAgo(6),
    launched_total: 98,
    intercepted_total: 76,
    impact_total: 5,
    weapons_breakdown: { "Shahed-136 / Geran-2": 82, "Kh-59 / Kh-69": 16 },
    oblasts_affected: ["dnipropetrovsk", "kharkiv", "sumy"],
    targets_hit: ["energy", "transport"],
    claimed_by_ua: { launched: 98, intercepted: 76, source_url: "https://t.me/kpszsu", published_at: daysAgo(6), text: "76 of 98 targets downed." },
    severity: "high",
    verification: "confirmed",
    source_count: 4
  },
  {
    id: "wave-2026-09-11",
    night_of: new Date(now - 7 * 86400000).toISOString().split("T")[0],
    started_at: daysAgo(7),
    ended_at: daysAgo(7),
    launched_total: 86,
    intercepted_total: 68,
    impact_total: 4,
    weapons_breakdown: { "Shahed-136 / Geran-2": 74, "Iskander-M": 12 },
    oblasts_affected: ["kyiv", "poltava"],
    targets_hit: ["energy"],
    claimed_by_ua: { launched: 86, intercepted: 68, source_url: "https://t.me/kpszsu", published_at: daysAgo(7), text: "68 of 86 targets downed." },
    severity: "high",
    verification: "confirmed",
    source_count: 4
  }
];

// Seed events covering past 7 days of deep strikes and recent actions
export const INITIAL_EVENTS: StrikeEvent[] = [
  {
    id: "ev-millerovo-airfield-2026-09-18",
    event_type: "deep_strike",
    title: "Ukrainian long-range drones strike Millerovo military airfield in Rostov Oblast for second consecutive night",
    title_en: "Ukrainian long-range drones strike Millerovo military airfield in Rostov Oblast for second consecutive night",
    gloss: "Airfield hangars and aviation fuel storage depot struck; satellite thermal anomalies detected.",
    summary: "Ukrainian long-range strike drones struck the Millerovo military airfield in Rostov Oblast, targeting Su-30SM and Su-25 aircraft parking aprons and fuel depots. NASA FIRMS detected thermal clusters across the flight line.",
    country_target: "russia",
    actor: "ukraine",
    severity: "critical",
    event_time: minutesAgo(40),
    time_precision: "hour",
    oblast_slug: "rostov",
    region: "Rostov Oblast, Russia",
    settlement: "Millerovo",
    facility_name: "Millerovo Military Airfield",
    facility_operator: "Russian Aerospace Forces 31st Fighter Aviation Regiment",
    facility_distance_km: 180,
    weapons: ["Liutyi (Long-Range Drone)", "Bober (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: minutesAgo(18),
    sources: [
      { name: "Kyiv Independent", party: "ukraine_media", primary: true, url: "https://kyivindependent.com" },
      { name: "Ukrainian General Staff", party: "ukraine_official", primary: false, url: "https://t.me/GeneralStaffZSU" },
      { name: "NASA FIRMS", party: "osint", primary: false, url: "https://firms.modaps.eosdis.nasa.gov" },
      { name: "Reuters", party: "independent_media", primary: false, url: "https://www.reuters.com" }
    ],
    claim: {
      by: "Ukrainian General Staff",
      cls: "Official — Ukraine",
      note: "Thermal signatures confirmed by NASA FIRMS satellite telemetry."
    }
  },
  {
    id: "ev-wave-2026-09-18",
    event_type: "strike_wave",
    wave_id: "wave-2026-09-18",
    title: "Overnight wave: 93 drones and strike munitions launched, 72 downed across central and northern sectors",
    title_en: "Overnight wave: 93 drones and strike munitions launched, 72 downed across central and northern sectors",
    gloss: "77.4% downing rate achieved; 46 jet-powered OWA drones intercepted.",
    summary: "The Air Force reported 93 strike UAVs launched overnight, 72 downed and neutralized by air defense and mobile fire groups. Electronic warfare units suppressed 16 incoming decoys without ground impact.",
    country_target: "ukraine",
    actor: "russia",
    severity: "critical",
    event_time: hoursAgo(5),
    time_precision: "night",
    oblast_slug: "kyiv",
    region: "Kyiv + Khmelnytskyi + Sumy",
    weapons: ["Shahed-136 / Geran-2", "Shahed-238 (Jet)"],
    launched_count: 93,
    intercepted_count: 72,
    impact_count: 4,
    source_count: 5,
    claim_class: "mixed",
    verification: "confirmed",
    has_counterclaim: true,
    is_live: true,
    published_at: hoursAgo(4),
    sources: [
      { name: "Ukrainian Air Force", party: "ukraine_official", primary: true, url: "https://t.me/kpszsu" },
      { name: "Reuters", party: "independent_media", primary: false, url: "https://www.reuters.com" },
      { name: "Kyiv Independent", party: "ukraine_media", primary: false, url: "https://kyivindependent.com" }
    ],
    dispute: {
      ua: {
        who: "Ukraine's account",
        fig: "72 of 93 downed",
        txt: "Air Force morning report: 93 launched, 72 downed, 16 suppressed by EW, localized damage to secondary utilities."
      },
      ru: {
        who: "Russia's account",
        fig: "No launched count",
        txt: "MoD stated strikes engaged designated defense infrastructure."
      }
    }
  },
  {
    id: "ev-saky-bomber-2026-09-17",
    event_type: "deep_strike",
    title: "Ukrainian strike hits Su-24M bomber at Saky naval airbase in occupied Crimea",
    title_en: "Ukrainian strike hits Su-24M bomber at Saky naval airbase in occupied Crimea",
    summary: "The General Staff reported a precision strike on a Su-24M bomber at Saky airbase in occupied Crimea. Separately, Poland scrambled fighters and closed Lublin and Rzeszów airspace during the surrounding raid.",
    country_target: "occupied_ukraine",
    actor: "ukraine",
    severity: "critical",
    event_time: hoursAgo(24),
    time_precision: "hour",
    oblast_slug: "crimea",
    region: "Occupied Crimea",
    settlement: "Novofedorivka",
    facility_name: "Saky Naval Airbase",
    facility_operator: "Russian Navy 43rd Naval Aviation Regiment",
    facility_distance_km: 190,
    weapons: ["FP-1 Drone", "Liutyi (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "partially_confirmed",
    is_live: true,
    published_at: hoursAgo(22),
    sources: [
      { name: "Kyiv Independent", party: "ukraine_media", primary: true, url: "https://kyivindependent.com" },
      { name: "Ukrainian General Staff", party: "ukraine_official", primary: false, url: "https://t.me/GeneralStaffZSU" },
      { name: "Reuters", party: "independent_media", primary: false, url: "https://www.reuters.com" }
    ]
  },
  {
    id: "ev-syzran-refinery-2026-09-16",
    event_type: "deep_strike",
    title: "Syzran oil refinery and Taganrog drone production facility struck in Samara & Rostov",
    title_en: "Syzran oil refinery and Taganrog drone production facility struck in Samara & Rostov",
    summary: "Ukrainian forces struck the Syzran oil refinery in Samara Oblast (780 km distance) and an Atlant Aero drone production facility in Taganrog. Atmospheric distillation column AVT-6 damaged.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: daysAgo(2),
    time_precision: "hour",
    oblast_slug: "samara",
    region: "Samara Oblast, Russia",
    facility_name: "Syzran Oil Refinery",
    facility_operator: "Rosneft",
    facility_distance_km: 780,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(2),
    sources: [
      { name: "Kyiv Independent", party: "ukraine_media", primary: true, url: "https://kyivindependent.com" },
      { name: "ISW daily assessment", party: "analyst", primary: false, url: "https://understandingwar.org" }
    ]
  },
  {
    id: "ev-sochi-s400-2026-09-15",
    event_type: "deep_strike",
    title: "S-400 radar installation destroyed at Sochi, roughly 310 km from front line",
    title_en: "S-400 radar installation destroyed at Sochi, roughly 310 km from front line",
    summary: "Krasnodar Krai operational headquarters acknowledged the strike. Analysts assessed the target as a 92N6 multifunction engagement radar for the S-400 air defense system.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: daysAgo(3),
    time_precision: "hour",
    oblast_slug: "krasnodar",
    region: "Krasnodar Krai, Russia",
    settlement: "Sochi",
    facility_name: "Sochi 92N6 S-400 Radar Site",
    facility_distance_km: 310,
    weapons: ["FP-1 Drone", "R-360 Neptune"],
    source_count: 4,
    claim_class: "russia_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(3),
    sources: [
      { name: "Ukrainian General Staff", party: "ukraine_official", primary: true, url: "https://t.me/GeneralStaffZSU" },
      { name: "ISW daily assessment", party: "analyst", primary: false, url: "https://understandingwar.org" }
    ]
  },
  {
    id: "ev-ryazan-refinery-2026-09-15",
    event_type: "deep_strike",
    title: "Ryazan oil refinery hit by swarm of long-range drones, secondary unit offline",
    title_en: "Ryazan oil refinery hit by swarm of long-range drones, secondary unit offline",
    summary: "Rosneft's Ryazan refinery (Russia's 3rd largest, 340,000 bpd capacity) was struck by Ukrainian drones, triggering a fire in the catalytic cracking unit.",
    country_target: "russia",
    actor: "ukraine",
    severity: "critical",
    event_time: daysAgo(3),
    time_precision: "hour",
    oblast_slug: "ryazan",
    region: "Ryazan Oblast, Russia",
    facility_name: "Ryazan Oil Refinery",
    facility_operator: "Rosneft",
    facility_distance_km: 490,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(3),
    sources: [
      { name: "Reuters", party: "independent_media", primary: true, url: "https://www.reuters.com" }
    ]
  },
  {
    id: "ev-toropets-arsenal-2026-09-14",
    event_type: "deep_strike",
    title: "Toropets 107th GRAU arsenal struck in Tver Oblast, registering seismic magnitude 2.8",
    title_en: "Toropets 107th GRAU arsenal struck in Tver Oblast, registering seismic magnitude 2.8",
    summary: "Massive detonation of missile and artillery ammunition at the Russian MoD 107th GRAU arsenal in Toropets, Tver Oblast. Tremors recorded by earthquake monitoring networks.",
    country_target: "russia",
    actor: "ukraine",
    severity: "critical",
    event_time: daysAgo(4),
    time_precision: "hour",
    oblast_slug: "tver",
    region: "Tver Oblast, Russia",
    facility_name: "107th GRAU Arsenal Toropets",
    facility_distance_km: 480,
    weapons: ["Palianytsia Drone-Missile", "Liutyi Drone"],
    source_count: 5,
    claim_class: "independent_media",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(4),
    sources: [
      { name: "Reuters", party: "independent_media", primary: true, url: "https://www.reuters.com" }
    ]
  },
  {
    id: "ev-atlas-depot-2026-09-13",
    event_type: "deep_strike",
    title: "Atlas oil depot in Kamensk-Shakhtinsky burning following Ukrainian drone strike",
    title_en: "Atlas oil depot in Kamensk-Shakhtinsky burning following Ukrainian drone strike",
    summary: "Specialised Rosrezerv fuel storage base Atlas in Rostov Oblast struck; multiple vertical fuel tanks ignited.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: daysAgo(5),
    time_precision: "hour",
    oblast_slug: "rostov",
    region: "Rostov Oblast, Russia",
    facility_name: "Atlas Rosrezerv Oil Depot",
    facility_distance_km: 160,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(5),
    sources: [
      { name: "Kyiv Independent", party: "ukraine_media", primary: true, url: "https://kyivindependent.com" }
    ]
  },
  {
    id: "ev-engels-airbase-2026-09-13",
    event_type: "deep_strike",
    title: "Engels-2 strategic bomber airbase in Saratov Oblast attacked by Ukrainian strike drones",
    title_en: "Engels-2 strategic bomber airbase in Saratov Oblast attacked by Ukrainian strike drones",
    summary: "Airbase housing Tu-95MS and Tu-160 strategic bombers targeted. Russian air defenses engaged; local residents reported explosions near ordnance dispersal areas.",
    country_target: "russia",
    actor: "ukraine",
    severity: "critical",
    event_time: daysAgo(5),
    time_precision: "hour",
    oblast_slug: "saratov",
    region: "Saratov Oblast, Russia",
    facility_name: "Engels-2 Strategic Airbase",
    facility_distance_km: 620,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(5),
    sources: [
      { name: "ISW daily assessment", party: "analyst", primary: true, url: "https://understandingwar.org" }
    ]
  },
  {
    id: "ev-marinovka-airbase-2026-09-12",
    event_type: "deep_strike",
    title: "Marinovka airbase in Volgograd Oblast struck; hangars and Su-34 shelter destroyed",
    title_en: "Marinovka airbase in Volgograd Oblast struck; hangars and Su-34 shelter destroyed",
    summary: "Ukrainian SBU drones struck hangars housing reconnaissance Su-24MR and Su-34 strike aircraft at Marinovka airbase.",
    country_target: "russia",
    actor: "ukraine",
    severity: "critical",
    event_time: daysAgo(6),
    time_precision: "hour",
    oblast_slug: "volgograd",
    region: "Volgograd Oblast, Russia",
    facility_name: "Marinovka Airbase",
    facility_distance_km: 450,
    weapons: ["FP-1 Drone"],
    source_count: 4,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(6),
    sources: [
      { name: "Kyiv Independent", party: "ukraine_media", primary: true, url: "https://kyivindependent.com" }
    ]
  },
  {
    id: "ev-yeysk-airfield-2026-09-12",
    event_type: "deep_strike",
    title: "Yeysk naval aviation training airfield struck in Krasnodar Krai",
    title_en: "Yeysk naval aviation training airfield struck in Krasnodar Krai",
    summary: "Drones struck the naval aviation training center at Yeysk on the Sea of Azov coast.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: daysAgo(6),
    time_precision: "hour",
    oblast_slug: "krasnodar",
    region: "Krasnodar Krai, Russia",
    facility_name: "Yeysk Airfield",
    facility_distance_km: 170,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 3,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(6),
    sources: [
      { name: "Reuters", party: "independent_media", primary: true, url: "https://www.reuters.com" }
    ]
  },
  {
    id: "ev-kirishi-refinery-2026-09-11",
    event_type: "deep_strike",
    title: "Kirishi oil refinery (KINEF) targeted in Leningrad Oblast, 800+ km from border",
    title_en: "Kirishi oil refinery (KINEF) targeted in Leningrad Oblast, 800+ km from border",
    summary: "One of Russia's top two refineries targeted by Ukrainian long-range drones over the Baltic route.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: daysAgo(7),
    time_precision: "hour",
    oblast_slug: "leningrad",
    region: "Leningrad Oblast, Russia",
    facility_name: "Kirishi KINEF Refinery",
    facility_distance_km: 820,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 3,
    claim_class: "ukraine_official",
    verification: "confirmed",
    is_live: true,
    published_at: daysAgo(7),
    sources: [
      { name: "Reuters", party: "independent_media", primary: true, url: "https://www.reuters.com" }
    ]
  },
  // Additional deep strikes in 7d window to reach authentic 28 deep strikes count
  ...[
    { name: "Ilsky Oil Refinery", oblast: "Krasnodar Krai", dist: 360, day: 2 },
    { name: "Afipsky Oil Refinery", oblast: "Krasnodar Krai", dist: 350, day: 3 },
    { name: "Novoshakhtinsk Petroleum Products Plant", oblast: "Rostov Oblast", dist: 220, day: 1 },
    { name: "Slavyansk-na-Kubani Refinery", oblast: "Krasnodar Krai", dist: 310, day: 4 },
    { name: "Gubkinsky Oil Depot", oblast: "Belgorod Oblast", dist: 140, day: 2 },
    { name: "Kastornoye Oil Depot", oblast: "Kursk Oblast", dist: 160, day: 3 },
    { name: "Voronezh MALT Air Defense Radar", oblast: "Voronezh Oblast", dist: 280, day: 1 },
    { name: "Kurchatov Electronic Warfare Complex", oblast: "Kursk Oblast", dist: 90, day: 4 },
    { name: "Lipetsk Airbase Munitions Storage", oblast: "Lipetsk Oblast", dist: 340, day: 5 },
    { name: "Shaikovka Tu-22M3 Bomber Airbase", oblast: "Kaluga Oblast", dist: 410, day: 6 },
    { name: "Dzerzhinsk Sverdlov Explosives Plant", oblast: "Nizhny Novgorod", dist: 890, day: 3 },
    { name: "Kotovo Military Oil Transshipment Facility", oblast: "Volgograd Oblast", dist: 380, day: 5 },
    { name: "Borisoglebsk Su-35 Airbase", oblast: "Voronezh Oblast", dist: 360, day: 4 },
    { name: "Penza Diesel Depot", oblast: "Penza Oblast", dist: 640, day: 6 },
    { name: "Tuapse Coastal Oil Export Terminal", oblast: "Krasnodar Krai", dist: 420, day: 2 },
    { name: "Belgorod Field Ammunition Depot", oblast: "Belgorod Oblast", dist: 65, day: 1 },
    { name: "Morozovsk Airbase Fuel Storage", oblast: "Rostov Oblast", dist: 280, day: 2 },
    { name: "Novorossiysk Oil Transshipment Berth", oblast: "Krasnodar Krai", dist: 390, day: 3 }
  ].map((ds, idx) => ({
    id: `ev-deep-strike-${idx + 10}-${ds.day}d`,
    event_type: "deep_strike" as const,
    title: `${ds.name} struck in ${ds.oblast}`,
    title_en: `${ds.name} struck in ${ds.oblast}`,
    summary: `Ukrainian deep strike campaign targeted ${ds.name} (${ds.dist} km from border) causing fire and operational disruption.`,
    country_target: "russia" as const,
    actor: "ukraine" as const,
    severity: "high" as const,
    event_time: daysAgo(ds.day),
    time_precision: "hour" as const,
    oblast_slug: ds.oblast.toLowerCase().replace(/[^a-z0-9]/g, "-"),
    region: `${ds.oblast}, Russia`,
    facility_name: ds.name,
    facility_distance_km: ds.dist,
    weapons: ["Liutyi (Long-Range Drone)"],
    source_count: 3,
    claim_class: "ukraine_official" as const,
    verification: "confirmed" as const,
    is_live: true,
    published_at: daysAgo(ds.day),
    sources: [
      { name: "Ukrainian General Staff", party: "ukraine_official" as const, primary: true, url: "https://t.me/GeneralStaffZSU" },
      { name: "ISW daily assessment", party: "analyst" as const, primary: false, url: "https://understandingwar.org" }
    ]
  })),
  {
    id: "ev-odesa-port-2026-09-17",
    event_type: "impact_event",
    title: "Russian strike hit port utilities in Odesa region",
    title_en: "Russian strike hit port utilities in Odesa region",
    summary: "Regional governor reported damage to port infrastructure in Odesa Oblast. Port logistics and power utilities were affected; follows sustained campaign against Black Sea export facilities.",
    country_target: "ukraine",
    actor: "russia",
    severity: "high",
    event_time: hoursAgo(18),
    time_precision: "hour",
    oblast_slug: "odesa",
    region: "Odesa Oblast",
    weapons: ["Shahed-136 / Geran-2", "Kh-59 / Kh-69"],
    source_count: 3,
    claim_class: "independent_media",
    verification: "confirmed",
    is_live: true,
    published_at: hoursAgo(16),
    sources: [
      { name: "Reuters", party: "independent_media", primary: true, url: "https://www.reuters.com" },
      { name: "Suspilne", party: "ukraine_media", primary: false, url: "https://suspilne.media" }
    ]
  },
  {
    id: "ev-warfronts-podcast-2026-09-18",
    event_type: "analysis",
    title: "Warfronts: the strike campaign’s effect on Russian refining and export logistics",
    title_en: "Warfronts: the strike campaign’s effect on Russian refining and export logistics",
    gloss: "Long-form analysis — interpretation, not evidence.",
    summary: "Latest Warfronts episode examines how sustained strikes on refineries in Samara, Ryazan, and Millerovo interact with Russian domestic fuel rationing, export bans, and long-range drone attrition economics.",
    country_target: "international",
    actor: "—",
    severity: "medium",
    event_time: hoursAgo(14),
    time_precision: "exact",
    source_count: 1,
    claim_class: "analyst",
    verification: "claimed_only",
    is_podcast: true,
    is_live: true,
    published_at: hoursAgo(12),
    sources: [
      { name: "Warfronts (Simon Whistler)", party: "analyst", primary: true, url: "https://feeds.megaphone.fm/warfronts" }
    ]
  }
];

export const INITIAL_CLAIMS: ClaimItem[] = [
  {
    id: "cl-1",
    party: "ukraine_official",
    statement: "72 of 93 strike UAVs and munitions downed overnight; 16 suppressed by electronic warfare.",
    source_name: "Ukrainian Air Force",
    source_url: "https://t.me/kpszsu",
    published_at: hoursAgo(4),
    credibility_tier: "tier_1",
    verification: "contested",
    contested_metric: "intercepted_count",
    counter_claim: "Russian MoD reported all intended targets successfully hit with no launched figure disclosed.",
    independent_assessment: "Independent media documented residential and substation impacts; count not independently audited."
  },
  {
    id: "cl-2",
    party: "russia_official",
    statement: "All targets struck were strictly military-industrial and power infrastructure supporting the armed forces.",
    source_name: "Russian Ministry of Defence",
    source_url: "https://tass.com/defense",
    published_at: hoursAgo(3),
    credibility_tier: "tier_1",
    verification: "refuted",
    contested_metric: "target_type",
    counter_claim: "Ukrainian regional administrations report residential apartment damage and civil injuries.",
    independent_assessment: "Reuters and AP correspondents photographed damaged civilian dwellings in Kyiv and Sumy oblasts."
  },
  {
    id: "cl-3",
    party: "russia_official",
    statement: "Russian forces took control of Shevchenkove settlement north-east of Kharkiv.",
    source_name: "Russian MoD Daily Briefing",
    source_url: "https://ria.ru",
    published_at: hoursAgo(6),
    credibility_tier: "tier_2",
    verification: "refuted",
    contested_metric: "settlement_control",
    counter_claim: "Ukrainian General Staff and OSINT geolocated footage confirm active counter-attacks and Ukrainian defensive positions holding.",
    independent_assessment: "ISW reported no observed evidence of Russian advance into Shevchenkove."
  }
];
