export const THEATERS = [
  { id: 'all', name: 'Global Tactical View', code: 'GLOBAL', center: [36.0, 42.0], zoom: 3 },
  { id: 'BLKS', name: 'Black Sea & Crimea', code: 'BLACK-SEA', center: [43.8, 33.2], zoom: 7, description: 'Constanta - Sevastopol - Yalta - Sinop maritime transit corridor' },
  { id: 'BALT', name: 'Baltic Sea & Kaliningrad', code: 'BALTIC', center: [56.2, 21.0], zoom: 7, description: 'Kaliningrad enclave - Gotland basin - Gulf of Finland airway' },
  { id: 'PGUL', name: 'Persian Gulf & Hormuz', code: 'HORMUZ', center: [26.8, 55.5], zoom: 7, description: 'Strait of Hormuz - Qeshm - Bandar Abbas - Gulf of Oman fairway' },
  { id: 'TWST', name: 'Taiwan Strait & Bashi', code: 'TAIWAN', center: [22.8, 120.2], zoom: 7, description: 'SW ADIZ - Bashi Channel - Pratas Islands - Luzon Strait fairway' },
  { id: 'EMED', name: 'Eastern Mediterranean', code: 'EAST-MED', center: [34.5, 33.5], zoom: 7, description: 'Cyprus / Akrotiri - Syrian coast - Tartus maritime air corridor' }
];

export const ICAO_WATCHLIST = [
  { prefix: 'AE', org: 'United States Military (USAF / USN / USMC)', count: 4820, role: 'ISR / Aerial Tankers / Maritime Patrol' },
  { prefix: '43C', org: 'United Kingdom Royal Air Force (RAF)', count: 640, role: 'Airseeker RC-135W / Voyager MRTT / Poseidon' },
  { prefix: '14/15', org: 'Russian Federation State & Air Force', count: 1850, role: 'Tu-214R / Il-20M / State VIP Transports' },
  { prefix: '73', org: 'Islamic Republic of Iran Air Force (IRIAF)', count: 320, role: 'Boeing 747-2J9F / Il-76 Strategic Airlift' },
  { prefix: '78/79', org: 'Peoples Liberation Army Air Force (PLAAF)', count: 2100, role: 'Shaanxi Y-9JB / KJ-500 AEW&C / Y-20 Refueler' },
  { prefix: '33/4A', org: 'NATO Partners (Italy CAEW / Sweden Korpen)', count: 410, role: 'Gulfstream G550 CAEW / S102B Korpen ELINT' }
];

export const AIRBASES_AND_LANDMARKS = [
  // Black Sea
  { name: 'Mihail Kogalniceanu Air Base (MK)', theater: 'BLKS', coord: [44.36, 28.48], country: 'Romania', type: 'NATO ISR Staging Hub' },
  { name: 'Sevastopol Naval & Air Base', theater: 'BLKS', coord: [44.61, 33.52], country: 'Crimea', type: 'Major Fleet Anchorage' },
  { name: 'Belbek Air Base', theater: 'BLKS', coord: [44.68, 33.57], country: 'Crimea', type: 'Fighter & Interceptor Base' },
  { name: 'Novorossiysk Naval Base', theater: 'BLKS', coord: [44.72, 37.78], country: 'Russia', type: 'Black Sea Fleet Facility' },
  // Baltic Sea
  { name: 'Chkalovsk Naval Air Base', theater: 'BALT', coord: [54.76, 20.40], country: 'Kaliningrad (RU)', type: 'Baltic Fleet Air Arm' },
  { name: 'Siauliai Air Base', theater: 'BALT', coord: [55.89, 23.39], country: 'Lithuania', type: 'NATO Baltic Air Policing' },
  { name: 'Amari Air Base', theater: 'BALT', coord: [59.26, 24.21], country: 'Estonia', type: 'NATO QRA Fighter Base' },
  { name: 'Gotland Island / Visby', theater: 'BALT', coord: [57.66, 18.34], country: 'Sweden', type: 'Strategic Baltic Keystone' },
  // Persian Gulf
  { name: 'Al Dhafra Air Base', theater: 'PGUL', coord: [24.24, 54.54], country: 'UAE', type: 'USAF / Coalition ISR Wing' },
  { name: 'Bandar Abbas Naval Air Base', theater: 'PGUL', coord: [27.21, 56.37], country: 'Iran', type: 'IRIAF / IRIN Hormuz Bastion' },
  { name: 'Qeshm Island Facility', theater: 'PGUL', coord: [26.75, 55.90], country: 'Iran', type: 'Strait of Hormuz Radar Site' },
  // Taiwan Strait
  { name: 'Chiayi Air Base', theater: 'TWST', coord: [23.46, 120.39], country: 'Taiwan (ROC)', type: 'ROCAF 4th Tactical Fighter Wing' },
  { name: 'Pratas Island (Dongsha)', theater: 'TWST', coord: [20.70, 116.72], country: 'Taiwan (ROC)', type: 'South China Sea Sentinel' },
  { name: 'Batanes Islands Airway', theater: 'TWST', coord: [20.44, 121.97], country: 'Philippines', type: 'Bashi Channel Entry Guard' },
  // Eastern Mediterranean
  { name: 'RAF Akrotiri Air Base', theater: 'EMED', coord: [34.59, 32.98], country: 'Cyprus (UK SB)', type: 'RAF Strategic Middle East Hub' },
  { name: 'Tartus Naval Facility & Hmeimim AB', theater: 'EMED', coord: [35.40, 35.94], country: 'Syria', type: 'Russian Mediterranean Outpost' }
];


