import { Commute, CommuteRoute } from '../providers/types';
import { getCachedCommute, setCachedCommute } from './cache';

export const WORK_LOCATION = {
  name: 'Beach Cities Commercial Bank',
  address: '100 Progress, Suite 150, Irvine, CA 92618',
  lat: parseFloat(process.env.WORK_LAT || '33.6770191'),
  lng: parseFloat(process.env.WORK_LNG || '-117.7602022'),
  landmark: 'Innovation Office Park, Irvine Spectrum',
};

export function getGoogleMapsRouteUrl(originAddress?: string, originLat?: number, originLng?: number): string {
  const destination = encodeURIComponent(`${WORK_LOCATION.name}, ${WORK_LOCATION.address}`);
  let origin = '';
  if (originAddress && originAddress.trim().length > 0) {
    origin = encodeURIComponent(originAddress.trim());
  } else if (originLat && originLng) {
    origin = `${originLat},${originLng}`;
  } else {
    origin = 'Irvine,+CA';
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
}

export function getGoogleMapsEmbedUrl(originAddress?: string, originLat?: number, originLng?: number): string {
  const destination = encodeURIComponent(WORK_LOCATION.address);
  const origin = originAddress ? encodeURIComponent(originAddress) : `${originLat || 33.68},${originLng || -117.76}`;
  return `https://www.google.com/maps/embed/v1/directions?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || ''}&origin=${origin}&destination=${destination}&mode=driving`;
}

export function getPrimaryCorridor(lat: number, lng: number, city: string): string {
  const c = city.toLowerCase();
  if (c.includes('lake forest') || c.includes('foothill ranch')) {
    return 'Alton Pkwy / Bake Pkwy (Direct)';
  }
  if (c.includes('tustin')) {
    return 'Jamboree Rd / I-5 South';
  }
  if (c.includes('aliso viejo')) {
    return 'SR-133 Toll / Laguna Canyon Rd to I-405';
  }
  if (c.includes('laguna hills') || c.includes('laguna niguel')) {
    return 'I-5 North to Alton Pkwy Exit';
  }
  if (c.includes('mission viejo')) {
    return 'I-5 North / Jeronimo Rd';
  }
  if (c.includes('costa mesa')) {
    return 'I-405 South to Irvine Center Dr';
  }
  if (c.includes('newport')) {
    return 'SR-73 Toll to Laguna Canyon / I-405';
  }
  if (c.includes('laguna beach')) {
    return 'SR-133 North (Laguna Canyon Rd direct to Spectrum)';
  }
  if (c.includes('rancho santa margarita') || c.includes('rsm')) {
    return 'CA-241 Toll to Alton Pkwy';
  }
  if (c.includes('ladera ranch')) {
    return 'Crown Valley Pkwy / I-5 North';
  }
  if (c.includes('san juan capistrano') || c.includes('dana point')) {
    return 'I-5 North to Alton Pkwy / Barranca Pkwy';
  }
  if (c.includes('san clemente')) {
    return 'I-5 North Expressway (approx. 24 miles)';
  }
  if (c.includes('huntington beach')) {
    return 'I-405 South / Warner Ave';
  }
  if (c.includes('orange')) {
    return 'SR-55 South to I-5 South';
  }
  // Default Irvine Spectrum
  if (lat > 33.68) {
    return 'Irvine Blvd / Alton Pkwy';
  }
  return 'Irvine Center Dr / Alton Pkwy';
}

function calculateHaversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8; // Radius of Earth in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Fallback traffic-aware model based on real Orange County (I-5 / I-405 / SR-133 / SR-241) corridor physics
function estimateOCTrafficCommute(straightMiles: number, originLat: number, originLng: number, city: string = 'Irvine'): { morning: CommuteRoute; evening: CommuteRoute } {
  // Road network factor in South Orange County is typically 1.25x to 1.35x straight line distance
  const drivingMiles = Math.round(straightMiles * 1.3 * 10) / 10;
  
  // Peak Irvine Spectrum morning traffic model (arrival ~8:00 AM)
  // Distance-scaled speed taking freeway metering and arterial lights into account
  let morningMinutes = Math.max(5, Math.round(drivingMiles * 1.8 + (drivingMiles > 10 ? 6 : 2)));
  let eveningMinutes = Math.max(6, Math.round(drivingMiles * 2.0 + (drivingMiles > 10 ? 8 : 3)));

  // Specific corridor physics adjustments
  const c = city.toLowerCase();
  if (c.includes('lake forest') || c.includes('baker ranch')) {
    // Alton Pkwy is direct arterial with no freeway bottlenecks
    morningMinutes = Math.min(morningMinutes, 14);
    eveningMinutes = Math.min(eveningMinutes, 16);
  } else if (c.includes('laguna beach')) {
    // SR-133 reverse-commute runs directly into Spectrum with great morning flow
    morningMinutes = Math.min(morningMinutes, 22);
    eveningMinutes = Math.min(eveningMinutes, 25);
  } else if (c.includes('san clemente')) {
    morningMinutes = Math.min(38, Math.max(28, morningMinutes));
    eveningMinutes = Math.min(42, Math.max(32, eveningMinutes));
  }

  const corridor = getPrimaryCorridor(originLat, originLng, city);

  return {
    morning: { minutes: morningMinutes, miles: drivingMiles, primaryCorridor: corridor },
    evening: { minutes: eveningMinutes, miles: drivingMiles, primaryCorridor: corridor },
  };
}

export async function computeCommute(originLat: number, originLng: number, originAddress?: string, city: string = 'Irvine'): Promise<Commute> {
  const cached = getCachedCommute(originLat, originLng);
  if (cached) {
    if (!cached.googleMapsUrl) {
      cached.googleMapsUrl = getGoogleMapsRouteUrl(originAddress, originLat, originLng);
    }
    if (!cached.primaryCorridor) {
      cached.primaryCorridor = getPrimaryCorridor(originLat, originLng, city);
    }
    return cached;
  }

  const apiKey = process.env.GOOGLE_MAPS_SERVER_KEY;
  const straightMiles = calculateHaversineMiles(originLat, originLng, WORK_LOCATION.lat, WORK_LOCATION.lng);
  const corridor = getPrimaryCorridor(originLat, originLng, city);
  const googleMapsUrl = getGoogleMapsRouteUrl(originAddress, originLat, originLng);

  if (!apiKey) {
    const estimated = estimateOCTrafficCommute(straightMiles, originLat, originLng, city);
    const result: Commute = {
      morning: { ...estimated.morning, primaryCorridor: corridor, googleMapsUrl },
      evening: { ...estimated.evening, primaryCorridor: corridor, googleMapsUrl },
      computedAt: new Date().toISOString(),
      googleMapsUrl,
      primaryCorridor: corridor,
    };
    setCachedCommute(originLat, originLng, result);
    return result;
  }

  try {
    const url = 'https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix';
    const payload = {
      origins: [
        {
          waypoint: {
            location: {
              latLng: {
                latitude: originLat,
                longitude: originLng,
              },
            },
          },
        },
      ],
      destinations: [
        {
          waypoint: {
            location: {
              latLng: {
                latitude: WORK_LOCATION.lat,
                longitude: WORK_LOCATION.lng,
              },
            },
          },
        },
      ],
      travelMode: 'DRIVE',
      routingPreference: 'TRAFFIC_AWARE_OPTIMAL',
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'originIndex,destinationIndex,duration,distanceMeters,condition',
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data[0]?.duration) {
        const seconds = parseInt(data[0].duration.replace('s', ''), 10);
        const meters = data[0].distanceMeters || (straightMiles * 1609.34);
        const minutes = Math.round(seconds / 60);
        const miles = Math.round((meters / 1609.34) * 10) / 10;

        const result: Commute = {
          morning: { minutes, miles, primaryCorridor: corridor, googleMapsUrl },
          evening: { minutes: Math.round(minutes * 1.1), miles, primaryCorridor: corridor, googleMapsUrl },
          computedAt: new Date().toISOString(),
          googleMapsUrl,
          primaryCorridor: corridor,
        };
        setCachedCommute(originLat, originLng, result);
        return result;
      }
    }
  } catch (err) {
    console.error('Routes API error, using OC traffic fallback:', err);
  }

  const fallback = estimateOCTrafficCommute(straightMiles, originLat, originLng, city);
  const fallbackResult: Commute = {
    morning: { ...fallback.morning, primaryCorridor: corridor, googleMapsUrl },
    evening: { ...fallback.evening, primaryCorridor: corridor, googleMapsUrl },
    computedAt: new Date().toISOString(),
    googleMapsUrl,
    primaryCorridor: corridor,
  };
  setCachedCommute(originLat, originLng, fallbackResult);
  return fallbackResult;
}
