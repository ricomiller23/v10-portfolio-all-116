import { SpaceWeatherEvent, Launch } from './scales';

export interface SolarWindTelemetry {
  measuredAt: string;
  speedKms: number;
  densityPcm3: number;
  bzNt: number;
  btNt: number;
  isSouthwardBz: boolean;
  statusText: string;
}

export const SEED_SOLAR_WIND: SolarWindTelemetry = {
  measuredAt: '2026-09-19T17:00:00Z',
  speedKms: 584,
  densityPcm3: 14.8,
  bzNt: -12.4,
  btNt: 16.2,
  isSouthwardBz: true,
  statusText: 'Southward Bz orientation coupling strongly with Earth magnetosphere. Auroral oval expanding southward.'
};

export const SEED_SPACE_WEATHER_EVENTS: SpaceWeatherEvent[] = [
  {
    id: 'g4-alert-2026-01-19',
    sourceId: 'noaa-swpc',
    kind: 'geomagnetic',
    state: 'alert',
    scale: 'G4',
    issuedAt: '2026-01-19T19:38:00Z',
    validFrom: '2026-01-19T19:38:00Z',
    summaryText: 'G4 (Severe) Geomagnetic Storm conditions reached at 1938 UTC upon CME shock arrival. In progress.',
    documentUrl: 'https://www.spaceweather.gov/products/alerts-watches-and-warnings',
    isSeed: true
  },
  {
    id: 's4-alert-2026-01-19',
    sourceId: 'noaa-swpc',
    kind: 'radiation',
    state: 'alert',
    scale: 'S4',
    issuedAt: '2026-01-19T21:00:00Z',
    validFrom: '2026-01-19T21:00:00Z',
    summaryText: 'S4 (Severe) Solar Radiation Storm in progress. Astronaut extravehicular radiation hazard and high-latitude polar route communication loss.',
    documentUrl: 'https://www.spaceweather.gov/products/alerts-watches-and-warnings',
    isSeed: true
  },
  {
    id: 'r1-alert-current',
    sourceId: 'noaa-swpc',
    kind: 'radio_blackout',
    state: 'alert',
    scale: 'R1',
    issuedAt: '2026-09-19T14:15:00Z',
    validFrom: '2026-09-19T14:15:00Z',
    summaryText: 'R1 (Minor) Radio Blackout event observed on sunlit hemisphere following M1.4 solar flare from Active Region 3824.',
    documentUrl: 'https://www.spaceweather.gov/products/alerts-watches-and-warnings',
    isSeed: true
  },
  {
    id: 'g4-watch-2026-11-13',
    sourceId: 'noaa-swpc',
    kind: 'geomagnetic',
    state: 'watch',
    scale: 'G4',
    issuedAt: '2026-11-13T12:00:00Z',
    validFrom: '2026-11-14T00:00:00Z',
    validTo: '2026-11-15T00:00:00Z',
    summaryText: 'G4 (Severe) Geomagnetic Storm Watch issued. Evaluating magnetic orientation of arriving coronal mass ejection.',
    documentUrl: 'https://www.spaceweather.gov/products/alerts-watches-and-warnings',
    isSeed: true
  },
  {
    id: 'g2-watch-2026-08-27',
    sourceId: 'noaa-swpc',
    kind: 'geomagnetic',
    state: 'watch',
    scale: 'G2',
    issuedAt: '2026-08-26T18:00:00Z',
    validFrom: '2026-08-27T00:00:00Z',
    validTo: '2026-08-29T23:59:00Z',
    summaryText: 'G2 (Moderate) Geomagnetic Storm Watch issued for 27-29 August 2026 in response to coronal hole high-speed stream.',
    documentUrl: 'https://www.spaceweather.gov/products/alerts-watches-and-warnings',
    isSeed: true
  },
  {
    id: 'cycle25-context',
    sourceId: 'noaa-swpc',
    kind: 'solar_flare',
    state: 'summary',
    issuedAt: '2026-06-15T00:00:00Z',
    summaryText: 'Solar Cycle 25 maximum phase: Elevated sunspot number (SSN 184) and aurora visibility expanded toward lower mid-latitudes.',
    documentUrl: 'https://services.swpc.noaa.gov/products/solar-cycle-progression.json',
    isSeed: true
  }
];

export const SEED_LAUNCHES: Launch[] = [
  {
    id: 'artemis-ii-net',
    vehicle: 'Space Launch System (SLS Block 1)',
    provider: 'NASA',
    mission: 'Artemis II Crewed Lunar Flyby',
    pad: 'LC-39B, Kennedy Space Center, FL',
    country: 'USA',
    dateUtc: '2026-09-28T14:30:00Z',
    dateConfidence: 'net',
    status: 'scheduled',
    payloadMassKg: 26000,
    orbitRegime: 'Trans-Lunar Injection (TLI)',
    documentUrl: 'https://ll.thespacedevs.com/2.2.0/',
    isSeed: true
  },
  {
    id: 'starlink-group-12-8',
    vehicle: 'Falcon 9 Block 5',
    provider: 'SpaceX',
    mission: 'Starlink Group 12-8',
    pad: 'SLC-40, Cape Canaveral, FL',
    country: 'USA',
    dateUtc: '2026-09-21T02:15:00Z',
    dateConfidence: 'target',
    status: 'scheduled',
    payloadMassKg: 17500,
    orbitRegime: 'LEO',
    documentUrl: 'https://ll.thespacedevs.com/2.2.0/',
    isSeed: true
  },
  {
    id: 'ariane-62-cso-3',
    vehicle: 'Ariane 62',
    provider: 'Arianespace',
    mission: 'CSO-3 Reconnaissance',
    pad: 'ELA-4, Kourou, French Guiana',
    country: 'France / ESA',
    dateUtc: '2026-10-08T19:00:00Z',
    dateConfidence: 'confirmed',
    status: 'scheduled',
    payloadMassKg: 3560,
    orbitRegime: 'SSO',
    documentUrl: 'https://ll.thespacedevs.com/2.2.0/',
    isSeed: true
  }
];