// 90-Day Comprehensive Military & State Transponder Gap Archive (June 18 - September 16, 2026)
export const GHOST_EVENTS = [
  {
    "id": "GHOST-26-0916-A",
    "date": "2026-09-16",
    "month": "Sep",
    "dayLabel": "Today (Sep 16)",
    "daysAgo": 0,
    "icaoHex": "AE5420",
    "registration": "10-2045",
    "callsign": "FORTE10",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-16 07:12 UTC",
    "signalLossCoord": [
      43.65,
      31.6
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-09-16 08:44 UTC",
    "reconnectCoord": [
      43.28,
      35.4
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 92,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 50
  },
  {
    "id": "GHOST-26-0916-B",
    "date": "2026-09-16",
    "month": "Sep",
    "dayLabel": "Today (Sep 16)",
    "daysAgo": 0,
    "icaoHex": "AE01D5",
    "registration": "11-5731",
    "callsign": "HOMER59",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-16 10:19 UTC",
    "signalLossCoord": [
      44.24,
      31.8
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-09-16 11:43 UTC",
    "reconnectCoord": [
      43.95,
      34.4
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 84,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 61
  },
  {
    "id": "GHOST-26-0916-C",
    "date": "2026-09-16",
    "month": "Sep",
    "dayLabel": "Today (Sep 16)",
    "daysAgo": 0,
    "icaoHex": "AE67B2",
    "registration": "169542",
    "callsign": "TRIDENT11",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-16 13:26 UTC",
    "signalLossCoord": [
      44.54,
      30.05
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-09-16 14:38 UTC",
    "reconnectCoord": [
      43.77,
      32.06
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 72,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 72
  },
  {
    "id": "GHOST-26-0915-D",
    "date": "2026-09-15",
    "month": "Sep",
    "dayLabel": "Yesterday (Sep 15)",
    "daysAgo": 1,
    "icaoHex": "43C128",
    "registration": "ZZ664",
    "callsign": "TARTN25",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-15 16:33 UTC",
    "signalLossCoord": [
      45.16,
      29.65
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-09-15 17:01 UTC",
    "reconnectCoord": [
      45.04,
      29.59
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 28,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 83
  },
  {
    "id": "GHOST-26-0915-E",
    "date": "2026-09-15",
    "month": "Sep",
    "dayLabel": "Yesterday (Sep 15)",
    "daysAgo": 1,
    "icaoHex": "1540C1",
    "registration": "RF-64514",
    "callsign": "RSD901",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-15 19:40 UTC",
    "signalLossCoord": [
      55.28,
      19.8
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-09-15 20:53 UTC",
    "reconnectCoord": [
      59.41,
      25.02
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 73,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 94
  },
  {
    "id": "GHOST-26-0915-A",
    "date": "2026-09-15",
    "month": "Sep",
    "dayLabel": "Yesterday (Sep 15)",
    "daysAgo": 1,
    "icaoHex": "1540A5",
    "registration": "RF-85655",
    "callsign": "RFF7011",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-15 22:47 UTC",
    "signalLossCoord": [
      54.65,
      19.55
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-09-15 23:56 UTC",
    "reconnectCoord": [
      58.94,
      26.2
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 69,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 105
  },
  {
    "id": "GHOST-26-0914-B",
    "date": "2026-09-14",
    "month": "Sep",
    "dayLabel": "Sep 14",
    "daysAgo": 2,
    "icaoHex": "4A81DE",
    "registration": "102003",
    "callsign": "SVF623",
    "type": "Gulfstream S102B Korpen (ELINT)",
    "operator": "Swedish Air Force (Flygvapnet 72nd Sqn)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-14 01:54 UTC",
    "signalLossCoord": [
      57.12,
      19.0
    ],
    "signalLossLocation": "Central Baltic Basin, 40nm E of Gotland Island",
    "lastKnownAlt": "41,000 ft",
    "lastKnownSpeed": "430 kts",
    "lastKnownHeading": "190\u00b0",
    "reconnectTime": "2026-09-14 02:32 UTC",
    "reconnectCoord": [
      55.36,
      18.78
    ],
    "reconnectLocation": "35nm W of Baltiysk naval citadel",
    "gapMinutes": 38,
    "status": "RECONNECTED",
    "explanations": [
      "Severe GNSS jamming envelope reported over Baltic Sea",
      "Tactical antenna switching during multi-band signal intercept",
      "Receiver handoff discontinuity between Swedish and Polish networks"
    ],
    "rawPingsCount": 116
  },
  {
    "id": "GHOST-26-0914-C",
    "date": "2026-09-14",
    "month": "Sep",
    "dayLabel": "Sep 14",
    "daysAgo": 2,
    "icaoHex": "7301F6",
    "registration": "EP-SIH",
    "callsign": "FARS9952",
    "type": "Boeing 747-2J9F (Heavy Military Cargo)",
    "operator": "Fars Air Qeshm / IRIAF Logistics",
    "corridorId": "PGUL",
    "corridorName": "Persian Gulf & Strait of Hormuz",
    "signalLossTime": "2026-09-14 04:01 UTC",
    "signalLossCoord": [
      26.94,
      56.25
    ],
    "signalLossLocation": "Strait of Hormuz westbound choke point near Qeshm",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "480 kts",
    "lastKnownHeading": "315\u00b0",
    "reconnectTime": "2026-09-14 04:59 UTC",
    "reconnectCoord": [
      32.83,
      46.56
    ],
    "reconnectLocation": "Iran-Iraq border sector near Mehran",
    "gapMinutes": 58,
    "status": "RECONNECTED",
    "explanations": [
      "Zagros mountain range radar shadowing",
      "Operational transponder deactivation during weapons/materiel corridor",
      "Terrestrial ADS-B receiver outage along southern Zagros flight corridor"
    ],
    "rawPingsCount": 127
  },
  {
    "id": "GHOST-26-0913-D",
    "date": "2026-09-13",
    "month": "Sep",
    "dayLabel": "Sep 13",
    "daysAgo": 3,
    "icaoHex": "7806A8",
    "registration": "20142",
    "callsign": "PLAN91",
    "type": "Shaanxi Y-9JB / GX-8 (ELINT Reconnaissance)",
    "operator": "PLA Navy Naval Aviation (PLAN)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-09-13 07:08 UTC",
    "signalLossCoord": [
      21.56,
      119.8
    ],
    "signalLossLocation": "SW Taiwan Air Defense Identification Zone (ADIZ)",
    "lastKnownAlt": "21,000 ft",
    "lastKnownSpeed": "320 kts",
    "lastKnownHeading": "140\u00b0",
    "reconnectTime": "2026-09-13 08:04 UTC",
    "reconnectCoord": [
      20.41,
      121.64
    ],
    "reconnectLocation": "Luzon Strait / Bashi Channel International Waterway",
    "gapMinutes": 56,
    "status": "RECONNECTED",
    "explanations": [
      "Low-altitude terrain/wave masking below coastal radar line-of-sight",
      "Intentional tactical transponder toggle during ADIZ transit",
      "Terrestrial receiver transition gap between Kaohsiung and Luzon stations"
    ],
    "rawPingsCount": 138
  },
  {
    "id": "GHOST-26-0913-E",
    "date": "2026-09-13",
    "month": "Sep",
    "dayLabel": "Sep 13",
    "daysAgo": 3,
    "icaoHex": "7902C5",
    "registration": "30251",
    "callsign": "CHENGDU14",
    "type": "Shaanxi KJ-500 (AEW&C Radar Early Warning)",
    "operator": "PLA Air Force (PLAAF)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-09-13 10:15 UTC",
    "signalLossCoord": [
      22.68,
      119.05
    ],
    "signalLossLocation": "Taiwan Strait Median Line Southern Extension",
    "lastKnownAlt": "27,000 ft",
    "lastKnownSpeed": "340 kts",
    "lastKnownHeading": "175\u00b0",
    "reconnectTime": "2026-09-13 11:00 UTC",
    "reconnectCoord": [
      21.12,
      120.62
    ],
    "reconnectLocation": "Bashi Channel International Maritime Gap",
    "gapMinutes": 45,
    "status": "RECONNECTED",
    "explanations": [
      "Low-observable electronic patrol profile",
      "High-density radar jamming corridor over Taiwan southern approaches",
      "Receiver blind zone between offshore Penghu and northern Luzon"
    ],
    "rawPingsCount": 149
  },
  {
    "id": "GHOST-26-0912-A",
    "date": "2026-09-12",
    "month": "Sep",
    "dayLabel": "Sep 12",
    "daysAgo": 4,
    "icaoHex": "33FD42",
    "registration": "MM62303",
    "callsign": "PERSEO71",
    "type": "Gulfstream G550 CAEW (Conformal AEW)",
    "operator": "Italian Air Force (Aeronautica Militare 14th Wing)",
    "corridorId": "EMED",
    "corridorName": "Eastern Mediterranean & Levant",
    "signalLossTime": "2026-09-12 13:22 UTC",
    "signalLossCoord": [
      34.9,
      33.1
    ],
    "signalLossLocation": "60nm S of Limassol, Offshore Cyprus Waters",
    "lastKnownAlt": "39,000 ft",
    "lastKnownSpeed": "440 kts",
    "lastKnownHeading": "090\u00b0",
    "reconnectTime": "2026-09-12 14:14 UTC",
    "reconnectCoord": [
      34.7,
      35.3
    ],
    "reconnectLocation": "40nm W of Beirut / Tartus Maritime Frontier",
    "gapMinutes": 52,
    "status": "RECONNECTED",
    "explanations": [
      "High-power Syrian coastal GNSS denial and spoofing zone",
      "Tactical antenna pattern shift during eastern Mediterranean orbit",
      "Maritime feeder dead zone between Cyprus ground receiver and Israeli radar"
    ],
    "rawPingsCount": 160
  },
  {
    "id": "GHOST-26-0912-B",
    "date": "2026-09-12",
    "month": "Sep",
    "dayLabel": "Sep 12",
    "daysAgo": 4,
    "icaoHex": "AE541C",
    "registration": "10-2045",
    "callsign": "FORTE14",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-12 16:29 UTC",
    "signalLossCoord": [
      43.77,
      31.95
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-09-12 17:53 UTC",
    "reconnectCoord": [
      43.38,
      35.68
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 84,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 171
  },
  {
    "id": "GHOST-26-0911-C",
    "date": "2026-09-11",
    "month": "Sep",
    "dayLabel": "Sep 11",
    "daysAgo": 5,
    "icaoHex": "AE54CE",
    "registration": "11-5731",
    "callsign": "HOMER41",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-11 19:36 UTC",
    "signalLossCoord": [
      44.36,
      31.15
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-09-11 20:50 UTC",
    "reconnectCoord": [
      44.04,
      33.88
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 74,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 182
  },
  {
    "id": "GHOST-26-0911-D",
    "date": "2026-09-11",
    "month": "Sep",
    "dayLabel": "Sep 11",
    "daysAgo": 5,
    "icaoHex": "AE6862",
    "registration": "169542",
    "callsign": "PK422",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-11 22:43 UTC",
    "signalLossCoord": [
      44.66,
      29.4
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-09-11 23:48 UTC",
    "reconnectCoord": [
      43.87,
      31.54
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 65,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 193
  },
  {
    "id": "GHOST-26-0910-E",
    "date": "2026-09-10",
    "month": "Sep",
    "dayLabel": "Sep 10",
    "daysAgo": 6,
    "icaoHex": "43C124",
    "registration": "ZZ664",
    "callsign": "TARTN22",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-09-10 01:50 UTC",
    "signalLossCoord": [
      44.48,
      30.0
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-09-10 02:32 UTC",
    "reconnectCoord": [
      44.49,
      29.87
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 42,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 54
  },
  {
    "id": "GHOST-26-0910-A",
    "date": "2026-09-10",
    "month": "Sep",
    "dayLabel": "Sep 10",
    "daysAgo": 6,
    "icaoHex": "1540C2",
    "registration": "RF-64514",
    "callsign": "RSD902",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-10 04:57 UTC",
    "signalLossCoord": [
      55.4,
      20.15
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-09-10 06:05 UTC",
    "reconnectCoord": [
      59.51,
      25.3
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 68,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 65
  },
  {
    "id": "GHOST-26-0909-B",
    "date": "2026-09-09",
    "month": "Sep",
    "dayLabel": "Sep 09",
    "daysAgo": 7,
    "icaoHex": "1540A2",
    "registration": "RF-85655",
    "callsign": "RFF7022",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-09 07:04 UTC",
    "signalLossCoord": [
      54.77,
      19.9
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-09-09 08:06 UTC",
    "reconnectCoord": [
      59.04,
      26.48
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 62,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 76
  },
  {
    "id": "GHOST-26-0908-C",
    "date": "2026-09-08",
    "month": "Sep",
    "dayLabel": "Sep 08",
    "daysAgo": 8,
    "icaoHex": "4A81DF",
    "registration": "102003",
    "callsign": "SVF624",
    "type": "Gulfstream S102B Korpen (ELINT)",
    "operator": "Swedish Air Force (Flygvapnet 72nd Sqn)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-09-08 10:11 UTC",
    "signalLossCoord": [
      56.44,
      19.35
    ],
    "signalLossLocation": "Central Baltic Basin, 40nm E of Gotland Island",
    "lastKnownAlt": "41,000 ft",
    "lastKnownSpeed": "430 kts",
    "lastKnownHeading": "190\u00b0",
    "reconnectTime": "2026-09-08 11:02 UTC",
    "reconnectCoord": [
      54.81,
      19.06
    ],
    "reconnectLocation": "35nm W of Baltiysk naval citadel",
    "gapMinutes": 51,
    "status": "RECONNECTED",
    "explanations": [
      "Severe GNSS jamming envelope reported over Baltic Sea",
      "Tactical antenna switching during multi-band signal intercept",
      "Receiver handoff discontinuity between Swedish and Polish networks"
    ],
    "rawPingsCount": 87
  },
  {
    "id": "GHOST-26-0906-D",
    "date": "2026-09-06",
    "month": "Sep",
    "dayLabel": "Sep 06",
    "daysAgo": 10,
    "icaoHex": "7301F4",
    "registration": "EP-SIH",
    "callsign": "FARS9950",
    "type": "Boeing 747-2J9F (Heavy Military Cargo)",
    "operator": "Fars Air Qeshm / IRIAF Logistics",
    "corridorId": "PGUL",
    "corridorName": "Persian Gulf & Strait of Hormuz",
    "signalLossTime": "2026-09-06 13:18 UTC",
    "signalLossCoord": [
      27.06,
      55.6
    ],
    "signalLossLocation": "Strait of Hormuz westbound choke point near Qeshm",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "480 kts",
    "lastKnownHeading": "315\u00b0",
    "reconnectTime": "2026-09-06 14:03 UTC",
    "reconnectCoord": [
      32.93,
      46.04
    ],
    "reconnectLocation": "Iran-Iraq border sector near Mehran",
    "gapMinutes": 45,
    "status": "RECONNECTED",
    "explanations": [
      "Zagros mountain range radar shadowing",
      "Operational transponder deactivation during weapons/materiel corridor",
      "Terrestrial ADS-B receiver outage along southern Zagros flight corridor"
    ],
    "rawPingsCount": 98
  },
  {
    "id": "GHOST-26-0905-E",
    "date": "2026-09-05",
    "month": "Sep",
    "dayLabel": "Sep 05",
    "daysAgo": 11,
    "icaoHex": "7806B2",
    "registration": "20142",
    "callsign": "PLAN88",
    "type": "Shaanxi Y-9JB / GX-8 (ELINT Reconnaissance)",
    "operator": "PLA Navy Naval Aviation (PLAN)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-09-05 16:25 UTC",
    "signalLossCoord": [
      21.68,
      119.15
    ],
    "signalLossLocation": "SW Taiwan Air Defense Identification Zone (ADIZ)",
    "lastKnownAlt": "21,000 ft",
    "lastKnownSpeed": "320 kts",
    "lastKnownHeading": "140\u00b0",
    "reconnectTime": "2026-09-05 17:13 UTC",
    "reconnectCoord": [
      20.5,
      121.12
    ],
    "reconnectLocation": "Luzon Strait / Bashi Channel International Waterway",
    "gapMinutes": 48,
    "status": "RECONNECTED",
    "explanations": [
      "Low-altitude terrain/wave masking below coastal radar line-of-sight",
      "Intentional tactical transponder toggle during ADIZ transit",
      "Terrestrial receiver transition gap between Kaohsiung and Luzon stations"
    ],
    "rawPingsCount": 109
  },
  {
    "id": "GHOST-26-0903-A",
    "date": "2026-09-03",
    "month": "Sep",
    "dayLabel": "Sep 03",
    "daysAgo": 13,
    "icaoHex": "7902B1",
    "registration": "30251",
    "callsign": "CHENGDU09",
    "type": "Shaanxi KJ-500 (AEW&C Radar Early Warning)",
    "operator": "PLA Air Force (PLAAF)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-09-03 19:32 UTC",
    "signalLossCoord": [
      22.0,
      118.4
    ],
    "signalLossLocation": "Taiwan Strait Median Line Southern Extension",
    "lastKnownAlt": "27,000 ft",
    "lastKnownSpeed": "340 kts",
    "lastKnownHeading": "175\u00b0",
    "reconnectTime": "2026-09-03 20:40 UTC",
    "reconnectCoord": [
      20.58,
      120.1
    ],
    "reconnectLocation": "Bashi Channel International Maritime Gap",
    "gapMinutes": 68,
    "status": "RECONNECTED",
    "explanations": [
      "Low-observable electronic patrol profile",
      "High-density radar jamming corridor over Taiwan southern approaches",
      "Receiver blind zone between offshore Penghu and northern Luzon"
    ],
    "rawPingsCount": 120
  },
  {
    "id": "GHOST-26-0902-B",
    "date": "2026-09-02",
    "month": "Sep",
    "dayLabel": "Sep 02",
    "daysAgo": 14,
    "icaoHex": "33FD48",
    "registration": "MM62303",
    "callsign": "PERSEO72",
    "type": "Gulfstream G550 CAEW (Conformal AEW)",
    "operator": "Italian Air Force (Aeronautica Militare 14th Wing)",
    "corridorId": "EMED",
    "corridorName": "Eastern Mediterranean & Levant",
    "signalLossTime": "2026-09-02 22:39 UTC",
    "signalLossCoord": [
      35.02,
      33.45
    ],
    "signalLossLocation": "60nm S of Limassol, Offshore Cyprus Waters",
    "lastKnownAlt": "39,000 ft",
    "lastKnownSpeed": "440 kts",
    "lastKnownHeading": "090\u00b0",
    "reconnectTime": "2026-09-02 23:21 UTC",
    "reconnectCoord": [
      34.8,
      35.58
    ],
    "reconnectLocation": "40nm W of Beirut / Tartus Maritime Frontier",
    "gapMinutes": 42,
    "status": "RECONNECTED",
    "explanations": [
      "High-power Syrian coastal GNSS denial and spoofing zone",
      "Tactical antenna pattern shift during eastern Mediterranean orbit",
      "Maritime feeder dead zone between Cyprus ground receiver and Israeli radar"
    ],
    "rawPingsCount": 131
  },
  {
    "id": "GHOST-26-0831-C",
    "date": "2026-08-31",
    "month": "Aug",
    "dayLabel": "Aug 31",
    "daysAgo": 16,
    "icaoHex": "AE541A",
    "registration": "10-2045",
    "callsign": "FORTE12",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-31 01:46 UTC",
    "signalLossCoord": [
      43.89,
      32.3
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-08-31 03:41 UTC",
    "reconnectCoord": [
      43.47,
      35.96
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 115,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 142
  },
  {
    "id": "GHOST-26-0830-D",
    "date": "2026-08-30",
    "month": "Aug",
    "dayLabel": "Aug 30",
    "daysAgo": 17,
    "icaoHex": "AE01D7",
    "registration": "11-5731",
    "callsign": "JAKE31",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-30 04:53 UTC",
    "signalLossCoord": [
      44.48,
      31.5
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-08-30 06:28 UTC",
    "reconnectCoord": [
      44.14,
      34.16
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 95,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 153
  },
  {
    "id": "GHOST-26-0828-E",
    "date": "2026-08-28",
    "month": "Aug",
    "dayLabel": "Aug 28",
    "daysAgo": 19,
    "icaoHex": "AE6860",
    "registration": "169542",
    "callsign": "PK411",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-28 07:00 UTC",
    "signalLossCoord": [
      44.78,
      29.75
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-08-28 07:58 UTC",
    "reconnectCoord": [
      43.96,
      31.82
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 58,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 164
  },
  {
    "id": "GHOST-26-0826-A",
    "date": "2026-08-26",
    "month": "Aug",
    "dayLabel": "Aug 26",
    "daysAgo": 21,
    "icaoHex": "43C128",
    "registration": "ZZ664",
    "callsign": "TARTN25",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-26 10:07 UTC",
    "signalLossCoord": [
      44.6,
      29.35
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-08-26 10:42 UTC",
    "reconnectCoord": [
      44.59,
      29.35
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 35,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 175
  },
  {
    "id": "GHOST-26-0824-B",
    "date": "2026-08-24",
    "month": "Aug",
    "dayLabel": "Aug 24",
    "daysAgo": 23,
    "icaoHex": "1540C1",
    "registration": "RF-64514",
    "callsign": "RSD901",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-08-24 13:14 UTC",
    "signalLossCoord": [
      55.52,
      19.5
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-08-24 14:36 UTC",
    "reconnectCoord": [
      59.61,
      24.78
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 82,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 186
  },
  {
    "id": "GHOST-26-0822-C",
    "date": "2026-08-22",
    "month": "Aug",
    "dayLabel": "Aug 22",
    "daysAgo": 25,
    "icaoHex": "1540A5",
    "registration": "RF-85655",
    "callsign": "RFF7011",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-08-22 16:21 UTC",
    "signalLossCoord": [
      54.89,
      20.25
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-08-22 17:15 UTC",
    "reconnectCoord": [
      59.13,
      26.76
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 54,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 197
  },
  {
    "id": "GHOST-26-0820-D",
    "date": "2026-08-20",
    "month": "Aug",
    "dayLabel": "Aug 20",
    "daysAgo": 27,
    "icaoHex": "4A81DE",
    "registration": "102003",
    "callsign": "SVF623",
    "type": "Gulfstream S102B Korpen (ELINT)",
    "operator": "Swedish Air Force (Flygvapnet 72nd Sqn)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-08-20 19:28 UTC",
    "signalLossCoord": [
      56.56,
      19.7
    ],
    "signalLossLocation": "Central Baltic Basin, 40nm E of Gotland Island",
    "lastKnownAlt": "41,000 ft",
    "lastKnownSpeed": "430 kts",
    "lastKnownHeading": "190\u00b0",
    "reconnectTime": "2026-08-20 20:11 UTC",
    "reconnectCoord": [
      54.91,
      19.34
    ],
    "reconnectLocation": "35nm W of Baltiysk naval citadel",
    "gapMinutes": 43,
    "status": "RECONNECTED",
    "explanations": [
      "Severe GNSS jamming envelope reported over Baltic Sea",
      "Tactical antenna switching during multi-band signal intercept",
      "Receiver handoff discontinuity between Swedish and Polish networks"
    ],
    "rawPingsCount": 58
  },
  {
    "id": "GHOST-26-0819-E",
    "date": "2026-08-19",
    "month": "Aug",
    "dayLabel": "Aug 19",
    "daysAgo": 28,
    "icaoHex": "7301F6",
    "registration": "EP-SIH",
    "callsign": "FARS9954",
    "type": "Boeing 747-2J9F (Heavy Military Cargo)",
    "operator": "Fars Air Qeshm / IRIAF Logistics",
    "corridorId": "PGUL",
    "corridorName": "Persian Gulf & Strait of Hormuz",
    "signalLossTime": "2026-08-19 22:35 UTC",
    "signalLossCoord": [
      27.18,
      55.95
    ],
    "signalLossLocation": "Strait of Hormuz westbound choke point near Qeshm",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "480 kts",
    "lastKnownHeading": "315\u00b0",
    "reconnectTime": "2026-08-19 23:39 UTC",
    "reconnectCoord": [
      33.02,
      46.32
    ],
    "reconnectLocation": "Iran-Iraq border sector near Mehran",
    "gapMinutes": 64,
    "status": "RECONNECTED",
    "explanations": [
      "Zagros mountain range radar shadowing",
      "Operational transponder deactivation during weapons/materiel corridor",
      "Terrestrial ADS-B receiver outage along southern Zagros flight corridor"
    ],
    "rawPingsCount": 69
  },
  {
    "id": "GHOST-26-0817-A",
    "date": "2026-08-17",
    "month": "Aug",
    "dayLabel": "Aug 17",
    "daysAgo": 30,
    "icaoHex": "7806A8",
    "registration": "20142",
    "callsign": "PLAN82",
    "type": "Shaanxi Y-9JB / GX-8 (ELINT Reconnaissance)",
    "operator": "PLA Navy Naval Aviation (PLAN)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-08-17 01:42 UTC",
    "signalLossCoord": [
      21.8,
      119.5
    ],
    "signalLossLocation": "SW Taiwan Air Defense Identification Zone (ADIZ)",
    "lastKnownAlt": "21,000 ft",
    "lastKnownSpeed": "320 kts",
    "lastKnownHeading": "140\u00b0",
    "reconnectTime": "2026-08-17 02:14 UTC",
    "reconnectCoord": [
      20.6,
      121.4
    ],
    "reconnectLocation": "Luzon Strait / Bashi Channel International Waterway",
    "gapMinutes": 32,
    "status": "RECONNECTED",
    "explanations": [
      "Low-altitude terrain/wave masking below coastal radar line-of-sight",
      "Intentional tactical transponder toggle during ADIZ transit",
      "Terrestrial receiver transition gap between Kaohsiung and Luzon stations"
    ],
    "rawPingsCount": 80
  },
  {
    "id": "GHOST-26-0815-B",
    "date": "2026-08-15",
    "month": "Aug",
    "dayLabel": "Aug 15",
    "daysAgo": 32,
    "icaoHex": "7902C5",
    "registration": "30251",
    "callsign": "CHENGDU14",
    "type": "Shaanxi KJ-500 (AEW&C Radar Early Warning)",
    "operator": "PLA Air Force (PLAAF)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-08-15 04:49 UTC",
    "signalLossCoord": [
      22.12,
      118.75
    ],
    "signalLossLocation": "Taiwan Strait Median Line Southern Extension",
    "lastKnownAlt": "27,000 ft",
    "lastKnownSpeed": "340 kts",
    "lastKnownHeading": "175\u00b0",
    "reconnectTime": "2026-08-15 05:45 UTC",
    "reconnectCoord": [
      20.68,
      120.38
    ],
    "reconnectLocation": "Bashi Channel International Maritime Gap",
    "gapMinutes": 56,
    "status": "RECONNECTED",
    "explanations": [
      "Low-observable electronic patrol profile",
      "High-density radar jamming corridor over Taiwan southern approaches",
      "Receiver blind zone between offshore Penghu and northern Luzon"
    ],
    "rawPingsCount": 91
  },
  {
    "id": "GHOST-26-0813-C",
    "date": "2026-08-13",
    "month": "Aug",
    "dayLabel": "Aug 13",
    "daysAgo": 34,
    "icaoHex": "33FD42",
    "registration": "MM62303",
    "callsign": "PERSEO71",
    "type": "Gulfstream G550 CAEW (Conformal AEW)",
    "operator": "Italian Air Force (Aeronautica Militare 14th Wing)",
    "corridorId": "EMED",
    "corridorName": "Eastern Mediterranean & Levant",
    "signalLossTime": "2026-08-13 07:56 UTC",
    "signalLossCoord": [
      35.14,
      32.8
    ],
    "signalLossLocation": "60nm S of Limassol, Offshore Cyprus Waters",
    "lastKnownAlt": "39,000 ft",
    "lastKnownSpeed": "440 kts",
    "lastKnownHeading": "090\u00b0",
    "reconnectTime": "2026-08-13 08:57 UTC",
    "reconnectCoord": [
      34.89,
      35.06
    ],
    "reconnectLocation": "40nm W of Beirut / Tartus Maritime Frontier",
    "gapMinutes": 61,
    "status": "RECONNECTED",
    "explanations": [
      "High-power Syrian coastal GNSS denial and spoofing zone",
      "Tactical antenna pattern shift during eastern Mediterranean orbit",
      "Maritime feeder dead zone between Cyprus ground receiver and Israeli radar"
    ],
    "rawPingsCount": 102
  },
  {
    "id": "GHOST-26-0811-D",
    "date": "2026-08-11",
    "month": "Aug",
    "dayLabel": "Aug 11",
    "daysAgo": 36,
    "icaoHex": "AE5420",
    "registration": "10-2045",
    "callsign": "FORTE11",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-11 10:03 UTC",
    "signalLossCoord": [
      44.01,
      31.65
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-08-11 11:51 UTC",
    "reconnectCoord": [
      43.57,
      35.44
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 108,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 113
  },
  {
    "id": "GHOST-26-0809-E",
    "date": "2026-08-09",
    "month": "Aug",
    "dayLabel": "Aug 09",
    "daysAgo": 38,
    "icaoHex": "AE01D5",
    "registration": "11-5731",
    "callsign": "HOMER59",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-09 13:10 UTC",
    "signalLossCoord": [
      43.8,
      31.85
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-08-09 14:34 UTC",
    "reconnectCoord": [
      43.59,
      34.44
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 84,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 124
  },
  {
    "id": "GHOST-26-0807-A",
    "date": "2026-08-07",
    "month": "Aug",
    "dayLabel": "Aug 07",
    "daysAgo": 40,
    "icaoHex": "AE67B2",
    "registration": "169542",
    "callsign": "TRIDENT11",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-07 16:17 UTC",
    "signalLossCoord": [
      44.9,
      30.1
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-08-07 17:29 UTC",
    "reconnectCoord": [
      44.06,
      32.1
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 72,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 135
  },
  {
    "id": "GHOST-26-0805-B",
    "date": "2026-08-05",
    "month": "Aug",
    "dayLabel": "Aug 05",
    "daysAgo": 42,
    "icaoHex": "43C124",
    "registration": "ZZ664",
    "callsign": "TARTN22",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-08-05 19:24 UTC",
    "signalLossCoord": [
      44.72,
      29.7
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-08-05 19:52 UTC",
    "reconnectCoord": [
      44.69,
      29.63
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 28,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 146
  },
  {
    "id": "GHOST-26-0803-C",
    "date": "2026-08-03",
    "month": "Aug",
    "dayLabel": "Aug 03",
    "daysAgo": 44,
    "icaoHex": "1540C2",
    "registration": "RF-64514",
    "callsign": "RSD902",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-08-03 22:31 UTC",
    "signalLossCoord": [
      54.84,
      19.85
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-08-03 23:44 UTC",
    "reconnectCoord": [
      59.06,
      25.06
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 73,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 157
  },
  {
    "id": "GHOST-26-0801-D",
    "date": "2026-08-01",
    "month": "Aug",
    "dayLabel": "Aug 01",
    "daysAgo": 46,
    "icaoHex": "1540A2",
    "registration": "RF-85655",
    "callsign": "RFF7022",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-08-01 01:38 UTC",
    "signalLossCoord": [
      55.01,
      19.6
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-08-01 02:47 UTC",
    "reconnectCoord": [
      59.23,
      26.24
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 69,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 168
  },
  {
    "id": "GHOST-26-0730-E",
    "date": "2026-07-30",
    "month": "Jul",
    "dayLabel": "Jul 30",
    "daysAgo": 48,
    "icaoHex": "4A81DF",
    "registration": "102003",
    "callsign": "SVF624",
    "type": "Gulfstream S102B Korpen (ELINT)",
    "operator": "Swedish Air Force (Flygvapnet 72nd Sqn)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-07-30 04:45 UTC",
    "signalLossCoord": [
      56.68,
      19.05
    ],
    "signalLossLocation": "Central Baltic Basin, 40nm E of Gotland Island",
    "lastKnownAlt": "41,000 ft",
    "lastKnownSpeed": "430 kts",
    "lastKnownHeading": "190\u00b0",
    "reconnectTime": "2026-07-30 05:23 UTC",
    "reconnectCoord": [
      55.0,
      18.82
    ],
    "reconnectLocation": "35nm W of Baltiysk naval citadel",
    "gapMinutes": 38,
    "status": "RECONNECTED",
    "explanations": [
      "Severe GNSS jamming envelope reported over Baltic Sea",
      "Tactical antenna switching during multi-band signal intercept",
      "Receiver handoff discontinuity between Swedish and Polish networks"
    ],
    "rawPingsCount": 179
  },
  {
    "id": "GHOST-26-0728-A",
    "date": "2026-07-28",
    "month": "Jul",
    "dayLabel": "Jul 28",
    "daysAgo": 50,
    "icaoHex": "7301F4",
    "registration": "EP-SIH",
    "callsign": "FARS9952",
    "type": "Boeing 747-2J9F (Heavy Military Cargo)",
    "operator": "Fars Air Qeshm / IRIAF Logistics",
    "corridorId": "PGUL",
    "corridorName": "Persian Gulf & Strait of Hormuz",
    "signalLossTime": "2026-07-28 07:52 UTC",
    "signalLossCoord": [
      26.5,
      55.3
    ],
    "signalLossLocation": "Strait of Hormuz westbound choke point near Qeshm",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "480 kts",
    "lastKnownHeading": "315\u00b0",
    "reconnectTime": "2026-07-28 08:50 UTC",
    "reconnectCoord": [
      32.48,
      45.8
    ],
    "reconnectLocation": "Iran-Iraq border sector near Mehran",
    "gapMinutes": 58,
    "status": "RECONNECTED",
    "explanations": [
      "Zagros mountain range radar shadowing",
      "Operational transponder deactivation during weapons/materiel corridor",
      "Terrestrial ADS-B receiver outage along southern Zagros flight corridor"
    ],
    "rawPingsCount": 190
  },
  {
    "id": "GHOST-26-0726-B",
    "date": "2026-07-26",
    "month": "Jul",
    "dayLabel": "Jul 26",
    "daysAgo": 52,
    "icaoHex": "7806B2",
    "registration": "20142",
    "callsign": "PLAN91",
    "type": "Shaanxi Y-9JB / GX-8 (ELINT Reconnaissance)",
    "operator": "PLA Navy Naval Aviation (PLAN)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-07-26 10:59 UTC",
    "signalLossCoord": [
      21.92,
      119.85
    ],
    "signalLossLocation": "SW Taiwan Air Defense Identification Zone (ADIZ)",
    "lastKnownAlt": "21,000 ft",
    "lastKnownSpeed": "320 kts",
    "lastKnownHeading": "140\u00b0",
    "reconnectTime": "2026-07-26 11:55 UTC",
    "reconnectCoord": [
      20.7,
      121.68
    ],
    "reconnectLocation": "Luzon Strait / Bashi Channel International Waterway",
    "gapMinutes": 56,
    "status": "RECONNECTED",
    "explanations": [
      "Low-altitude terrain/wave masking below coastal radar line-of-sight",
      "Intentional tactical transponder toggle during ADIZ transit",
      "Terrestrial receiver transition gap between Kaohsiung and Luzon stations"
    ],
    "rawPingsCount": 51
  },
  {
    "id": "GHOST-26-0724-C",
    "date": "2026-07-24",
    "month": "Jul",
    "dayLabel": "Jul 24",
    "daysAgo": 54,
    "icaoHex": "7902B1",
    "registration": "30251",
    "callsign": "CHENGDU09",
    "type": "Shaanxi KJ-500 (AEW&C Radar Early Warning)",
    "operator": "PLA Air Force (PLAAF)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-07-24 13:06 UTC",
    "signalLossCoord": [
      22.24,
      119.1
    ],
    "signalLossLocation": "Taiwan Strait Median Line Southern Extension",
    "lastKnownAlt": "27,000 ft",
    "lastKnownSpeed": "340 kts",
    "lastKnownHeading": "175\u00b0",
    "reconnectTime": "2026-07-24 13:51 UTC",
    "reconnectCoord": [
      20.77,
      120.66
    ],
    "reconnectLocation": "Bashi Channel International Maritime Gap",
    "gapMinutes": 45,
    "status": "RECONNECTED",
    "explanations": [
      "Low-observable electronic patrol profile",
      "High-density radar jamming corridor over Taiwan southern approaches",
      "Receiver blind zone between offshore Penghu and northern Luzon"
    ],
    "rawPingsCount": 62
  },
  {
    "id": "GHOST-26-0722-D",
    "date": "2026-07-22",
    "month": "Jul",
    "dayLabel": "Jul 22",
    "daysAgo": 56,
    "icaoHex": "33FD48",
    "registration": "MM62303",
    "callsign": "PERSEO72",
    "type": "Gulfstream G550 CAEW (Conformal AEW)",
    "operator": "Italian Air Force (Aeronautica Militare 14th Wing)",
    "corridorId": "EMED",
    "corridorName": "Eastern Mediterranean & Levant",
    "signalLossTime": "2026-07-22 16:13 UTC",
    "signalLossCoord": [
      35.26,
      33.15
    ],
    "signalLossLocation": "60nm S of Limassol, Offshore Cyprus Waters",
    "lastKnownAlt": "39,000 ft",
    "lastKnownSpeed": "440 kts",
    "lastKnownHeading": "090\u00b0",
    "reconnectTime": "2026-07-22 17:05 UTC",
    "reconnectCoord": [
      34.99,
      35.34
    ],
    "reconnectLocation": "40nm W of Beirut / Tartus Maritime Frontier",
    "gapMinutes": 52,
    "status": "RECONNECTED",
    "explanations": [
      "High-power Syrian coastal GNSS denial and spoofing zone",
      "Tactical antenna pattern shift during eastern Mediterranean orbit",
      "Maritime feeder dead zone between Cyprus ground receiver and Israeli radar"
    ],
    "rawPingsCount": 73
  },
  {
    "id": "GHOST-26-0720-E",
    "date": "2026-07-20",
    "month": "Jul",
    "dayLabel": "Jul 20",
    "daysAgo": 58,
    "icaoHex": "AE541C",
    "registration": "10-2045",
    "callsign": "FORTE10",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-07-20 19:20 UTC",
    "signalLossCoord": [
      44.13,
      32.0
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-07-20 20:52 UTC",
    "reconnectCoord": [
      43.66,
      35.72
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 92,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 84
  },
  {
    "id": "GHOST-26-0718-A",
    "date": "2026-07-18",
    "month": "Jul",
    "dayLabel": "Jul 18",
    "daysAgo": 60,
    "icaoHex": "AE54CE",
    "registration": "11-5731",
    "callsign": "HOMER41",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-07-18 22:27 UTC",
    "signalLossCoord": [
      43.92,
      31.2
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-07-18 23:41 UTC",
    "reconnectCoord": [
      43.69,
      33.92
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 74,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 95
  },
  {
    "id": "GHOST-26-0716-B",
    "date": "2026-07-16",
    "month": "Jul",
    "dayLabel": "Jul 16",
    "daysAgo": 62,
    "icaoHex": "AE6862",
    "registration": "169542",
    "callsign": "PK422",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-07-16 01:34 UTC",
    "signalLossCoord": [
      45.02,
      29.45
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-07-16 02:39 UTC",
    "reconnectCoord": [
      44.16,
      31.58
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 65,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 106
  },
  {
    "id": "GHOST-26-0714-C",
    "date": "2026-07-14",
    "month": "Jul",
    "dayLabel": "Jul 14",
    "daysAgo": 64,
    "icaoHex": "43C128",
    "registration": "ZZ664",
    "callsign": "TARTN25",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-07-14 04:41 UTC",
    "signalLossCoord": [
      44.84,
      30.05
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-07-14 05:23 UTC",
    "reconnectCoord": [
      44.78,
      29.91
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 42,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 117
  },
  {
    "id": "GHOST-26-0712-D",
    "date": "2026-07-12",
    "month": "Jul",
    "dayLabel": "Jul 12",
    "daysAgo": 66,
    "icaoHex": "1540C1",
    "registration": "RF-64514",
    "callsign": "RSD901",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-07-12 07:48 UTC",
    "signalLossCoord": [
      54.96,
      20.2
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-07-12 08:56 UTC",
    "reconnectCoord": [
      59.16,
      25.34
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 68,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 128
  },
  {
    "id": "GHOST-26-0710-E",
    "date": "2026-07-10",
    "month": "Jul",
    "dayLabel": "Jul 10",
    "daysAgo": 68,
    "icaoHex": "1540A5",
    "registration": "RF-85655",
    "callsign": "RFF7011",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-07-10 10:55 UTC",
    "signalLossCoord": [
      55.13,
      19.95
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-07-10 11:57 UTC",
    "reconnectCoord": [
      59.32,
      26.52
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 62,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 139
  },
  {
    "id": "GHOST-26-0708-A",
    "date": "2026-07-08",
    "month": "Jul",
    "dayLabel": "Jul 08",
    "daysAgo": 70,
    "icaoHex": "4A81DE",
    "registration": "102003",
    "callsign": "SVF623",
    "type": "Gulfstream S102B Korpen (ELINT)",
    "operator": "Swedish Air Force (Flygvapnet 72nd Sqn)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-07-08 13:02 UTC",
    "signalLossCoord": [
      56.8,
      19.4
    ],
    "signalLossLocation": "Central Baltic Basin, 40nm E of Gotland Island",
    "lastKnownAlt": "41,000 ft",
    "lastKnownSpeed": "430 kts",
    "lastKnownHeading": "190\u00b0",
    "reconnectTime": "2026-07-08 13:53 UTC",
    "reconnectCoord": [
      55.1,
      19.1
    ],
    "reconnectLocation": "35nm W of Baltiysk naval citadel",
    "gapMinutes": 51,
    "status": "RECONNECTED",
    "explanations": [
      "Severe GNSS jamming envelope reported over Baltic Sea",
      "Tactical antenna switching during multi-band signal intercept",
      "Receiver handoff discontinuity between Swedish and Polish networks"
    ],
    "rawPingsCount": 150
  },
  {
    "id": "GHOST-26-0706-B",
    "date": "2026-07-06",
    "month": "Jul",
    "dayLabel": "Jul 06",
    "daysAgo": 72,
    "icaoHex": "7301F6",
    "registration": "EP-SIH",
    "callsign": "FARS9950",
    "type": "Boeing 747-2J9F (Heavy Military Cargo)",
    "operator": "Fars Air Qeshm / IRIAF Logistics",
    "corridorId": "PGUL",
    "corridorName": "Persian Gulf & Strait of Hormuz",
    "signalLossTime": "2026-07-06 16:09 UTC",
    "signalLossCoord": [
      26.62,
      55.65
    ],
    "signalLossLocation": "Strait of Hormuz westbound choke point near Qeshm",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "480 kts",
    "lastKnownHeading": "315\u00b0",
    "reconnectTime": "2026-07-06 16:54 UTC",
    "reconnectCoord": [
      32.58,
      46.08
    ],
    "reconnectLocation": "Iran-Iraq border sector near Mehran",
    "gapMinutes": 45,
    "status": "RECONNECTED",
    "explanations": [
      "Zagros mountain range radar shadowing",
      "Operational transponder deactivation during weapons/materiel corridor",
      "Terrestrial ADS-B receiver outage along southern Zagros flight corridor"
    ],
    "rawPingsCount": 161
  },
  {
    "id": "GHOST-26-0704-C",
    "date": "2026-07-04",
    "month": "Jul",
    "dayLabel": "Jul 04",
    "daysAgo": 74,
    "icaoHex": "7806A8",
    "registration": "20142",
    "callsign": "PLAN88",
    "type": "Shaanxi Y-9JB / GX-8 (ELINT Reconnaissance)",
    "operator": "PLA Navy Naval Aviation (PLAN)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-07-04 19:16 UTC",
    "signalLossCoord": [
      22.04,
      119.2
    ],
    "signalLossLocation": "SW Taiwan Air Defense Identification Zone (ADIZ)",
    "lastKnownAlt": "21,000 ft",
    "lastKnownSpeed": "320 kts",
    "lastKnownHeading": "140\u00b0",
    "reconnectTime": "2026-07-04 20:04 UTC",
    "reconnectCoord": [
      20.79,
      121.16
    ],
    "reconnectLocation": "Luzon Strait / Bashi Channel International Waterway",
    "gapMinutes": 48,
    "status": "RECONNECTED",
    "explanations": [
      "Low-altitude terrain/wave masking below coastal radar line-of-sight",
      "Intentional tactical transponder toggle during ADIZ transit",
      "Terrestrial receiver transition gap between Kaohsiung and Luzon stations"
    ],
    "rawPingsCount": 172
  },
  {
    "id": "GHOST-26-0702-D",
    "date": "2026-07-02",
    "month": "Jul",
    "dayLabel": "Jul 02",
    "daysAgo": 76,
    "icaoHex": "7902C5",
    "registration": "30251",
    "callsign": "CHENGDU14",
    "type": "Shaanxi KJ-500 (AEW&C Radar Early Warning)",
    "operator": "PLA Air Force (PLAAF)",
    "corridorId": "TWST",
    "corridorName": "Taiwan Strait & Bashi Channel",
    "signalLossTime": "2026-07-02 22:23 UTC",
    "signalLossCoord": [
      22.36,
      118.45
    ],
    "signalLossLocation": "Taiwan Strait Median Line Southern Extension",
    "lastKnownAlt": "27,000 ft",
    "lastKnownSpeed": "340 kts",
    "lastKnownHeading": "175\u00b0",
    "reconnectTime": "2026-07-02 23:31 UTC",
    "reconnectCoord": [
      20.87,
      120.14
    ],
    "reconnectLocation": "Bashi Channel International Maritime Gap",
    "gapMinutes": 68,
    "status": "RECONNECTED",
    "explanations": [
      "Low-observable electronic patrol profile",
      "High-density radar jamming corridor over Taiwan southern approaches",
      "Receiver blind zone between offshore Penghu and northern Luzon"
    ],
    "rawPingsCount": 183
  },
  {
    "id": "GHOST-26-0630-E",
    "date": "2026-06-30",
    "month": "Jun",
    "dayLabel": "Jun 30",
    "daysAgo": 78,
    "icaoHex": "33FD42",
    "registration": "MM62303",
    "callsign": "PERSEO71",
    "type": "Gulfstream G550 CAEW (Conformal AEW)",
    "operator": "Italian Air Force (Aeronautica Militare 14th Wing)",
    "corridorId": "EMED",
    "corridorName": "Eastern Mediterranean & Levant",
    "signalLossTime": "2026-06-30 01:30 UTC",
    "signalLossCoord": [
      34.58,
      33.5
    ],
    "signalLossLocation": "60nm S of Limassol, Offshore Cyprus Waters",
    "lastKnownAlt": "39,000 ft",
    "lastKnownSpeed": "440 kts",
    "lastKnownHeading": "090\u00b0",
    "reconnectTime": "2026-06-30 02:12 UTC",
    "reconnectCoord": [
      34.44,
      35.62
    ],
    "reconnectLocation": "40nm W of Beirut / Tartus Maritime Frontier",
    "gapMinutes": 42,
    "status": "RECONNECTED",
    "explanations": [
      "High-power Syrian coastal GNSS denial and spoofing zone",
      "Tactical antenna pattern shift during eastern Mediterranean orbit",
      "Maritime feeder dead zone between Cyprus ground receiver and Israeli radar"
    ],
    "rawPingsCount": 194
  },
  {
    "id": "GHOST-26-0628-A",
    "date": "2026-06-28",
    "month": "Jun",
    "dayLabel": "Jun 28",
    "daysAgo": 80,
    "icaoHex": "AE541A",
    "registration": "10-2045",
    "callsign": "FORTE14",
    "type": "Northrop Grumman RQ-4B Global Hawk (HALE ISR)",
    "operator": "USAF 9th Reconnaissance Wing",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-06-28 04:37 UTC",
    "signalLossCoord": [
      44.25,
      32.35
    ],
    "signalLossLocation": "70nm SW of Sevastopol, Central Black Sea",
    "lastKnownAlt": "53,500 ft",
    "lastKnownSpeed": "335 kts",
    "lastKnownHeading": "095\u00b0",
    "reconnectTime": "2026-06-28 06:01 UTC",
    "reconnectCoord": [
      43.76,
      36.0
    ],
    "reconnectLocation": "115nm S of Yalta, Turkish Maritime Border",
    "gapMinutes": 84,
    "status": "RECONNECTED",
    "explanations": [
      "High-altitude standoff orbit beyond coastal terrestrial receiver range",
      "Intense EW jamming lobe radiating from Crimean peninsula",
      "Tactical Mode-S transponder silence during strategic sensor collection",
      "Receiver geometry gap between Romanian and Turkish ground feeders"
    ],
    "rawPingsCount": 55
  },
  {
    "id": "GHOST-26-0626-B",
    "date": "2026-06-26",
    "month": "Jun",
    "dayLabel": "Jun 26",
    "daysAgo": 82,
    "icaoHex": "AE01D7",
    "registration": "11-5731",
    "callsign": "JAKE31",
    "type": "Boeing RC-135V Rivet Joint (SIGINT / ISR)",
    "operator": "USAF 55th Wing / Mildenhall Detachment",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-06-26 07:44 UTC",
    "signalLossCoord": [
      44.04,
      31.55
    ],
    "signalLossLocation": "85nm SW of Sevastopol, Western Black Sea Basin",
    "lastKnownAlt": "31,500 ft",
    "lastKnownSpeed": "420 kts",
    "lastKnownHeading": "085\u00b0",
    "reconnectTime": "2026-06-26 09:19 UTC",
    "reconnectCoord": [
      43.79,
      34.2
    ],
    "reconnectLocation": "110nm S of Yalta, Central Black Sea International Fairway",
    "gapMinutes": 95,
    "status": "RECONNECTED",
    "explanations": [
      "Low-level holding orbit below coastal ADS-B radar horizon",
      "Hostile Crimean coastal electronic warfare barrage corridor",
      "Tactical signal collection profile with squawk mitigation",
      "Receiver blind spot in central western international airspace"
    ],
    "rawPingsCount": 66
  },
  {
    "id": "GHOST-26-0624-C",
    "date": "2026-06-24",
    "month": "Jun",
    "dayLabel": "Jun 24",
    "daysAgo": 84,
    "icaoHex": "AE6860",
    "registration": "169542",
    "callsign": "PK411",
    "type": "Boeing P-8A Poseidon (Maritime Surveillance & ASW)",
    "operator": "United States Navy (USN VP-45)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-06-24 10:51 UTC",
    "signalLossCoord": [
      44.34,
      29.8
    ],
    "signalLossLocation": "Offshore Constanta & Danube Delta, Romanian Coast",
    "lastKnownAlt": "22,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "110\u00b0",
    "reconnectTime": "2026-06-24 11:49 UTC",
    "reconnectCoord": [
      43.61,
      31.86
    ],
    "reconnectLocation": "80nm W of Sevastopol in international airspace",
    "gapMinutes": 58,
    "status": "RECONNECTED",
    "explanations": [
      "Descent below radar horizon for maritime surface radar sweep",
      "Electronic spoofing & jamming originating from western Crimea",
      "Autonomous acoustic patrol pattern with intermittent Mode-S squawk"
    ],
    "rawPingsCount": 77
  },
  {
    "id": "GHOST-26-0622-D",
    "date": "2026-06-22",
    "month": "Jun",
    "dayLabel": "Jun 22",
    "daysAgo": 86,
    "icaoHex": "43C124",
    "registration": "ZZ664",
    "callsign": "TARTN22",
    "type": "Airbus KC2 Voyager (A330 MRTT Tanker)",
    "operator": "Royal Air Force (RAF 10/101 Sqn)",
    "corridorId": "BLKS",
    "corridorName": "Black Sea & Crimea Corridor",
    "signalLossTime": "2026-06-22 13:58 UTC",
    "signalLossCoord": [
      44.96,
      29.4
    ],
    "signalLossLocation": "Constanta Offshore Aerial Refueling Anchor Orbit",
    "lastKnownAlt": "26,000 ft",
    "lastKnownSpeed": "390 kts",
    "lastKnownHeading": "180\u00b0",
    "reconnectTime": "2026-06-22 14:33 UTC",
    "reconnectCoord": [
      44.88,
      29.39
    ],
    "reconnectLocation": "Same Racetrack Orbit Anchor Sector",
    "gapMinutes": 35,
    "status": "RECONNECTED",
    "explanations": [
      "Local Romanian coastal feeder antenna reset during refueling linkup",
      "Tactical squawk code re-assignment during multi-aircraft hookup",
      "Brief transponder suppression during classified NATO fighter top-off"
    ],
    "rawPingsCount": 88
  },
  {
    "id": "GHOST-26-0620-E",
    "date": "2026-06-20",
    "month": "Jun",
    "dayLabel": "Jun 20",
    "daysAgo": 88,
    "icaoHex": "1540C2",
    "registration": "RF-64514",
    "callsign": "RSD902",
    "type": "Tupolev Tu-214R (Multi-Mission SIGINT/ELINT)",
    "operator": "Russian Aerospace Forces (VKS)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-06-20 16:05 UTC",
    "signalLossCoord": [
      55.08,
      19.55
    ],
    "signalLossLocation": "25nm NW of Kaliningrad Chkalovsk Base",
    "lastKnownAlt": "29,000 ft",
    "lastKnownSpeed": "410 kts",
    "lastKnownHeading": "015\u00b0",
    "reconnectTime": "2026-06-20 17:27 UTC",
    "reconnectCoord": [
      59.25,
      24.82
    ],
    "reconnectLocation": "Gulf of Finland Corridor near Tallinn FIR",
    "gapMinutes": 82,
    "status": "RECONNECTED",
    "explanations": [
      "Electronic counter-measures corridor shielding Baltic transit",
      "Intentional transponder deactivation while skirting Swedish ADIZ",
      "Terrestrial receiver blind spot in Baltic international airway"
    ],
    "rawPingsCount": 99
  },
  {
    "id": "GHOST-26-0619-A",
    "date": "2026-06-19",
    "month": "Jun",
    "dayLabel": "Jun 19",
    "daysAgo": 89,
    "icaoHex": "1540A2",
    "registration": "RF-85655",
    "callsign": "RFF7022",
    "type": "Tupolev Tu-154M (State Executive Transport)",
    "operator": "Russian Special Flight Squadron (Rossiya)",
    "corridorId": "BALT",
    "corridorName": "Baltic Sea & Kaliningrad Frontier",
    "signalLossTime": "2026-06-19 19:12 UTC",
    "signalLossCoord": [
      54.45,
      19.3
    ],
    "signalLossLocation": "30nm NW of Kaliningrad Chkalovsk Naval Base",
    "lastKnownAlt": "18,000 ft",
    "lastKnownSpeed": "380 kts",
    "lastKnownHeading": "260\u00b0",
    "reconnectTime": "2026-06-19 20:06 UTC",
    "reconnectCoord": [
      58.78,
      26.0
    ],
    "reconnectLocation": "Gulf of Finland International Airway near Narva FIR",
    "gapMinutes": 54,
    "status": "RECONNECTED",
    "explanations": [
      "Baltic Sea GNSS navigation denial corridor",
      "Kaliningrad ADIZ handoff transponder blackout",
      "Ground feeder antenna density deficit over central Baltic waters"
    ],
    "rawPingsCount": 110
  }
];
