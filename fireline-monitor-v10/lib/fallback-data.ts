import { FireEvent, SeasonStat, AirQualityReading, Hotspot } from "./definitions";

export const GLOBAL_COUNTERS = {
  activeNamedFires: 38,
  thermalDetections24h: 14820,
  usYtdAcres: 8540640,
  usLargeFireAcres: 2001930,
  europeSeasonHectares: 1200000,
  asOf: "2026-09-19T12:00:00Z",
};

export const FALLBACK_FIRES: FireEvent[] = [
  {
    id: "fire-cal-redwood-2026",
    slug: "redwood-complex-ca",
    name: "Redwood Complex Fire",
    country: "United States",
    admin1: "California",
    ignitionAt: "2026-09-12T14:30:00Z",
    status: "active",
    cause: "Under investigation",
    agency: "CAL FIRE / USFS Interagency",
    lat: 39.42,
    lon: -123.35,
    containmentPercent: 35,
    severityScore: 82,
    isSeed: true,
    revisions: [
      {
        id: "rev-redwood-sep19",
        fireId: "fire-cal-redwood-2026",
        sourceId: "wfigs",
        authorityName: "WFIGS Interagency Perimeters (ArcGIS)",
        asOfDate: "2026-09-19",
        areaPublished: 112400,
        areaUnit: "acre",
        areaHectares: 45487,
        method: "perimeter",
        isProvisional: true,
        documentUrl: "https://data-nifc.opendata.arcgis.com/"
      },
      {
        id: "rev-redwood-calfire-sep18",
        fireId: "fire-cal-redwood-2026",
        sourceId: "cal-fire",
        authorityName: "CAL FIRE Incident Status",
        asOfDate: "2026-09-18",
        areaPublished: 98500,
        areaUnit: "acre",
        areaHectares: 39861,
        method: "estimate",
        isProvisional: true,
        documentUrl: "https://www.fire.ca.gov/incidents"
      }
    ]
  },
  {
    id: "fire-spain-extremadura-2026",
    slug: "caceres-wildfire-spain",
    name: "Cáceres Sierra Wildfire",
    country: "Spain",
    admin1: "Extremadura",
    ignitionAt: "2026-08-28T11:00:00Z",
    status: "contained",
    cause: "Lightning strike",
    agency: "EFFIS / Copernicus EMS",
    lat: 39.81,
    lon: -6.12,
    containmentPercent: 95,
    severityScore: 64,
    isSeed: true,
    revisions: [
      {
        id: "rev-caceres-effis",
        fireId: "fire-spain-extremadura-2026",
        sourceId: "effis",
        authorityName: "EFFIS National Estimates (Copernicus)",
        asOfDate: "2026-09-15",
        areaPublished: 14200,
        areaUnit: "ha",
        areaHectares: 14200,
        method: "perimeter",
        isProvisional: false,
        documentUrl: "https://forest-fire.emergency.copernicus.eu/"
      }
    ]
  },
  {
    id: "fire-france-gironde-2026",
    slug: "gironde-pine-wildfire",
    name: "Gironde Pine Forest Wildfire",
    country: "France",
    admin1: "Nouvelle-Aquitaine",
    ignitionAt: "2026-08-14T09:00:00Z",
    status: "out",
    cause: "Accidental ignition",
    agency: "Sécurité Civile / EFFIS",
    lat: 44.52,
    lon: -0.74,
    containmentPercent: 100,
    severityScore: 45,
    isSeed: true,
    revisions: [
      {
        id: "rev-gironde-final",
        fireId: "fire-france-gironde-2026",
        sourceId: "effis",
        authorityName: "EFFIS Country Final Survey",
        asOfDate: "2026-09-01",
        areaPublished: 8900,
        areaUnit: "ha",
        areaHectares: 8900,
        method: "final",
        isProvisional: false,
        documentUrl: "https://forest-fire.emergency.copernicus.eu/"
      }
    ]
  }
];

export const FALLBACK_SEASON_STATS: SeasonStat[] = [
  {
    jurisdiction: "United States (National YTD)",
    seasonYear: 2026,
    firesCount: 56161,
    areaAcres: 8540640,
    areaHectares: 3456247,
    asOfDate: "2026-09-19",
    sourceName: "NIFC National Fire News & Statistics",
    pctOf10yrAvg: 147,
    isComparable10yr: true,
    notes: "Reported as 126% of 10-year average fire count and 147% of 10-year average acres burned."
  },
  {
    jurisdiction: "United States (Historical 2025)",
    seasonYear: 2025,
    firesCount: 77850,
    areaAcres: 5131474,
    areaHectares: 2076634,
    asOfDate: "2025-12-31",
    sourceName: "NIFC Historical Statistics Table",
    pctOf10yrAvg: 100,
    isComparable10yr: true,
    notes: "Historical benchmark year."
  },
  {
    jurisdiction: "Europe & North Africa",
    seasonYear: 2026,
    firesCount: 2840,
    areaAcres: 2965260,
    areaHectares: 1200000,
    asOfDate: "2026-09-16",
    sourceName: "Copernicus EMS / EFFIS Seasonal Trend",
    pctOf10yrAvg: 138,
    isComparable10yr: true,
    notes: "More than 1.2M hectares affected across EU and neighboring Mediterranean areas."
  },
  {
    jurisdiction: "Spain",
    seasonYear: 2026,
    firesCount: 420,
    areaAcres: 701748,
    areaHectares: 283988,
    asOfDate: "2026-09-15",
    sourceName: "EFFIS National Estimates (ISO3: ESP)",
    pctOf10yrAvg: 154,
    isComparable10yr: true,
    notes: "EFFIS mapped burned area estimates."
  },
  {
    jurisdiction: "France",
    seasonYear: 2026,
    firesCount: 290,
    areaAcres: 235452,
    areaHectares: 95284,
    asOfDate: "2026-09-15",
    sourceName: "EFFIS National Estimates (ISO3: FRA)",
    pctOf10yrAvg: 122,
    isComparable10yr: true,
    notes: "EFFIS mapped burned area estimates."
  }
];

