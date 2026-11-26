/**
 * FIRMS Satellite Thermal Anomaly & Fire Detection Stream
 */

export const FIRMS_HOTSPOTS = [
  { lat: 54.582, lon: 39.756, brightness: 382.4, confidence: 95, location: "Ryazan Refinery Fire" },
  { lat: 48.314, lon: 41.785, brightness: 410.2, confidence: 99, location: "Morozovsk Ammunition Explosion" },
  { lat: 48.281, lon: 37.178, brightness: 345.1, confidence: 88, location: "Pokrovsk Artillery Thermal Hotspot" },
  { lat: 48.592, lon: 37.864, brightness: 360.8, confidence: 92, location: "Chasiv Yar Frontline Combustion" },
  { lat: 51.192, lon: 35.150, brightness: 374.0, confidence: 90, location: "Kursk Border Tactical Fire" },
  { lat: 44.098, lon: 39.076, brightness: 425.5, confidence: 100, location: "Tuapse Terminal Storage Fire" }
];

import { generateFirmsHotspotsForDate, getTodayDateStr } from './dynamicGenerator.js';

export async function fetchFirmsHotspots() {
  try {
    const res = await fetch('/api/firms');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.fires) && data.fires.length > 0) {
        return data.fires;
      }
    }
  } catch (e) {
    console.warn('[FIRMS Feed] Using tactical satellite thermal hotspots fallback:', e.message);
  }
  return generateFirmsHotspotsForDate(getTodayDateStr());
}
