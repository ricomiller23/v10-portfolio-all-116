import { UnitMismatchError } from "./units";

export class DefinitionMismatchError extends Error {
  constructor(message: string) {
    super(`[FIRELINE DEFINITION VIOLATION] ${message}`);
    this.name = "DefinitionMismatchError";
  }
}

export interface BurnRevision {
  id: string;
  fireId: string;
  sourceId: string;
  authorityName: string;
  asOfDate: string;
  areaPublished: number;
  areaUnit: "ha" | "acre" | "km2";
  areaHectares: number; // canonical computed
  method: "perimeter" | "estimate" | "final";
  isProvisional: boolean;
  documentUrl: string;
}

export interface FireEvent {
  id: string;
  slug: string;
  name: string;
  country: string;
  admin1?: string;
  ignitionAt?: string;
  status: "active" | "contained" | "out";
  cause?: string;
  agency: string;
  lat?: number;
  lon?: number;
  containmentPercent?: number;
  severityScore: number;
  isSeed: boolean;
  revisions: BurnRevision[];
}

export interface Hotspot {
  id: string;
  sourceId: string;
  detectedAt: string;
  lat: number;
  lon: number;
  frpMw?: number;
  confidence?: string;
  satellite?: string;
  dayNight?: string;
}

export interface AirQualityReading {
  id: string;
  stationId: string;
  stationName: string;
  sourceId: string;
  observedAt: string;
  value: number;
  scale: "us_epa_aqi" | "eu_eaqi" | "in_cpcb" | "pm25_ugm3";
  pollutant: string;
  category: string;
}

export interface SeasonStat {
  jurisdiction: string;
  seasonYear: number;
  firesCount: number;
  areaHectares: number;
  areaAcres: number;
  asOfDate: string;
  sourceName: string;
  pctOf10yrAvg?: number;
  isComparable10yr: boolean;
  notes?: string;
}

/**
 * TRAP 1 GUARD: Hotspots are not fires.
 * Throws if attempting to combine thermal anomaly counts with fire incident counts.
 */
export function assertHotspotsNotFires(hotspotCount: number, fireCount: number): never {
  throw new DefinitionMismatchError(
    `Cannot add ${hotspotCount} satellite hotspots to ${fireCount} named fires. Hotspots are 375m thermal pixels; one fire triggers hundreds.`
  );
}

/**
 * TRAP 4 GUARD: Air quality scales are strictly isolated.
 * Throws if attempting to average or compare US AQI with EU EAQI on the same axis.
 */
export function assertAirQualityScale(scaleA: string, scaleB: string): void {
  if (scaleA !== scaleB) {
    throw new DefinitionMismatchError(
      `Cannot compare or blend air quality reading on scale '${scaleA}' with scale '${scaleB}'. Breakpoints and metrics differ.`
    );
  }
}