export const FALLBACK_AIR_QUALITY: AirQualityReading[] = [
  {
    id: "aq-ukiah-ca",
    stationId: "sta-us-06045",
    stationName: "Ukiah Municipal Airport",
    sourceId: "openaq",
    observedAt: "2026-09-19T15:00:00Z",
    value: 168,
    scale: "us_epa_aqi",
    pollutant: "PM2.5",
    category: "Unhealthy"
  },
  {
    id: "aq-caceres-esp",
    stationId: "sta-es-10037",
    stationName: "Cáceres Plaza Mayor",
    sourceId: "cams",
    observedAt: "2026-09-19T14:00:00Z",
    value: 4,
    scale: "eu_eaqi",
    pollutant: "PM2.5",
    category: "Poor (Index 4/5)"
  },
  {
    id: "aq-bordeaux-fra",
    stationId: "sta-fr-33063",
    stationName: "Bordeaux Bastide",
    sourceId: "openaq",
    observedAt: "2026-09-19T14:30:00Z",
    value: 22.4,
    scale: "pm25_ugm3",
    pollutant: "PM2.5",
    category: "Moderate (Concentration)"
  }
];

export const FIRELINE_SOURCES = [
  { id: "nifc-stats", name: "NIFC Statistics", tier: "A", kind: "html", url: "https://www.nifc.gov/fire-information/statistics", cadence: "daily", enabled: true, licenceNote: "US Public Domain" },
  { id: "wfigs", name: "WFIGS Fire Perimeters", tier: "A", kind: "arcgis", url: "https://data-nifc.opendata.arcgis.com/", cadence: "hourly", enabled: true, licenceNote: "US Interagency Open Data" },
  { id: "cal-fire", name: "CAL FIRE Statistics & Incidents", tier: "A", kind: "html", url: "https://www.fire.ca.gov/our-impact/statistics", cadence: "daily", enabled: true, licenceNote: "State of California Public" },
  { id: "effis", name: "EFFIS Seasonal Trend & Estimates", tier: "A", kind: "api", url: "https://forest-fire.emergency.copernicus.eu/", cadence: "daily", enabled: true, licenceNote: "Copernicus Open Access" },
  { id: "copernicus-ems", name: "Copernicus EMS Rapid Mapping", tier: "A", kind: "html", url: "https://emergency.copernicus.eu/mapping", cadence: "event", enabled: true, licenceNote: "EU Open Data" },
  { id: "gdacs", name: "GDACS Alerts", tier: "B", kind: "api", url: "https://www.gdacs.org/xml/rss.xml", cadence: "realtime", enabled: true, licenceNote: "UN/EC Joint Initiative" },
  { id: "nasa-firms", name: "NASA FIRMS Active Fire", tier: "B", kind: "api", url: "https://firms.modaps.eosdis.nasa.gov/api/", cadence: "near-realtime", enabled: true, licenceNote: "NASA Earth Science Data" },
  { id: "ncei", name: "NOAA NCEI Wildfires", tier: "B", kind: "html", url: "https://www.ncei.noaa.gov/access/monitoring/wildfires/", cadence: "monthly", enabled: true, licenceNote: "NOAA Public Domain" },
  { id: "nws-heat", name: "NOAA CPC / NWS Alerts", tier: "A", kind: "api", url: "https://www.weather.gov/documentation/services-web-api", cadence: "realtime", enabled: true, licenceNote: "US NWS Open Access" },
  { id: "cwfis", name: "Canada CWFIS", tier: "A", kind: "api", url: "https://cwfis.cfs.nrcan.gc.ca/", cadence: "daily", enabled: true, licenceNote: "Natural Resources Canada Open" },
  { id: "openaq", name: "OpenAQ Air Quality API v3", tier: "B", kind: "api", url: "https://api.openaq.org/v3/", cadence: "hourly", enabled: true, licenceNote: "OpenAQ Community Data" },
  { id: "cams", name: "Copernicus CAMS (AOD/Smoke)", tier: "A", kind: "api", url: "https://ads.atmosphere.copernicus.eu/", cadence: "daily", enabled: true, licenceNote: "EU Copernicus Free License" },
  { id: "inciweb", name: "InciWeb Incident Information", tier: "A", kind: "rss", url: "https://inciweb.wildfire.gov/", cadence: "realtime", enabled: true, licenceNote: "US Interagency Public" },
  { id: "jrc-effis", name: "EU JRC EFFIS Weekly Report", tier: "A", kind: "html", url: "https://forest-fire.emergency.copernicus.eu/", cadence: "weekly", enabled: true, licenceNote: "JRC Technical Reports" },
];
