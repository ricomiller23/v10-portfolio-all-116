// ORBITS.WATCH - Strict Ordinal Scale Definitions & Invariant Guards

export type GScale = 'G1' | 'G2' | 'G3' | 'G4' | 'G5';
export type SScale = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';
export type RScale = 'R1' | 'R2' | 'R3' | 'R4' | 'R5';
export type ScaleLevel = GScale | SScale | RScale;

export type EventState = 'watch' | 'warning' | 'alert' | 'summary' | 'forecast';
export type DateConfidence = 'confirmed' | 'target' | 'net' | 'estimated';

export interface SpaceWeatherEvent {
  id: string;
  sourceId: string;
  kind: 'geomagnetic' | 'radiation' | 'radio_blackout' | 'solar_flare';
  state: EventState;
  scale?: ScaleLevel;
  issuedAt: string;
  validFrom?: string;
  validTo?: string;
  observedValue?: number;
  summaryText: string;
  documentUrl: string;
  isSeed?: boolean;
}

export interface Launch {
  id: string;
  vehicle: string;
  provider: string;
  mission: string;
  pad?: string;
  country?: string;
  dateUtc: string;
  dateConfidence: DateConfidence;
  status: 'scheduled' | 'hold' | 'success' | 'failure';
  payloadMassKg?: number;
  orbitRegime?: string;
  documentUrl: string;
  isSeed?: boolean;
}

// INVARIANT GUARD 1: Ordinal scale arithmetic prohibition
// NOAA G/S/R scales are discrete qualitative thresholds, NOT numbers.
export function averageOrSumScales(scales: ScaleLevel[]): never {
  throw new Error(
    `[ORDINAL SCALE GUARD] Arithmetic is strictly forbidden on NOAA scales (${scales.join(', ')}). Scales are ordinal categories, not linear values!`
  );
}

// INVARIANT GUARD 2: Watch vs Alert State Verb Enforcement
export function formatEventStateDescription(event: SpaceWeatherEvent): string {
  if (event.state === 'watch') {
    return `${event.scale || ''} Watch — Forecast: conditions may occur`;
  }
  if (event.state === 'alert') {
    return `${event.scale || ''} Alert — Observed: condition actively observed in progress`;
  }
  if (event.state === 'warning') {
    return `${event.scale || ''} Warning — Imminent: disturbance expected shortly`;
  }
  return `${event.scale || ''} ${event.state.toUpperCase()}`;
}

// INVARIANT GUARD 3: Launch date confidence formatting
export function formatLaunchDate(launch: Launch): string {
  if (launch.dateConfidence === 'net') {
    return `No Earlier Than (NET): ${launch.dateUtc}`;
  }
  if (launch.dateConfidence === 'target') {
    return `Target Date: ${launch.dateUtc}`;
  }
  if (launch.dateConfidence === 'confirmed') {
    return `Confirmed: ${launch.dateUtc}`;
  }
  return `Estimated: ${launch.dateUtc}`;
}
