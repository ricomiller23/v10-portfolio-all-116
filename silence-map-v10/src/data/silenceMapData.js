export const GDELT_METRICS = {
  apiEndpoint: 'https://api.gdeltproject.org/api/v2/doc/doc?query=[KEYWORD]&mode=timelinevol&format=json',
  trailingWindowDays: 90,
  collapseThresholdPercent: 60.0,
  lastSyncTime: '2026-09-16 18:45 UTC'
};

export const TRACKED_REGIONS = [
  {
    id: 'SUD-DAR',
    name: 'Sudan (Darfur & Kordofan Fairways)',
    keywords: 'Sudan OR Darfur OR El Fasher OR RSF OR SAF',
    baselineWeeklyArticles: 4820,
    currentWeeklyArticles: 1350,
    relativeVolumePercent: 28.0,
    dropPercent: 72.0,
    sustainedDays: 18,
    status: 'CRITICAL SILENCE COLLAPSE',
    lat: 13.6,
    lon: 25.3,
    gdeltQueryUrl: 'https://api.gdeltproject.org/api/v2/doc/doc?query=Sudan%20Darfur&mode=artlist&format=html',
    netblocks: {
      hasDisruption: true,
      title: 'Confirmed Nationwide Telecom Blackout',
      source: 'NetBlocks Internet Shutdown Observatory',
      date: '2026-09-12',
      details: 'National connectivity collapsed to 12% of ordinary levels amid physical fighting around telecom switches in Khartoum and fuel exhaustion for generators in Nyala.'
    },
    weeklyHistory: [4900, 4850, 4780, 4650, 4200, 3100, 2200, 1600, 1350]
  },
  {
    id: 'MMR-RAK',
    name: 'Myanmar (Rakhine & Sagaing)',
    keywords: 'Myanmar OR Burma OR Rakhine OR Arakan OR Sagaing',
    baselineWeeklyArticles: 3100,
    currentWeeklyArticles: 1180,
    relativeVolumePercent: 38.1,
    dropPercent: 61.9,
    sustainedDays: 12,
    status: 'MAJOR SILENCE COLLAPSE',
    lat: 20.1,
    lon: 93.5,
    gdeltQueryUrl: 'https://api.gdeltproject.org/api/v2/doc/doc?query=Myanmar%20Rakhine&mode=artlist&format=html',
    netblocks: {
      hasDisruption: true,
      title: 'Nighttime Curfew Internet Shutdowns',
      source: 'NetBlocks Regional Feed',
      date: '2026-09-10',
      details: 'Scheduled mobile data blackouts enforced daily from 20:00 to 06:00 across 14 townships under martial law.'
    },
    weeklyHistory: [3200, 3150, 3050, 2900, 2400, 1900, 1500, 1300, 1180]
  },
  {
    id: 'SAH-BFA',
    name: 'Sahel (Burkina Faso & Mali Borderlands)',
    keywords: 'Burkina Faso OR Mali OR Sahel OR JNIM OR Wagner',
    baselineWeeklyArticles: 2450,
    currentWeeklyArticles: 980,
    relativeVolumePercent: 40.0,
    dropPercent: 60.0,
    sustainedDays: 9,
    status: 'ACTIVE SILENCE EVENT',
    lat: 14.5,
    lon: -1.2,
    gdeltQueryUrl: 'https://api.gdeltproject.org/api/v2/doc/doc?query=Burkina%20Faso%20Mali&mode=artlist&format=html',
    netblocks: {
      hasDisruption: true,
      title: 'Substation Sabotage Power Grid Collapse',
      source: 'NetBlocks Incident Report',
      date: '2026-09-08',
      details: 'Grid power supply lost to northern cellular towers following transmission pylon demolitions along the Mopti road.'
    },
    weeklyHistory: [2500, 2480, 2400, 2300, 1950, 1600, 1300, 1100, 980]
  },
  {
    id: 'DRC-KIV',
    name: 'Eastern DRC (North Kivu & Ituri)',
    keywords: 'DRC OR Congo OR Goma OR M23 OR Kivu',
    baselineWeeklyArticles: 3890,
    currentWeeklyArticles: 1940,
    relativeVolumePercent: 49.9,
    dropPercent: 50.1,
    sustainedDays: 6,
    status: 'ELEVATED ANOMALY',
    lat: -1.6,
    lon: 29.2,
    gdeltQueryUrl: 'https://api.gdeltproject.org/api/v2/doc/doc?query=Congo%20Kivu&mode=artlist&format=html',
    netblocks: {
      hasDisruption: false,
      title: 'Fiber Cable Landing Maintenance',
      source: 'NetBlocks Regional Scan',
      date: '2026-09-05',
      details: 'Minor latency degradation in Kinshasa/Goma microwave links; general IP routing operational.'
    },
    weeklyHistory: [3950, 3900, 3850, 3700, 3200, 2800, 2400, 2100, 1940]
  },
  {
    id: 'ARM-AZE',
    name: 'Syunik Corridor & Nagorno-Karabakh',
    keywords: 'Armenia OR Azerbaijan OR Syunik OR Karabakh',
    baselineWeeklyArticles: 1840,
    currentWeeklyArticles: 1220,
    relativeVolumePercent: 66.3,
    dropPercent: 33.7,
    sustainedDays: 2,
    status: 'NORMAL BASELINE VARIANCE',
    lat: 39.5,
    lon: 46.5,
    gdeltQueryUrl: 'https://api.gdeltproject.org/api/v2/doc/doc?query=Armenia%20Azerbaijan&mode=artlist&format=html',
    netblocks: {
      hasDisruption: false,
      title: 'Normal Connectivity Levels',
      source: 'NetBlocks Regional Scan',
      date: '2026-09-14',
      details: 'No national or regional connectivity outages detected.'
    },
    weeklyHistory: [1800, 1850, 1820, 1790, 1650, 1550, 1400, 1300, 1220]
  }
];
