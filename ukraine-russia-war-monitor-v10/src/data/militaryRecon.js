/**
 * Military Reconnaissance & Surveillance Flights Stream (NATO AWACS, RQ-4, Su-34, Tu-95)
 */

export const RECON_FLIGHTS = [
  {
    callsign: "FORTE12",
    icao24: "ae5420",
    type: "RQ-4B Global Hawk",
    operator: "US Air Force",
    mission: "Black Sea High-Altitude Reconnaissance",
    lat: 43.85,
    lon: 34.20,
    altFt: 53000,
    heading: 85
  },
  {
    callsign: "NATO01",
    icao24: "4d03c2",
    type: "E-3A Sentry (AWACS)",
    operator: "NATO Airborne Early Warning",
    mission: "Polish Airspace Early Warning Orbit",
    lat: 51.40,
    lon: 23.10,
    altFt: 31000,
    heading: 190
  },
  {
    callsign: "HOMER71",
    icao24: "ae01ce",
    type: "RC-135V Rivet Joint",
    operator: "US Air Force",
    mission: "SIGINT / ELINT Surveillance Orbit",
    lat: 44.15,
    lon: 28.65,
    altFt: 34000,
    heading: 120
  },
  {
    callsign: "RFR7110",
    icao24: "43c38f",
    type: "RC-135W Rivet Joint",
    operator: "Royal Air Force",
    mission: "Black Sea Electronic Intelligence Patrol",
    lat: 43.90,
    lon: 31.80,
    altFt: 36000,
    heading: 270
  }
];

export async function fetchMilitaryFlights() {
  try {
    const res = await fetch('/api/adsblol/mil');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.ac) && data.ac.length > 0) {
        return data.ac
          .filter(a => Number.isFinite(a.lat) && Number.isFinite(a.lon))
          .map(a => ({
            callsign: (a.flight || a.r || 'MIL').trim(),
            icao24: a.hex,
            type: a.t || 'Military Aircraft',
            operator: 'Military Feed',
            lat: a.lat,
            lon: a.lon,
            altFt: a.alt_baro === 'ground' ? 0 : Number(a.alt_baro) || 0,
            heading: Number(a.track) || 0
          }));
      }
    }
  } catch (e) {
    console.warn('[Recon Feed] Using curated surveillance stream fallback:', e.message);
  }
  return RECON_FLIGHTS;
}
