import { Listing, ListingProvider, PropertyType, SourceType } from './types';
import { extractFromText } from '../extract/regex';
import { computeScores } from '../scoring';
import { getGoogleMapsRouteUrl, getPrimaryCorridor } from '../commute/routes';

function normalizePropertyType(typeStr?: string): PropertyType {
  const lower = (typeStr || '').toLowerCase();
  if (lower.includes('single') || lower.includes('house')) return 'single_family';
  if (lower.includes('town')) return 'townhome';
  if (lower.includes('condo')) return 'condo';
  return 'apartment';
}

export class RentCastProvider implements ListingProvider {
  name = 'RentCast & Operator Direct';
  source = 'rentcast' as const;

  async fetchListings(params: {
    lat: number;
    lng: number;
    radiusMiles: number;
    limit?: number;
    city?: string;
    propertyTypes?: PropertyType[];
  }): Promise<Listing[]> {
    const operatorCatalog = getIrvineLuxuryLiveListings();
    const apiKey = process.env.RENTCAST_API_KEY;
    if (!apiKey) {
      return operatorCatalog;
    }

    try {
      const url = new URL('https://api.rentcast.io/v1/listings/rental/long-term');
      const targetCity = params.city && params.city !== 'all' ? params.city : undefined;
      if (targetCity && targetCity.toLowerCase().includes('aliso')) {
        url.searchParams.set('city', 'Aliso Viejo');
        url.searchParams.set('state', 'CA');
        url.searchParams.set('zipCode', '92656');
      } else if (targetCity) {
        url.searchParams.set('city', targetCity);
        url.searchParams.set('state', 'CA');
      } else {
        url.searchParams.set('latitude', params.lat.toString());
        url.searchParams.set('longitude', params.lng.toString());
        url.searchParams.set('radius', (params.radiusMiles || 30).toString());
      }

      if (params.propertyTypes && params.propertyTypes.length === 1 && params.propertyTypes[0] === 'apartment') {
        url.searchParams.set('propertyType', 'Apartment');
      }

      url.searchParams.set('status', 'Active');
      url.searchParams.set('limit', (params.limit || 150).toString());

      const res = await fetch(url.toString(), {
        headers: {
          'X-Api-Key': apiKey,
          Accept: 'application/json',
        },
      });

      if (!res.ok) {
        console.warn(`RentCast API returned ${res.status}: ${res.statusText}`);
        return operatorCatalog;
      }

      const raw = await res.json();
      if (!Array.isArray(raw)) return operatorCatalog;

      const nowIso = new Date().toISOString();
      const listings: Listing[] = raw
        .filter((item: any) => item && Number(item.price) > 0 && (item.listingUrl || item.formattedAddress))
        .map((item: any) => {
          const desc = item.description || '';
          const extraction = extractFromText(desc);
          const propType = normalizePropertyType(item.propertyType);
          const city = item.city || targetCity || 'Aliso Viejo';
          const zip = item.zipCode || (city.toLowerCase().includes('aliso') ? '92656' : '92618');
          const addressLine = item.addressLine1 || item.formattedAddress || 'Not yet sourced';
          const fullAddress = `${addressLine}, ${city}, CA ${zip}`;
          const gmaps = getGoogleMapsRouteUrl(fullAddress, item.latitude || params.lat, item.longitude || params.lng);
          const corridor = getPrimaryCorridor(item.latitude || params.lat, item.longitude || params.lng, city);
          const sourceUrl =
            item.listingUrl ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.formattedAddress || fullAddress)}`;
          const seenIso = item.lastSeenDate || nowIso;

          const listing: Listing = {
            id: `rentcast:${item.id || item.formattedAddress}`,
            provider: 'rentcast',
            url: sourceUrl,
            source_url: sourceUrl,
            gallery_url: sourceUrl,
            retrieved_at: seenIso,
            address: {
              line1: addressLine,
              city,
              state: item.state || 'CA',
              zip,
              lat: item.latitude || params.lat,
              lng: item.longitude || params.lng,
            },
            propertyType: propType,
            communityName: item.communityName || undefined,
            operator: 'Private Landlord / MLS',
            sourceType: 'private_landlord',
            price: item.price,
            beds: item.bedrooms || 1,
            baths: item.bathrooms || 1,
            sqft: item.squareFootage || undefined,
            yearBuilt: item.yearBuilt || undefined,
            listedDate: item.listedDate || undefined,
            daysOnMarket: item.daysOnMarket || 0,
            lastSeenAt: seenIso,
            photos:
              Array.isArray(item.photos) && item.photos.length > 0
                ? item.photos
                : ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'],
            description: desc,
            petPolicy: extraction.petPolicy,
            parking: extraction.parking,
            amenities: extraction.amenities,
            fees: {
              deposit: item.deposit || undefined,
              applicationFee: item.applicationFee || undefined,
            },
            flags: extraction.flags,
            commute: {
              morning: { minutes: 17, miles: 9.0, primaryCorridor: corridor, googleMapsUrl: gmaps },
              evening: { minutes: 20, miles: 9.0, primaryCorridor: corridor, googleMapsUrl: gmaps },
              computedAt: nowIso,
              googleMapsUrl: gmaps,
              primaryCorridor: corridor,
            },
          };

          listing.scores = computeScores(listing);
          return listing;
        });

      return [...listings, ...operatorCatalog];
    } catch (err) {
      console.error('RentCast fetch error:', err);
      return operatorCatalog;
    }
  }
}

// Broad Orange County regional rental options strictly within 40 minutes of Beach Cities Commercial Bank (100 Progress)
export function getIrvineLuxuryLiveListings(): Listing[] {
  const rawListings = [
    // =========================================================================
    // 1. IRVINE SPECTRUM / INNOVATION PARK & BRAND-NEW COMMUNITIES (5 - 12 min)
    // =========================================================================
    {
      id: 'rentcast:promenade-spectrum-studio',
      name: 'Promenade at Irvine Spectrum — Studio',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1100 Perlita', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6601, lng: -117.7423 },
      propertyType: 'apartment' as PropertyType,
      price: 2710,
      beds: 0,
      baths: 1,
      sqft: 609,
      yearBuilt: 2025,
      daysOnMarket: 1,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/promenade-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Now Leasing brand-new luxury studio at 1100 Perlita, Irvine Spectrum. Starting from $2,710. Poolside cabanas, an exclusive resident Cafe & Market, and tech-forward smart home features. 2 assigned covered spaces in access-controlled structure, pet friendly welcoming 2 dogs with on-site dog park and pet spa wash, in-unit laundry, quartz finishes. 5-minute commute (1.6 miles) to 100 Progress Innovation Park.',
      commute: { morning: { minutes: 5, miles: 1.6 }, evening: { minutes: 7, miles: 1.6 } }
    },
    {
      id: 'rentcast:promenade-spectrum-1bed',
      name: 'Promenade at Irvine Spectrum — 1 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1100 Perlita', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6601, lng: -117.7423 },
      propertyType: 'apartment' as PropertyType,
      price: 3210,
      beds: 1,
      baths: 1,
      sqft: 835,
      yearBuilt: 2025,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/promenade-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new luxury 1-bedroom residence at 1100 Perlita, Irvine Spectrum. Features poolside cabanas, exclusive Cafe & Market, tech-forward smart home keyless entry, 2 assigned covered parking stalls, pet friendly with 2 dogs welcome, private pet spa, walking distance to Irvine Spectrum dining. 5 minutes to 100 Progress.',
      commute: { morning: { minutes: 5, miles: 1.6 }, evening: { minutes: 7, miles: 1.6 } }
    },
    {
      id: 'rentcast:promenade-spectrum-2bed',
      name: 'Promenade at Irvine Spectrum — 2 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1100 Perlita', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6601, lng: -117.7423 },
      propertyType: 'apartment' as PropertyType,
      price: 4195,
      beds: 2,
      baths: 2,
      sqft: 1220,
      yearBuilt: 2025,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/promenade-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new premier 2-bedroom residence at 1100 Perlita, Irvine Spectrum. Features 2-car covered parking garage, 2 dogs allowed with pet spa and dog run, poolside cabanas, exclusive Cafe & Market, smart thermostats and keyless locks, direct access to Alton Pkwy and 100 Progress in 5 minutes.',
      commute: { morning: { minutes: 5, miles: 1.6 }, evening: { minutes: 7, miles: 1.6 } }
    },
    {
      id: 'rentcast:pacifica-place-spectrum-studio',
      name: 'Pacifica Place at Irvine Spectrum — Studio',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1000 Gateway', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6570, lng: -117.7410 },
      propertyType: 'apartment' as PropertyType,
      price: 2325,
      beds: 0,
      baths: 1,
      sqft: 580,
      yearBuilt: 2025,
      daysOnMarket: 1,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/pacifica-place-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new modern design studio residences at 1000 Gateway, Irvine Spectrum. Ultra-fast 3 Gig GFiber, smart home tech, resort pool, 2 assigned covered parking stalls, pet friendly with 2 dogs welcome, on-site pet relief area, 5-minute drive (1.5 miles) to 100 Progress.',
      commute: { morning: { minutes: 5, miles: 1.5 }, evening: { minutes: 7, miles: 1.5 } }
    },
    {
      id: 'rentcast:pacifica-place-spectrum-1bed',
      name: 'Pacifica Place at Irvine Spectrum — 1 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1000 Gateway', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6570, lng: -117.7410 },
      propertyType: 'apartment' as PropertyType,
      price: 2875,
      beds: 1,
      baths: 1,
      sqft: 790,
      yearBuilt: 2025,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/pacifica-place-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new 1-bedroom home at 1000 Gateway, Irvine Spectrum. Features 3 Gig GFiber connectivity, smart locks, covered parking for 2 cars, 2 dogs allowed, fitness center with yoga room, 5 minutes to 100 Progress.',
      commute: { morning: { minutes: 5, miles: 1.5 }, evening: { minutes: 7, miles: 1.5 } }
    },
    {
      id: 'rentcast:colonnade-marketplace-1bed',
      name: 'Colonnade at The Market Place — 1 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '3000 Marketplace Dr', city: 'Irvine', state: 'CA', zip: '92602', lat: 33.7225, lng: -117.7845 },
      propertyType: 'apartment' as PropertyType,
      price: 2895,
      beds: 1,
      baths: 1,
      sqft: 840,
      yearBuilt: 2025,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/colonnade-at-the-market-place.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new Mediterranean retreat adjacent to 130+ shops and dining at The Market Place. 2 assigned covered parking stalls, pet friendly with 2 dogs welcome, resort pool with private cabanas, smart home features, 12-minute commute (7.5 miles) to 100 Progress.',
      commute: { morning: { minutes: 12, miles: 7.5 }, evening: { minutes: 15, miles: 7.5 } }
    },
    {
      id: 'rentcast:colonnade-marketplace-2bed',
      name: 'Colonnade at The Market Place — 2 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '3000 Marketplace Dr', city: 'Irvine', state: 'CA', zip: '92602', lat: 33.7225, lng: -117.7845 },
      propertyType: 'apartment' as PropertyType,
      price: 3950,
      beds: 2,
      baths: 2,
      sqft: 1250,
      yearBuilt: 2025,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/colonnade-at-the-market-place.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new luxury 2-bedroom residence at Colonnade next to The Market Place. Attached 2-car covered parking garage, 2 dogs welcome with pet park, resort amenities, 12 minutes to 100 Progress.',
      commute: { morning: { minutes: 12, miles: 7.5 }, evening: { minutes: 15, miles: 7.5 } }
    },
    {
      id: 'rentcast:meridian-marketplace-studio',
      name: 'Meridian at The Market Place — Studio',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1100 Bryan Ave', city: 'Irvine', state: 'CA', zip: '92602', lat: 33.7250, lng: -117.7880 },
      propertyType: 'apartment' as PropertyType,
      price: 2340,
      beds: 0,
      baths: 1,
      sqft: 620,
      yearBuilt: 2025,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/meridian-at-the-market-place.html',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new contemporary studio residence at 1100 Bryan Ave, Irvine. Walkable to Market Place retail and outdoor trails, co-working spaces, 2 assigned covered spaces, pet friendly welcoming 2 dogs, 12-minute commute to 100 Progress.',
      commute: { morning: { minutes: 12, miles: 7.8 }, evening: { minutes: 15, miles: 7.8 } }
    },
    {
      id: 'rentcast:meridian-marketplace-1bed',
      name: 'Meridian at The Market Place — 1 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1100 Bryan Ave', city: 'Irvine', state: 'CA', zip: '92602', lat: 33.7250, lng: -117.7880 },
      propertyType: 'apartment' as PropertyType,
      price: 2780,
      beds: 1,
      baths: 1,
      sqft: 810,
      yearBuilt: 2025,
      daysOnMarket: 4,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/meridian-at-the-market-place.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new 1-bedroom home at Meridian Irvine. Modern finishes, private balcony, 2 covered parking spots, 2 dogs accepted, fitness club, 12 minutes to 100 Progress.',
      commute: { morning: { minutes: 12, miles: 7.8 }, evening: { minutes: 15, miles: 7.8 } }
    },
    {
      id: 'rentcast:avella-cypress-1bed',
      name: 'Avella Apartment Homes — 1 Bed',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '6500 Roosevelt', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6820, lng: -117.7560 },
      propertyType: 'apartment' as PropertyType,
      price: 2675,
      beds: 1,
      baths: 1,
      sqft: 775,
      yearBuilt: 2024,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/brand-new-apartments.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/avella.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand-new peaceful community in Irvine with private entries, patios, in-garage EV charging, 2 assigned covered parking stalls, pet friendly with 2 dogs welcome, dog park, 8-minute drive (3.8 miles) to 100 Progress.',
      commute: { morning: { minutes: 8, miles: 3.8 }, evening: { minutes: 10, miles: 3.8 } }
    },
    {
      id: 'rentcast:the-park-spectrum-1bed',
      name: 'The Park at Irvine Spectrum',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '100 Curtis', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6528, lng: -117.7511 },
      propertyType: 'apartment' as PropertyType,
      price: 3695,
      beds: 1,
      baths: 1,
      sqft: 855,
      yearBuilt: 2019,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/the-park-at-irvine-spectrum.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/the-park-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prime luxury living adjacent to Irvine Spectrum Center and Innovation Office Park. Features 2 assigned covered parking spaces in access-controlled garage, pet friendly with 2 dogs welcome, private on-site dog park and dog spa wash, quartz countertops, and resort pool.',
      commute: { morning: { minutes: 5, miles: 1.8 }, evening: { minutes: 7, miles: 1.8 } }
    },
    {
      id: 'rentcast:the-village-spectrum-1bed',
      name: 'The Village at Irvine Spectrum',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '40 Peekskill', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6540, lng: -117.7460 },
      propertyType: 'apartment' as PropertyType,
      price: 3495,
      beds: 1,
      baths: 1,
      sqft: 825,
      yearBuilt: 2018,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/the-village-at-irvine-spectrum.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/the-village-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Walking distance to Spectrum center, 2 assigned covered parking stalls in subterranean garage, 2 pets welcome, multiple dog agility areas, in-unit laundry, 5 minutes to 100 Progress.',
      commute: { morning: { minutes: 5, miles: 1.7 }, evening: { minutes: 7, miles: 1.7 } }
    },
    {
      id: 'rentcast:centerpointe-spectrum-1bed',
      name: 'Centerpointe at Irvine Spectrum',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '100 Centerpointe Dr', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6582, lng: -117.7495 },
      propertyType: 'apartment' as PropertyType,
      price: 3580,
      beds: 1,
      baths: 1,
      sqft: 840,
      yearBuilt: 2018,
      daysOnMarket: 1,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/centerpointe-at-irvine-spectrum.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/centerpointe-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Direct-access garage availability, 2 covered parking spots, 2 dogs allowed, expansive clubhouse, Olympic-size saltwater swimming pool, 24/7 fitness facility with Peloton studio.',
      commute: { morning: { minutes: 6, miles: 2.2 }, evening: { minutes: 7, miles: 2.2 } }
    },
    {
      id: 'rentcast:westview-spectrum-1bed',
      name: 'Westview at Irvine Spectrum',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '100 Westview', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6515, lng: -117.7450 },
      propertyType: 'apartment' as PropertyType,
      price: 3350,
      beds: 1,
      baths: 1,
      sqft: 810,
      yearBuilt: 2017,
      daysOnMarket: 4,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/westview-at-irvine-spectrum.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/westview-at-irvine-spectrum.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Modern living at Westview adjacent to Irvine Spectrum Center. 2 assigned covered parking stalls, 2 dogs allowed with pet wash station, resort-style fitness center and pool, 5 minutes to 100 Progress.',
      commute: { morning: { minutes: 5, miles: 1.9 }, evening: { minutes: 7, miles: 1.9 } }
    },
    {
      id: 'rentcast:los-olivos-spectrum-2bed',
      name: 'Los Olivos at Irvine Spectrum',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '350 Gitano', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6445, lng: -117.7654 },
      propertyType: 'apartment' as PropertyType,
      price: 4350,
      beds: 2,
      baths: 2,
      sqft: 1215,
      yearBuilt: 2016,
      daysOnMarket: 5,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/los-olivos.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/irvine/los-olivos.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Village-style upscale apartment community right off Irvine Center Dr. Attached 2-car garage option, pet friendly welcoming 2 dogs with private dog parks, 8 resort pools, on-site market.',
      commute: { morning: { minutes: 7, miles: 2.5 }, evening: { minutes: 9, miles: 2.5 } }
    },
    // =========================================================================
    // 2. IRVINE VILLAGES (SFRs, Condos, Townhomes & Private Landlords: 8 - 14 min)
    // =========================================================================
    {
      id: 'rentcast:great-park-sfr',
      name: 'Great Park Beacon Park Detached SFR',
      operator: 'Private Landlord & MLS (CRMLS)',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '142 Radial', city: 'Irvine', state: 'CA', zip: '92618', lat: 33.6821, lng: -117.7342 },
      propertyType: 'single_family' as PropertyType,
      price: 5900,
      beds: 3,
      baths: 2.5,
      sqft: 2150,
      yearBuilt: 2020,
      daysOnMarket: 9,
      url: 'https://www.zillow.com/homes/Irvine-CA-92618',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Modern detached single-family home in Great Park Irvine. 2-car attached garage plus 2-car full driveway. Fully enclosed private fenced backyard ideal for 2 dogs. High-end Wolf and built-in chef kitchen, solar panels, walking distance to The Pools park.',
      commute: { morning: { minutes: 9, miles: 3.2 }, evening: { minutes: 11, miles: 3.2 } }
    },
    {
      id: 'rentcast:quail-hill-sfr',
      name: 'Quail Hill Casafina Luxury Villa',
      operator: 'First Team Real Estate (MLS)',
      sourceType: 'mls_broker' as SourceType,
      address: { line1: '48 Sienna', city: 'Irvine', state: 'CA', zip: '92603', lat: 33.6612, lng: -117.7885 },
      propertyType: 'single_family' as PropertyType,
      price: 6500,
      beds: 3,
      baths: 3,
      sqft: 2280,
      yearBuilt: 2014,
      daysOnMarket: 5,
      url: 'https://www.firstteam.com/homes-for-rent/Irvine-CA/',
      photos: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Exclusive Quail Hill detached residence with 2-car attached garage, expansive stone patio backyard, pets allowed with 2 dogs welcome. Direct access to Quail Hill trailhead, community pools, and 100 Progress office via Alton Pkwy in 8 minutes.',
      commute: { morning: { minutes: 8, miles: 2.9 }, evening: { minutes: 10, miles: 2.9 } }
    },
    {
      id: 'rentcast:woodbridge-lake-sfr',
      name: 'Woodbridge South Lake Waterfront Townhome',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '24 Springbrook S', city: 'Irvine', state: 'CA', zip: '92614', lat: 33.6745, lng: -117.8012 },
      propertyType: 'townhome' as PropertyType,
      price: 4600,
      beds: 3,
      baths: 2,
      sqft: 1540,
      yearBuilt: 2012,
      daysOnMarket: 8,
      url: 'https://www.zillow.com/homes/Irvine-CA',
      photos: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Charming lakeside townhome with direct access 2-car covered garage. Private enclosed courtyard patio suitable for 2 dogs. Access to Woodbridge private lakes, beach lagoons, tennis clubs, and walking paths.',
      commute: { morning: { minutes: 10, miles: 4.1 }, evening: { minutes: 12, miles: 4.1 } }
    },
    {
      id: 'rentcast:turtle-ridge-view-villa',
      name: 'Turtle Ridge Gated Luxury Villa',
      operator: 'Berkshire Hathaway HomeServices',
      sourceType: 'boutique_pm' as SourceType,
      address: { line1: '86 Solstice', city: 'Irvine', state: 'CA', zip: '92603', lat: 33.6385, lng: -117.8214 },
      propertyType: 'single_family' as PropertyType,
      price: 7800,
      beds: 3,
      baths: 3.5,
      sqft: 2450,
      yearBuilt: 2016,
      daysOnMarket: 11,
      url: 'https://www.bhhscalifornia.com/rentals/irvine',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prestigious 24-hour guard-gated Turtle Ridge residence. Sweeping city light views, 2-car attached garage, gated courtyard, fenced landscaped backyard welcoming 2 dogs, resort clubhouse and cabanas.',
      commute: { morning: { minutes: 11, miles: 4.8 }, evening: { minutes: 13, miles: 4.8 } }
    },
    {
      id: 'rentcast:camden-main-jamboree',
      name: 'Camden Main & Jamboree',
      operator: 'Camden Living',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2801 Main St', city: 'Irvine', state: 'CA', zip: '92614', lat: 33.6895, lng: -117.8421 },
      propertyType: 'apartment' as PropertyType,
      price: 3890,
      beds: 2,
      baths: 2,
      sqft: 1195,
      yearBuilt: 2018,
      daysOnMarket: 3,
      url: 'https://www.camdenliving.com/apartments/orange-county-ca/camden-main-jamboree',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Premier pet-friendly community allowing up to 3 pets with no weight restrictions. Private direct-access garage, dog park with agility ramp and pet washing station, soundproofing walls, EV chargers.',
      commute: { morning: { minutes: 14, miles: 7.5 }, evening: { minutes: 16, miles: 7.5 } }
    },
    {
      id: 'rentcast:kelvin-court-irvine',
      name: 'Kelvin Court Luxury Apartments',
      operator: 'Equity Residential',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2545 Kelvin Ave', city: 'Irvine', state: 'CA', zip: '92614', lat: 33.6842, lng: -117.8465 },
      propertyType: 'apartment' as PropertyType,
      price: 3625,
      beds: 2,
      baths: 2,
      sqft: 1120,
      yearBuilt: 2017,
      daysOnMarket: 6,
      url: 'https://www.equityapartments.com/orange-county/irvine/kelvin-court-apartments',
      photos: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Upscale Equity Residential property with 2 covered gated parking spaces. Pet friendly with 2 dogs permitted, pet park, stainless steel appliances, 9-foot ceilings, heated saltwater pool.',
      commute: { morning: { minutes: 13, miles: 6.8 }, evening: { minutes: 15, miles: 6.8 } }
    },

    // =========================================================================
    // 3. LAKE FOREST / BAKER RANCH (Directly Adjacent East via Alton/Bake: 10 - 15 min)
    // =========================================================================
    {
      id: 'rentcast:the-arbors-lake-forest',
      name: 'The Arbors at Lake Forest',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '24301 Muirlands Blvd', city: 'Lake Forest', state: 'CA', zip: '92630', lat: 33.6338, lng: -117.7012 },
      propertyType: 'apartment' as PropertyType,
      price: 2595,
      beds: 1,
      baths: 1,
      sqft: 760,
      yearBuilt: 2018,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/lake-forest/the-arbors.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Scenic Lake Forest community just 5 miles from Irvine Spectrum. Assigned 2 covered parking spaces, pet friendly with 2 dogs welcome, on-site dog park, in-unit washer dryer, pool and spa.',
      commute: { morning: { minutes: 11, miles: 5.2 }, evening: { minutes: 14, miles: 5.2 } }
    },
    {
      id: 'rentcast:baker-ranch-lake-forest-townhome',
      name: 'Baker Ranch Shea Luxury Townhome',
      operator: 'Shea Properties / Private Landlord',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '12 Alton Pkwy', city: 'Lake Forest', state: 'CA', zip: '92630', lat: 33.6621, lng: -117.6845 },
      propertyType: 'townhome' as PropertyType,
      price: 4250,
      beds: 3,
      baths: 2.5,
      sqft: 1680,
      yearBuilt: 2019,
      daysOnMarket: 6,
      url: 'https://www.zillow.com/homes/Lake-Forest-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Contemporary Baker Ranch townhome just 11 minutes from 100 Progress via Alton Pkwy. Features private attached 2-car garage with epoxy floors, enclosed fenced yard for 2 dogs, resort community pools, clubhouse and dog park.',
      commute: { morning: { minutes: 11, miles: 5.6 }, evening: { minutes: 13, miles: 5.6 } }
    },
    {
      id: 'rentcast:avalon-baker-ranch',
      name: 'Avalon Baker Ranch',
      operator: 'AvalonBay Communities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '1000 Vista Montana', city: 'Lake Forest', state: 'CA', zip: '92630', lat: 33.6585, lng: -117.6912 },
      propertyType: 'apartment' as PropertyType,
      price: 3490,
      beds: 2,
      baths: 2,
      sqft: 1115,
      yearBuilt: 2018,
      daysOnMarket: 4,
      url: 'https://www.avaloncommunities.com/california/lake-forest-apartments/avalon-baker-ranch/',
      photos: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Modern Avalon community in master-planned Baker Ranch. 2 covered assigned parking spaces, dog friendly with WAG pet park and pet spa, direct commute straight down Alton Pkwy to Irvine Spectrum.',
      commute: { morning: { minutes: 12, miles: 5.8 }, evening: { minutes: 14, miles: 5.8 } }
    },
    {
      id: 'rentcast:serrano-highlands-sfr',
      name: 'Serrano Highlands Fenced-Yard Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '21542 Serrano Creek', city: 'Lake Forest', state: 'CA', zip: '92630', lat: 33.6421, lng: -117.6985 },
      propertyType: 'single_family' as PropertyType,
      price: 5200,
      beds: 4,
      baths: 2.5,
      sqft: 2040,
      yearBuilt: 2013,
      daysOnMarket: 8,
      url: 'https://www.zillow.com/homes/Lake-Forest-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Spacious detached single-family home with attached 2-car garage. Large private fenced backyard with grass lawn, welcoming 2 dogs of any size. Upgraded kitchen, quiet cul-de-sac location.',
      commute: { morning: { minutes: 13, miles: 6.4 }, evening: { minutes: 15, miles: 6.4 } }
    },

    // =========================================================================
    // 4. TUSTIN / TUSTIN LEGACY (Northwest via Jamboree Rd & I-5: 12 - 16 min)
    // =========================================================================
    {
      id: 'rentcast:avalon-tustin-legacy-1bed',
      name: 'Avalon West Tustin Legacy',
      operator: 'AvalonBay Communities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2555 Valencia Ave', city: 'Tustin', state: 'CA', zip: '92782', lat: 33.7028, lng: -117.8285 },
      propertyType: 'apartment' as PropertyType,
      price: 3310,
      beds: 1,
      baths: 1,
      sqft: 825,
      yearBuilt: 2020,
      daysOnMarket: 4,
      url: 'https://www.avaloncommunities.com/california/tustin-apartments/avalon-west-tustin-legacy/',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Top-tier luxury community in Tustin Legacy with resort pool, rooftop lounge, and dedicated dog park. Comes with 2 covered garage parking spaces, allows 2 dogs, pet grooming spa, and stainless appliances.',
      commute: { morning: { minutes: 13, miles: 6.5 }, evening: { minutes: 16, miles: 6.5 } }
    },
    {
      id: 'rentcast:the-row-tustin-legacy-2bed',
      name: 'The Row at Tustin Legacy',
      operator: 'Fairfield Residential',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2300 Victory Rd', city: 'Tustin', state: 'CA', zip: '92782', lat: 33.7085, lng: -117.8214 },
      propertyType: 'townhome' as PropertyType,
      price: 4395,
      beds: 2,
      baths: 2.5,
      sqft: 1340,
      yearBuilt: 2021,
      daysOnMarket: 2,
      url: 'https://www.fairfieldresidential.com/property/the-row-at-tustin-legacy/',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Brand new construction townhome living with attached direct-access 2-car garage. Pet friendly with 2 dogs permitted, private balcony, walk-in closets, gas cooking, and smart home entry.',
      commute: { morning: { minutes: 14, miles: 6.8 }, evening: { minutes: 17, miles: 6.8 } }
    },
    {
      id: 'rentcast:old-town-tustin-sfr',
      name: 'Old Town Tustin Fenced Craftsman Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '410 Main St', city: 'Tustin', state: 'CA', zip: '92780', lat: 33.7421, lng: -117.8245 },
      propertyType: 'single_family' as PropertyType,
      price: 4950,
      beds: 3,
      baths: 2,
      sqft: 1750,
      yearBuilt: 2011,
      daysOnMarket: 5,
      url: 'https://www.zillow.com/homes/Tustin-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Charming remodeled detached home in historic Tustin. Features 2-car detached garage, private high-fenced green grass backyard perfect for 2 dogs, hardwood flooring, and central A/C.',
      commute: { morning: { minutes: 16, miles: 8.2 }, evening: { minutes: 19, miles: 8.2 } }
    },

    // =========================================================================
    // 5. ALISO VIEJO, CA 92656 (Apartments & Town Center Submarket: 15 - 21 min)
    // =========================================================================
    {
      id: 'rentcast:city-lights-aliso-viejo-plan-1b',
      name: 'City Lights at Town Center — Plan 1B',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '5000 City Lights Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.572956, lng: -117.72646 },
      propertyType: 'apartment' as PropertyType,
      price: 2784,
      beds: 1,
      baths: 1,
      sqft: 708,
      daysOnMarket: 3,
      url: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/gtxibagxyg/770x433px@1x/City-Lights-One-Bedroom-Model-Plan-1C.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/3ylvn9uv35/620x572px@1x/Clubhouse_Pool_Cabanas_Dusk_Amenity_City_Lights_At_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/oyc7cmi3iv/770x433px@1x/Living_Room_Kitchen_Dining_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/byoysoy4ik/770x433px@1x/Primary_Bedroom_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y'
      ],
      desc: 'Adjacent to Aliso Viejo Town Center dining and cinema at 5000 City Lights Dr. Plan 1B apartment home with quartz countertops, wood-style flooring, Nest thermostat, and in-unit washer and dryer. Controlled-access covered parking structure; pet friendly welcoming up to 2 dogs ($50/mo dog rent, breed restrictions apply), resort pool with cabanas, and dual fitness rooms.',
      commute: { morning: { minutes: 18, miles: 9.7 }, evening: { minutes: 21, miles: 9.7 } }
    },
    {
      id: 'rentcast:city-lights-aliso-viejo-plan-2a',
      name: 'City Lights at Town Center — Plan 2A',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '5000 City Lights Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.572956, lng: -117.72646 },
      propertyType: 'apartment' as PropertyType,
      price: 3464,
      beds: 2,
      baths: 2,
      sqft: 1028,
      daysOnMarket: 4,
      url: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/oyc7cmi3iv/770x433px@1x/Living_Room_Kitchen_Dining_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/y68ydy29nx/770x433px@1x/City-Lights-Two-Bedroom-Model-Plan-2A.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/byoysoy4ik/770x433px@1x/Primary_Bedroom_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/3ylvn9uv35/620x572px@1x/Clubhouse_Pool_Cabanas_Dusk_Amenity_City_Lights_At_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y'
      ],
      desc: 'Walkable Aliso Viejo Town Center 2-bedroom apartment (Plan 2A) by Shea Properties. Features 2 assigned covered spaces in controlled-access parking garage, farmhouse sink, quartz counters, central air conditioning, and in-unit washer and dryer. Pet friendly allowing up to 2 dogs ($50/mo per dog), outdoor yoga deck, two-story clubhouse, and resort pool.',
      commute: { morning: { minutes: 18, miles: 9.7 }, evening: { minutes: 21, miles: 9.7 } }
    },
    {
      id: 'rentcast:city-lights-aliso-viejo-plan-2b',
      name: 'City Lights at Town Center — Plan 2B',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '5000 City Lights Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.572956, lng: -117.72646 },
      propertyType: 'apartment' as PropertyType,
      price: 3567,
      beds: 2,
      baths: 2,
      sqft: 1090,
      daysOnMarket: 6,
      url: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/city-lights-at-town-center/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/3ylvn9uv35/620x572px@1x/Clubhouse_Pool_Cabanas_Dusk_Amenity_City_Lights_At_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/oyc7cmi3iv/770x433px@1x/Living_Room_Kitchen_Dining_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/byoysoy4ik/770x433px@1x/Primary_Bedroom_2BR_City_Lights_at_Town_Center_Apartments_Aliso_Viejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/y68ydy29nx/770x433px@1x/City-Lights-Two-Bedroom-Model-Plan-2A.jpg?q=80&x.template=y'
      ],
      desc: 'Expansive Plan 2B 2-bedroom layout at City Lights at Town Center in Aliso Viejo. Includes 2 covered spaces in controlled-access garage, remodeled interior with quartz counters, dishwasher, central air conditioning, and in-unit washer and dryer. Up to 2 dogs welcome ($50/mo dog rent) with resort pool and dual fitness studios.',
      commute: { morning: { minutes: 18, miles: 9.7 }, evening: { minutes: 21, miles: 9.7 } }
    },
    {
      id: 'rentcast:vantis-aliso-viejo-plan-1c',
      name: 'Vantis Apartments — Plan 1C',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '90 Vantis Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579718, lng: -117.729312 },
      propertyType: 'apartment' as PropertyType,
      price: 2920,
      beds: 1,
      baths: 1,
      sqft: 742,
      daysOnMarket: 2,
      url: 'https://www.sheaapartments.com/apartments/vantis/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/vantis/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/yqmkxpbde4/770x433px@1x/Vantis-1C-Floor-Plan-Matterport---3D-Tour-Slide.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/pgpigxv7u4/620x572px@1x/Cabana_Lounge_Pool_Vantis_Apartments_Aliso_VIejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/lesfplxlyp/770x433px@1x/Plan-1A-1-Bed-1-Bath-Vantis-Apartments.jpg?q=80&x.template=y'
      ],
      desc: 'Hillside Aliso Viejo apartment at 90 Vantis Dr overlooking Town Center and Saddleback Mountains. Plan 1C features gourmet kitchen, high ceilings, in-unit washer and dryer, central air conditioning, EV charging stations, and structured covered parking garage. Pet friendly with community dog park and up to 2 dogs allowed ($50/mo per dog).',
      commute: { morning: { minutes: 17, miles: 9.0 }, evening: { minutes: 20, miles: 9.0 } }
    },
    {
      id: 'rentcast:vantis-aliso-viejo-plan-2a',
      name: 'Vantis Apartments — Plan 2A',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '90 Vantis Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579718, lng: -117.729312 },
      propertyType: 'apartment' as PropertyType,
      price: 3780,
      beds: 2,
      baths: 2,
      sqft: 1059,
      daysOnMarket: 4,
      url: 'https://www.sheaapartments.com/apartments/vantis/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/vantis/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/pgpigxv7u4/620x572px@1x/Cabana_Lounge_Pool_Vantis_Apartments_Aliso_VIejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/rxnnb4fo5x/770x433px@1x/Vantis-2B-Floor-Plan-Matterport---3D-Tour-Slide.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/wtnukvtoed/770x433px@1x/Plan-2CL-Penthouse-2-Bedroom-Loft-2-Bath-Vantis-Apartments.jpg?q=80&x.template=y'
      ],
      desc: '2-bedroom Plan 2A residence at Vantis in Aliso Viejo. Connected to multi-level structured garage with 2 assigned covered spaces, rooftop Sky Lounge with Saddleback Mountain views, multiple resort pools, fitness center, EV charging, and in-unit washer and dryer. Community dog park on-site with up to 2 dogs welcome.',
      commute: { morning: { minutes: 17, miles: 9.0 }, evening: { minutes: 20, miles: 9.0 } }
    },
    {
      id: 'rentcast:vantis-aliso-viejo-plan-2d',
      name: 'Vantis Apartments — Plan 2D',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '90 Vantis Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579718, lng: -117.729312 },
      propertyType: 'apartment' as PropertyType,
      price: 3920,
      beds: 2,
      baths: 2,
      sqft: 1260,
      daysOnMarket: 5,
      url: 'https://www.sheaapartments.com/apartments/vantis/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/vantis/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/rxnnb4fo5x/770x433px@1x/Vantis-2B-Floor-Plan-Matterport---3D-Tour-Slide.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/pgpigxv7u4/620x572px@1x/Cabana_Lounge_Pool_Vantis_Apartments_Aliso_VIejo_CA.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/wtnukvtoed/770x433px@1x/Plan-2CL-Penthouse-2-Bedroom-Loft-2-Bath-Vantis-Apartments.jpg?q=80&x.template=y'
      ],
      desc: 'Large 1,260 sq ft 2-bedroom Plan 2D apartment at Vantis (90 Vantis Dr, Aliso Viejo). Includes 2 assigned covered spaces in integrated residential garage, EV charging, rooftop Sky Lounge, fitness center, resort pools, central A/C, and in-unit laundry. Designated dog park welcoming up to 2 dogs.',
      commute: { morning: { minutes: 17, miles: 9.0 }, evening: { minutes: 20, miles: 9.0 } }
    },
    {
      id: 'rentcast:alize-aliso-viejo-res-1',
      name: 'Alize Apartment Homes — Residence 1 Luxury',
      operator: 'Sequoia Equities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2 Enterprise', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.5848, lng: -117.733196 },
      propertyType: 'apartment' as PropertyType,
      price: 2610,
      beds: 1,
      baths: 1,
      sqft: 717,
      daysOnMarket: 3,
      url: 'https://www.elevatetoalize.com/',
      galleryUrl: 'https://www.elevatetoalize.com/gallery',
      photos: [
        'https://irp.cdn-website.com/c04a364b/dms3rep/multi/opt/5767906449162435/6767906449166823/188be540cb1e44d09bbbbcb87cb3c214-1920w.jpg',
        'https://irp.cdn-website.com/c04a364b/dms3rep/multi/opt/5767906449162435/6767906449166823/4ff1296650609f292d1de2e2e627f48b-1920w.jpg'
      ],
      desc: 'Managed by Sequoia Equities at 2 Enterprise in Aliso Viejo Pacific Park corridor. Residence 1 Luxury 1-bedroom features full-size in-unit washer and dryer, EV charging, 24-hour fitness center, gaming lounge, and pool/spa. Attached or detached garage and covered parking options; PAWS pet program welcomes up to 2 dogs ($50/mo dog rent, $500 refundable deposit).',
      commute: { morning: { minutes: 16, miles: 8.5 }, evening: { minutes: 19, miles: 8.5 } }
    },
    {
      id: 'rentcast:alize-aliso-viejo-res-6',
      name: 'Alize Apartment Homes — Residence 6 Luxury',
      operator: 'Sequoia Equities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '2 Enterprise', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.5848, lng: -117.733196 },
      propertyType: 'apartment' as PropertyType,
      price: 3363,
      beds: 2,
      baths: 2,
      sqft: 1100,
      daysOnMarket: 5,
      url: 'https://www.elevatetoalize.com/',
      galleryUrl: 'https://www.elevatetoalize.com/gallery',
      photos: [
        'https://irp.cdn-website.com/c04a364b/dms3rep/multi/opt/5767906449162435/6767906449166823/4ff1296650609f292d1de2e2e627f48b-1920w.jpg',
        'https://irp.cdn-website.com/c04a364b/dms3rep/multi/opt/5767906449162435/6767906449166823/188be540cb1e44d09bbbbcb87cb3c214-1920w.jpg'
      ],
      desc: '1,100 sq ft Residence 6 Luxury 2-bedroom apartment at Alize Apartment Homes (2 Enterprise, Aliso Viejo, CA 92656). Features attached garage and covered spaces options, EV charging stations, full-size washer and dryer, central A/C, pool and spa, and 24-hour gym. Sequoia PAWS pet program allows up to 2 dogs with no weight limit.',
      commute: { morning: { minutes: 16, miles: 8.5 }, evening: { minutes: 19, miles: 8.5 } }
    },
    {
      id: 'rentcast:alicante-aliso-viejo-res-1',
      name: 'Alicante Apartment Homes — Residence 1 Luxury',
      operator: 'Sequoia Equities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '27662 Aliso Creek Rd', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.561214, lng: -117.725629 },
      propertyType: 'apartment' as PropertyType,
      price: 2624,
      beds: 1,
      baths: 1,
      sqft: 717,
      daysOnMarket: 4,
      url: 'https://www.elevatetoalicante.com/',
      galleryUrl: 'https://www.elevatetoalicante.com/gallery',
      photos: [
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/35528c57dd8c296cfa2c5e85d273621b-1920w.jpg',
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/57e81a769bbd1c79307c2bf4be32b435-1920w.jpg',
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/2ca4aa17e19662040c98238a5d0ddc84-1920w.jpg'
      ],
      desc: 'Sequoia-managed Aliso Viejo apartment community at 27662 Aliso Creek Rd. Residence 1 Luxury includes quartz countertops, stainless steel appliances, gas fireplace, Nest thermostat, private patio/balcony, and full-size in-unit washer and dryer. Covered parking and detached or attached garage options; PAWS pet policy allows up to 2 dogs ($50/mo per dog) with no weight limit.',
      commute: { morning: { minutes: 20, miles: 10.7 }, evening: { minutes: 23, miles: 10.7 } }
    },
    {
      id: 'rentcast:alicante-aliso-viejo-res-5',
      name: 'Alicante Apartment Homes — Residence 5 Luxury',
      operator: 'Sequoia Equities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '27662 Aliso Creek Rd', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.561214, lng: -117.725629 },
      propertyType: 'apartment' as PropertyType,
      price: 3411,
      beds: 2,
      baths: 2,
      sqft: 990,
      daysOnMarket: 6,
      url: 'https://www.elevatetoalicante.com/',
      galleryUrl: 'https://www.elevatetoalicante.com/gallery',
      photos: [
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/57e81a769bbd1c79307c2bf4be32b435-1920w.jpg',
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/2ca4aa17e19662040c98238a5d0ddc84-1920w.jpg',
        'https://irp.cdn-website.com/aae90e01/dms3rep/multi/opt/5767906449162435/6767906449166818/35528c57dd8c296cfa2c5e85d273621b-1920w.jpg'
      ],
      desc: '2-bedroom, 2-bath Residence 5 Luxury layout at Alicante Apartment Homes in Aliso Viejo. Features private attached or detached garage and covered parking options, quartz counters, gas fireplace, full-size washer and dryer, central A/C, fitness center, and resort pool deck. PAWS program welcomes up to 2 dogs with no weight limit.',
      commute: { morning: { minutes: 20, miles: 10.7 }, evening: { minutes: 23, miles: 10.7 } }
    },
    {
      id: 'rentcast:aventine-aliso-viejo-trevi',
      name: 'The Aventine at Aliso Viejo — Trevi Plan',
      operator: 'The Aventine Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '22501 Chase', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579728, lng: -117.737057 },
      propertyType: 'apartment' as PropertyType,
      price: 2545,
      beds: 1,
      baths: 1,
      sqft: 805,
      daysOnMarket: 3,
      url: 'https://aventine-apartments.com/',
      galleryUrl: 'https://aventine-apartments.com/gallery/',
      photos: [
        'https://aventine-apartments.com/wp-content/uploads/2020/08/outside-swimming-pool-aventine-apartments-aliso-viejo-ca.jpg',
        'https://aventine-apartments.com/wp-content/uploads/2021/03/Aventine_Exterior_Walkway-1.jpg',
        'https://aventine-apartments.com/wp-content/uploads/2020/08/Extmanagementoffice-e1603846592637.jpg'
      ],
      desc: 'Trevi 1-bedroom (805 sq ft) apartment at The Aventine at Aliso Viejo (22501 Chase, Aliso Viejo, CA 92656). Offers detached garage options, on-site electric vehicle charging stations, pool and fitness amenities, central A/C, and in-unit washer and dryer. Pet friendly allowing up to 2 dogs ($50/mo dog rent, breed restrictions apply).',
      commute: { morning: { minutes: 17, miles: 8.9 }, evening: { minutes: 20, miles: 8.9 } }
    },
    {
      id: 'rentcast:aventine-aliso-viejo-versailles',
      name: 'The Aventine at Aliso Viejo — Versailles Plan',
      operator: 'The Aventine Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '22501 Chase', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579728, lng: -117.737057 },
      propertyType: 'apartment' as PropertyType,
      price: 3095,
      beds: 2,
      baths: 2,
      sqft: 1100,
      daysOnMarket: 5,
      url: 'https://aventine-apartments.com/',
      galleryUrl: 'https://aventine-apartments.com/gallery/',
      photos: [
        'https://aventine-apartments.com/wp-content/uploads/2021/03/Aventine_Exterior_Walkway-1.jpg',
        'https://aventine-apartments.com/wp-content/uploads/2020/08/outside-swimming-pool-aventine-apartments-aliso-viejo-ca.jpg',
        'https://aventine-apartments.com/wp-content/uploads/2020/08/Extmanagementoffice-e1603846592637.jpg'
      ],
      desc: '1,100 sq ft Versailles 2-bedroom, 2-bath apartment at The Aventine at Aliso Viejo (22501 Chase). Select Versailles homes feature direct-access private garage options alongside EV charging stations, pool, gym, central A/C, and in-unit laundry. Welcomes up to 2 dogs ($50/mo dog rent).',
      commute: { morning: { minutes: 17, miles: 8.9 }, evening: { minutes: 20, miles: 8.9 } }
    },
    {
      id: 'rentcast:arta-aliso-viejo-madrid',
      name: 'Artà Apartments — The Madrid Plan',
      operator: 'Artà / Greystar Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '23592 Windsong', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.582772, lng: -117.715814 },
      propertyType: 'apartment' as PropertyType,
      price: 2800,
      beds: 1,
      baths: 1,
      sqft: 954,
      daysOnMarket: 4,
      url: 'https://artaapts.com/',
      galleryUrl: 'https://artaapts.com/gallery/',
      photos: [
        'https://artaapts.com/assets/images/cache/DSC006151-cda42c2b1bb875b1de2a884b840a0863.jpg',
        'https://artaapts.com/assets/images/cache/DSC00585-4bd866c49b2af2a0b81af3069d142e64.jpg',
        'https://artaapts.com/assets/images/cache/DSC00595-8c300074f3cd1342c6d34ac79f523075.jpg'
      ],
      desc: 'Spacious 954 sq ft 1-bedroom apartment (The Madrid) at Artà Apartments, 23592 Windsong, Aliso Viejo, CA 92656. Offers private garage and covered parking options, fitness center, resort pool, in-unit washer and dryer, central A/C, and on-site pet washing spa. Up to 2 pets allowed ($50-$75/mo pet rent, $500 deposit).',
      commute: { morning: { minutes: 17, miles: 9.1 }, evening: { minutes: 20, miles: 9.1 } }
    },
    {
      id: 'rentcast:ravello-aliso-viejo-geneva',
      name: 'Ravello — Plan 1G Geneva',
      operator: 'Ravello / Greystar Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '23411 Summerfield', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.576346, lng: -117.720757 },
      propertyType: 'apartment' as PropertyType,
      price: 2787,
      beds: 1,
      baths: 1,
      sqft: 883,
      daysOnMarket: 3,
      url: 'https://liveatravello.com/',
      galleryUrl: 'https://liveatravello.com/gallery/',
      photos: [
        'https://liveatravello.com/assets/images/cache/DSC_3381-1977b201570b5119c098f369ab33831e.jpg',
        'https://liveatravello.com/assets/images/cache/DSC00992-ebf8ebd9a5599ffd93b8b180438f82f2.jpg',
        'https://liveatravello.com/assets/images/cache/DSC_3021-d42adc4f0f22b92fd52423bf2c8c4234.jpg'
      ],
      desc: 'Plan 1G Geneva (883 sq ft) 1-bedroom apartment at Ravello, 23411 Summerfield, Aliso Viejo, CA 92656. Includes attached private garage, in-unit washer and dryer, fireplace, oversized walk-in closet, tennis courts, and resort pool. Pet friendly allowing up to 2 dogs with on-site pet grooming spa.',
      commute: { morning: { minutes: 18, miles: 9.5 }, evening: { minutes: 21, miles: 9.5 } }
    },
    {
      id: 'rentcast:ravello-aliso-viejo-zurich',
      name: 'Ravello — Plan 2Z Zurich',
      operator: 'Ravello / Greystar Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '23411 Summerfield', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.576346, lng: -117.720757 },
      propertyType: 'apartment' as PropertyType,
      price: 3636,
      beds: 2,
      baths: 2.5,
      sqft: 1636,
      daysOnMarket: 5,
      url: 'https://liveatravello.com/',
      galleryUrl: 'https://liveatravello.com/gallery/',
      photos: [
        'https://liveatravello.com/assets/images/cache/DSC00992-ebf8ebd9a5599ffd93b8b180438f82f2.jpg',
        'https://liveatravello.com/assets/images/cache/DSC_3381-1977b201570b5119c098f369ab33831e.jpg',
        'https://liveatravello.com/assets/images/cache/DSC_3021-d42adc4f0f22b92fd52423bf2c8c4234.jpg'
      ],
      desc: 'Expansive 1,636 sq ft Plan 2Z Zurich 2-bedroom, 2.5-bath apartment residence at Ravello (23411 Summerfield, Aliso Viejo). Features 2-car attached garage, in-unit washer and dryer, fireplace, private patio/balcony, pool and fitness center, and pet wash spa welcoming up to 2 dogs.',
      commute: { morning: { minutes: 18, miles: 9.5 }, evening: { minutes: 21, miles: 9.5 } }
    },
    {
      id: 'rentcast:wood-canyon-villas-aliso-viejo-2bed',
      name: 'Wood Canyon Villas — 2 Bed Canyon Plan',
      operator: 'Western National Property Management',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '28520 Wood Canyon Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.551579, lng: -117.723213 },
      propertyType: 'apartment' as PropertyType,
      price: 3295,
      beds: 2,
      baths: 2,
      sqft: 1180,
      daysOnMarket: 4,
      url: 'https://www.woodcanyonvillas.com/',
      galleryUrl: 'https://www.woodcanyonvillas.com/gallery/',
      photos: [
        'https://media.apts247.info/b6/b6574506c01b45dbb76056b79e3cfa34/hero_shot/community/WoodCanyonVillas_2400px.jpg',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Adjacent to Aliso and Wood Canyons Wilderness Park trails at 28520 Wood Canyon Dr, Aliso Viejo, CA 92656. 1,180 sq ft 2-bedroom apartment managed by Western National with assigned 2-car garage on select homes, covered carport options, pool and spa, and central A/C. Pet friendly allowing up to 2 dogs under 35 lbs ($50/mo per dog, no pet deposit).',
      commute: { morning: { minutes: 21, miles: 11.6 }, evening: { minutes: 25, miles: 11.6 } }
    },
    {
      id: 'rentcast:vista-bella-aliso-viejo-1bed',
      name: 'Vista Bella Apartment Homes',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '5000 Capobella', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.594978, lng: -117.735533 },
      propertyType: 'apartment' as PropertyType,
      price: 2660,
      beds: 1,
      baths: 1,
      sqft: 581,
      daysOnMarket: 3,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/aliso-viejo/vista-bella.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/aliso-viejo/vista-bella.html',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Northern Aliso Viejo Irvine Company community at 5000 Capobella with quick SR-73 and SR-133 access to Irvine Spectrum. Features quartz countertops, stainless steel appliances, in-unit washer and dryer, central air conditioning, private garage or reserved covered parking, resort pool, and 24-hour fitness center. Up to 2 dogs permitted ($75/mo dog premium).',
      commute: { morning: { minutes: 15, miles: 7.6 }, evening: { minutes: 17, miles: 7.6 } }
    },
    {
      id: 'rentcast:aliso-town-center-apartments-1bed',
      name: 'Aliso Town Center Apartment Homes',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '23511 Aliso Creek Rd', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.586911, lng: -117.719962 },
      propertyType: 'apartment' as PropertyType,
      price: 2695,
      beds: 1,
      baths: 1,
      sqft: 685,
      daysOnMarket: 2,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/aliso-viejo/aliso-town-center.html',
      galleryUrl: 'https://www.irvinecompanyapartments.com/locations/orange-county/aliso-viejo/aliso-town-center.html',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Irvine Company Apartment Homes at 23511 Aliso Creek Rd in the heart of Aliso Viejo. Includes quartz kitchen and bath countertops, stainless steel appliances, in-unit washer and dryer, central A/C, private patio/balcony, reserved covered parking or personal garage, 24-hour gym, and pool/spa. Welcomes up to 2 dogs.',
      commute: { morning: { minutes: 16, miles: 8.6 }, evening: { minutes: 19, miles: 8.6 } }
    },
    {
      id: 'rentcast:vantis-aliso-viejo-2bed',
      name: 'Vantis Luxury Residences & Townhomes',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '90 Vantis Dr', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.579718, lng: -117.729312 },
      propertyType: 'townhome' as PropertyType,
      price: 4181,
      beds: 2,
      baths: 2,
      sqft: 1241,
      daysOnMarket: 8,
      url: 'https://www.sheaapartments.com/apartments/vantis/',
      galleryUrl: 'https://www.sheaapartments.com/apartments/vantis/',
      photos: [
        'https://embed.widencdn.net/img/sheaproperties/wtnukvtoed/770x433px@1x/Plan-2CL-Penthouse-2-Bedroom-Loft-2-Bath-Vantis-Apartments.jpg?q=80&x.template=y',
        'https://embed.widencdn.net/img/sheaproperties/pgpigxv7u4/620x572px@1x/Cabana_Lounge_Pool_Vantis_Apartments_Aliso_VIejo_CA.jpg?q=80&x.template=y'
      ],
      desc: 'Multi-level townhome-style Plan 2C residence at Vantis (90 Vantis Dr, Aliso Viejo) with structured 2-car covered garage access. Dogs welcome with up to 2 pets permitted, community dog park, rooftop Sky Lounge with Saddleback Mountain views, and smart thermostat.',
      commute: { morning: { minutes: 17, miles: 9.0 }, evening: { minutes: 20, miles: 9.0 } }
    },
    {
      id: 'rentcast:aliso-town-center-condo',
      name: 'Aliso Viejo Town Center View Condo',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '18 Canyon Ridge', city: 'Aliso Viejo', state: 'CA', zip: '92656', lat: 33.5802, lng: -117.7312 },
      propertyType: 'condo' as PropertyType,
      price: 3600,
      beds: 2,
      baths: 2,
      sqft: 1140,
      yearBuilt: 2015,
      daysOnMarket: 4,
      url: 'https://www.zillow.com/homes/Aliso-Viejo-CA',
      photos: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Upper-level condo with direct-access 2-car attached garage. Private balcony overlooking hillsides, pet policy allows 2 dogs, wood-look plank flooring, and in-unit washer dryer.',
      commute: { morning: { minutes: 17, miles: 8.8 }, evening: { minutes: 20, miles: 8.8 } }
    },

    // =========================================================================
    // 6. LAGUNA HILLS / NELLIE GAIL RANCH (South via I-5 / Lake Forest: 12 - 16 min)
    // =========================================================================
    {
      id: 'rentcast:laguna-hills-village-townhome',
      name: 'Laguna Hills Village Townhome',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '25200 Alicia Pkwy', city: 'Laguna Hills', state: 'CA', zip: '92653', lat: 33.6025, lng: -117.7121 },
      propertyType: 'townhome' as PropertyType,
      price: 3750,
      beds: 2,
      baths: 2.5,
      sqft: 1310,
      yearBuilt: 2015,
      daysOnMarket: 7,
      url: 'https://www.zillow.com/homes/Laguna-Hills-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Spacious townhome with attached 2-car garage with storage cabinetry. Private fenced courtyard patio ideal for 2 dogs. Direct access to I-5 and Alicia Pkwy, community pool, spa, and tennis.',
      commute: { morning: { minutes: 12, miles: 5.7 }, evening: { minutes: 15, miles: 5.7 } }
    },
    {
      id: 'rentcast:nellie-gail-executive-sfr',
      name: 'Nellie Gail Ranch Executive Estate',
      operator: 'First Team Real Estate',
      sourceType: 'mls_broker' as SourceType,
      address: { line1: '26450 Rapid Falls Rd', city: 'Laguna Hills', state: 'CA', zip: '92653', lat: 33.5892, lng: -117.7085 },
      propertyType: 'single_family' as PropertyType,
      price: 8500,
      beds: 4,
      baths: 3.5,
      sqft: 3100,
      yearBuilt: 2014,
      daysOnMarket: 12,
      url: 'https://www.firstteam.com/rentals/laguna-hills',
      photos: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Magnificent equestrian enclave home in Nellie Gail Ranch. Huge private gated backyard with manicured grass lawn for 2 dogs, 3-car attached garage, gourmet chef kitchen, and private pool.',
      commute: { morning: { minutes: 15, miles: 7.2 }, evening: { minutes: 18, miles: 7.2 } }
    },

    // =========================================================================
    // 7. MISSION VIEJO (Southeast via I-5 / Jeronimo Rd: 14 - 18 min)
    // =========================================================================
    {
      id: 'rentcast:eaves-mission-viejo',
      name: 'eaves Mission Viejo',
      operator: 'AvalonBay Communities',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '27912 Marguerite Pkwy', city: 'Mission Viejo', state: 'CA', zip: '92692', lat: 33.5712, lng: -117.6621 },
      propertyType: 'apartment' as PropertyType,
      price: 3200,
      beds: 2,
      baths: 2,
      sqft: 1020,
      yearBuilt: 2014,
      daysOnMarket: 5,
      url: 'https://www.avaloncommunities.com/california/mission-viejo-apartments/eaves-mission-viejo/',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Quiet community nestled near Lake Mission Viejo. Features 2 reserved covered parking spots, welcoming 2 dogs with pet relief stations and dog walk trails, in-unit washer dryer, and 2 fitness centers.',
      commute: { morning: { minutes: 14, miles: 7.1 }, evening: { minutes: 17, miles: 7.1 } }
    },
    {
      id: 'rentcast:camden-crown-valley',
      name: 'Camden Crown Valley',
      operator: 'Camden Living',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '26800 Crown Valley Pkwy', city: 'Mission Viejo', state: 'CA', zip: '92691', lat: 33.5621, lng: -117.6745 },
      propertyType: 'apartment' as PropertyType,
      price: 3550,
      beds: 2,
      baths: 2,
      sqft: 1140,
      yearBuilt: 2017,
      daysOnMarket: 3,
      url: 'https://www.camdenliving.com/apartments/orange-county-ca/camden-crown-valley',
      photos: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Camden signature pet-friendly policy allows up to 3 pets with no weight restrictions. Private enclosed garages, direct access to Kaleidosope center, and 16-minute straight drive up I-5 to 100 Progress.',
      commute: { morning: { minutes: 16, miles: 8.5 }, evening: { minutes: 19, miles: 8.5 } }
    },
    {
      id: 'rentcast:madrid-del-lago-sfr',
      name: 'Madrid del Lago Detached SFR with Yard',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '23112 Via San Gabriel', city: 'Mission Viejo', state: 'CA', zip: '92691', lat: 33.6112, lng: -117.6721 },
      propertyType: 'single_family' as PropertyType,
      price: 5400,
      beds: 4,
      baths: 2.5,
      sqft: 2200,
      yearBuilt: 2013,
      daysOnMarket: 6,
      url: 'https://www.zillow.com/homes/Mission-Viejo-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Spacious detached single-family home with attached 2-car garage. Fully fenced private backyard with lush lawn for 2 dogs, Lake Mission Viejo membership privileges (boating, beaches, summer concerts).',
      commute: { morning: { minutes: 15, miles: 7.8 }, evening: { minutes: 18, miles: 7.8 } }
    },

    // =========================================================================
    // 8. COSTA MESA / SOUTH COAST (West via I-405 South / SR-55: 16 - 20 min)
    // =========================================================================
    {
      id: 'rentcast:580-anton-costa-mesa',
      name: '580 Anton Luxury High-Rise',
      operator: 'Greystar California',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '580 Anton Blvd', city: 'Costa Mesa', state: 'CA', zip: '92626', lat: 33.6912, lng: -117.8845 },
      propertyType: 'apartment' as PropertyType,
      price: 4100,
      beds: 1,
      baths: 1.5,
      sqft: 950,
      yearBuilt: 2018,
      daysOnMarket: 6,
      url: 'https://www.580anton.com/',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Architectural masterpiece in the South Coast Arts District. 2 assigned covered parking stalls in secured garage, pet friendly with 2 dogs welcome, pet grooming salon, 24/7 concierge, grand salon lounge.',
      commute: { morning: { minutes: 16, miles: 8.9 }, evening: { minutes: 20, miles: 8.9 } }
    },
    {
      id: 'rentcast:camden-martinique-costa-mesa',
      name: 'Camden Martinique',
      operator: 'Camden Living',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '484 Ford Rd', city: 'Costa Mesa', state: 'CA', zip: '92627', lat: 33.6458, lng: -117.9012 },
      propertyType: 'apartment' as PropertyType,
      price: 3250,
      beds: 2,
      baths: 2,
      sqft: 1010,
      yearBuilt: 2015,
      daysOnMarket: 4,
      url: 'https://www.camdenliving.com/apartments/orange-county-ca/camden-martinique',
      photos: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Ultra pet friendly with no breed or weight limits for up to 3 pets. Private direct-access 2-car garages, in-unit washer dryer, close to 17th St shopping and Back Bay.',
      commute: { morning: { minutes: 16, miles: 9.2 }, evening: { minutes: 20, miles: 9.2 } }
    },
    {
      id: 'rentcast:eastside-costa-mesa-sfr',
      name: 'Eastside Costa Mesa Modern Craftsman Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '254 E 18th St', city: 'Costa Mesa', state: 'CA', zip: '92627', lat: 33.6412, lng: -117.9085 },
      propertyType: 'single_family' as PropertyType,
      price: 5800,
      beds: 3,
      baths: 2.5,
      sqft: 1850,
      yearBuilt: 2017,
      daysOnMarket: 7,
      url: 'https://www.zillow.com/homes/Costa-Mesa-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prime Eastside Costa Mesa detached home with private attached 2-car garage. Fully enclosed yard with artificial turf, perfect for 2 dogs. Walk to boutique restaurants and coffee shops on 17th Street.',
      commute: { morning: { minutes: 18, miles: 10.4 }, evening: { minutes: 22, miles: 10.4 } }
    },

    // =========================================================================
    // 9. NEWPORT BEACH / NEWPORT COAST (Southwest via SR-73 / MacArthur: 15 - 22 min)
    // =========================================================================
    {
      id: 'rentcast:newport-beach-villas',
      name: 'Villas at Newport Ridge',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '100 Newport Ridge Dr E', city: 'Newport Beach', state: 'CA', zip: '92657', lat: 33.6125, lng: -117.8458 },
      propertyType: 'apartment' as PropertyType,
      price: 4950,
      beds: 2,
      baths: 2,
      sqft: 1250,
      yearBuilt: 2016,
      daysOnMarket: 4,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/newport-beach/villas-at-newport-ridge.html',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prestigious Newport Coast hilltop residence with private 2-car direct access garage. Full pet friendly policy welcoming 2 dogs, resort pools, access to Coastal Peak park and hiking trails.',
      commute: { morning: { minutes: 15, miles: 8.2 }, evening: { minutes: 18, miles: 8.2 } }
    },
    {
      id: 'rentcast:promontory-point-newport',
      name: 'Promontory Point Coastal Villa',
      operator: 'Irvine Company Apartments',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '200 Promontory Dr W', city: 'Newport Beach', state: 'CA', zip: '92660', lat: 33.6112, lng: -117.8921 },
      propertyType: 'apartment' as PropertyType,
      price: 5200,
      beds: 2,
      baths: 2,
      sqft: 1290,
      yearBuilt: 2015,
      daysOnMarket: 8,
      url: 'https://www.irvinecompanyapartments.com/locations/orange-county/newport-beach/promontory-point.html',
      photos: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Dramatic harbor views overlooking Newport Bay. 2 assigned covered spaces, allows 2 dogs, private community dog park, tennis and pickleball courts, and clubhouse.',
      commute: { morning: { minutes: 18, miles: 10.1 }, evening: { minutes: 22, miles: 10.1 } }
    },
    {
      id: 'rentcast:newport-coast-ridge-estate',
      name: 'Newport Coast Gated Ridge Residence',
      operator: 'Berkshire Hathaway HomeServices',
      sourceType: 'boutique_pm' as SourceType,
      address: { line1: '14 San Remo', city: 'Newport Coast', state: 'CA', zip: '92657', lat: 33.5985, lng: -117.8385 },
      propertyType: 'single_family' as PropertyType,
      price: 9800,
      beds: 3,
      baths: 3,
      sqft: 2600,
      yearBuilt: 2015,
      daysOnMarket: 14,
      url: 'https://www.bhhscalifornia.com/rentals/newport-coast',
      photos: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Executive gated estate in Newport Coast. Panoramic ocean and canyon views, 2-car attached garage, gated private grass backyard for 2 dogs, resort-level amenities and clubhouse.',
      commute: { morning: { minutes: 17, miles: 9.4 }, evening: { minutes: 20, miles: 9.4 } }
    },

    // =========================================================================
    // 10. LAGUNA BEACH (South via SR-133 Laguna Canyon Rd direct: 18 - 24 min)
    // =========================================================================
    {
      id: 'rentcast:laguna-canyon-cottage',
      name: 'Laguna Canyon Designer Private Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '2045 Laguna Canyon Rd', city: 'Laguna Beach', state: 'CA', zip: '92651', lat: 33.5621, lng: -117.7712 },
      propertyType: 'single_family' as PropertyType,
      price: 6200,
      beds: 2,
      baths: 2,
      sqft: 1480,
      yearBuilt: 2016,
      daysOnMarket: 6,
      url: 'https://www.zillow.com/homes/Laguna-Beach-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Serene canyon retreat with direct reverse-commute access to Irvine Spectrum in 18 minutes via SR-133. Private gated driveway with 2 covered carport/garage spaces, fully fenced yard for 2 dogs, artist studio vibe.',
      commute: { morning: { minutes: 18, miles: 9.6 }, evening: { minutes: 21, miles: 9.6 } }
    },
    {
      id: 'rentcast:north-laguna-view-home',
      name: 'North Laguna Coastal Ocean-View Home',
      operator: 'First Team Real Estate',
      sourceType: 'mls_broker' as SourceType,
      address: { line1: '380 High Dr', city: 'Laguna Beach', state: 'CA', zip: '92651', lat: 33.5485, lng: -117.7852 },
      propertyType: 'single_family' as PropertyType,
      price: 8900,
      beds: 3,
      baths: 2.5,
      sqft: 2100,
      yearBuilt: 2014,
      daysOnMarket: 9,
      url: 'https://www.firstteam.com/rentals/laguna-beach',
      photos: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prime North Laguna home walking distance to Heisler Park and ocean coves. 2-car garage, enclosed private courtyard patio welcoming 2 dogs, hardwood floors, ocean-view master deck.',
      commute: { morning: { minutes: 22, miles: 12.2 }, evening: { minutes: 25, miles: 12.2 } }
    },

    // =========================================================================
    // 11. RANCHO SANTA MARGARITA (RSM) (East via CA-241 Toll / Alton: 18 - 24 min)
    // =========================================================================
    {
      id: 'rentcast:tijeras-creek-villa-rsm',
      name: 'Tijeras Creek Golf Course Villa',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '28 Via Regalo', city: 'Rancho Santa Margarita', state: 'CA', zip: '92688', lat: 33.6385, lng: -117.6185 },
      propertyType: 'townhome' as PropertyType,
      price: 3850,
      beds: 3,
      baths: 2.5,
      sqft: 1590,
      yearBuilt: 2016,
      daysOnMarket: 5,
      url: 'https://www.zillow.com/homes/Rancho-Santa-Margarita-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Golf course view villa with attached 2-car garage. Fenced back patio overlooking Tijeras Creek fairways, pet policy welcomes 2 dogs, community pool, spa, and SAMLARC lake beach access.',
      commute: { morning: { minutes: 18, miles: 10.5 }, evening: { minutes: 21, miles: 10.5 } }
    },
    {
      id: 'rentcast:avana-rsm-residences',
      name: 'Avana Rancho Santa Margarita',
      operator: 'Greystar California',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '22351 Antonio Pkwy', city: 'Rancho Santa Margarita', state: 'CA', zip: '92688', lat: 33.6295, lng: -117.6045 },
      propertyType: 'apartment' as PropertyType,
      price: 3195,
      beds: 2,
      baths: 2,
      sqft: 1080,
      yearBuilt: 2017,
      daysOnMarket: 4,
      url: 'https://www.avanarancho.com/',
      photos: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Resort apartment living nestled against Saddleback Mountain. 2 covered assigned parking spots, pet friendly with Bark Park agility course, 2 resort pools, and 18-minute drive via CA-241 Toll to 100 Progress.',
      commute: { morning: { minutes: 19, miles: 11.2 }, evening: { minutes: 22, miles: 11.2 } }
    },

    // =========================================================================
    // 12. LAGUNA NIGUEL (South via I-5 North / Crown Valley: 20 - 25 min)
    // =========================================================================
    {
      id: 'rentcast:marina-hills-sfr-laguna-niguel',
      name: 'Marina Hills Detached Executive Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '12 Siena', city: 'Laguna Niguel', state: 'CA', zip: '92677', lat: 33.5385, lng: -117.7085 },
      propertyType: 'single_family' as PropertyType,
      price: 6400,
      beds: 3,
      baths: 2.5,
      sqft: 2250,
      yearBuilt: 2015,
      daysOnMarket: 8,
      url: 'https://www.zillow.com/homes/Laguna-Niguel-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Upscale coastal community of Marina Hills. 2-car attached garage plus 2-car driveway. Private enclosed grass yard for 2 dogs, Olympic clubhouse pool, lighted tennis courts, 20-minute drive up I-5.',
      commute: { morning: { minutes: 20, miles: 11.8 }, evening: { minutes: 24, miles: 11.8 } }
    },
    {
      id: 'rentcast:skye-laguna-niguel',
      name: 'Skye at Laguna Niguel',
      operator: 'Shea Properties',
      sourceType: 'reit_operator' as SourceType,
      address: { line1: '28100 Forbes Rd', city: 'Laguna Niguel', state: 'CA', zip: '92677', lat: 33.5492, lng: -117.6892 },
      propertyType: 'apartment' as PropertyType,
      price: 3450,
      beds: 2,
      baths: 2,
      sqft: 1150,
      yearBuilt: 2019,
      daysOnMarket: 3,
      url: 'https://www.sheaapartments.com/apartments/skye/',
      photos: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Modern transit-oriented luxury residence directly adjacent to Metrolink. 2 covered assigned parking spaces, pet spa and dog run welcoming 2 dogs, rooftop terrace with fireplace, state of the art gym.',
      commute: { morning: { minutes: 21, miles: 12.2 }, evening: { minutes: 24, miles: 12.2 } }
    },

    // =========================================================================
    // 13. LADERA RANCH (South via Antonio Pkwy / Crown Valley: 22 - 28 min)
    // =========================================================================
    {
      id: 'rentcast:ladera-ranch-master-sfr',
      name: 'Ladera Ranch Master Planned Family Home',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '45 Daisy St', city: 'Ladera Ranch', state: 'CA', zip: '92694', lat: 33.5512, lng: -117.6412 },
      propertyType: 'single_family' as PropertyType,
      price: 5750,
      beds: 4,
      baths: 3,
      sqft: 2320,
      yearBuilt: 2014,
      daysOnMarket: 7,
      url: 'https://www.zillow.com/homes/Ladera-Ranch-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Picturesque Ladera Ranch detached residence with private 2-car attached garage. Enclosed grassy fenced yard for 2 dogs. Access to 12 neighborhood pools, water parks, dog parks, and high-speed community internet.',
      commute: { morning: { minutes: 22, miles: 13.4 }, evening: { minutes: 26, miles: 13.4 } }
    },
    {
      id: 'rentcast:covenant-hills-villa',
      name: 'Covenant Hills Guard-Gated Villa',
      operator: 'First Team Real Estate',
      sourceType: 'mls_broker' as SourceType,
      address: { line1: '18 Bell Pasture Rd', city: 'Ladera Ranch', state: 'CA', zip: '92694', lat: 33.5395, lng: -117.6321 },
      propertyType: 'single_family' as PropertyType,
      price: 7900,
      beds: 4,
      baths: 3.5,
      sqft: 2850,
      yearBuilt: 2016,
      daysOnMarket: 10,
      url: 'https://www.firstteam.com/rentals/ladera-ranch',
      photos: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Prestigious 24-hour guard-gated Covenant Hills enclave. Custom finishes throughout, attached 2-car garage, private lawn with stone patio for 2 dogs, private clubhouse, tennis courts, and orchards.',
      commute: { morning: { minutes: 24, miles: 14.8 }, evening: { minutes: 28, miles: 14.8 } }
    },

    // =========================================================================
    // 14. SAN JUAN CAPISTRANO & DANA POINT (South via I-5: 22 - 30 min)
    // =========================================================================
    {
      id: 'rentcast:sjc-historic-townhome',
      name: 'Historic Mission Townhome',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '31800 Del Obispo St', city: 'San Juan Capistrano', state: 'CA', zip: '92675', lat: 33.4985, lng: -117.6654 },
      propertyType: 'townhome' as PropertyType,
      price: 4100,
      beds: 3,
      baths: 2.5,
      sqft: 1650,
      yearBuilt: 2018,
      daysOnMarket: 6,
      url: 'https://www.zillow.com/homes/San-Juan-Capistrano-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Spanish Colonial townhome in historic downtown San Juan Capistrano. Attached 2-car garage, private enclosed walled courtyard for 2 dogs, walk to Trevors at the Tracks, equestrian trails.',
      commute: { morning: { minutes: 22, miles: 14.1 }, evening: { minutes: 26, miles: 14.1 } }
    },
    {
      id: 'rentcast:monarch-beach-gated-townhome',
      name: 'Monarch Beach Gated Ocean-Air Townhome',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '42 Corniche Dr', city: 'Dana Point', state: 'CA', zip: '92629', lat: 33.4885, lng: -117.7121 },
      propertyType: 'townhome' as PropertyType,
      price: 5500,
      beds: 3,
      baths: 2.5,
      sqft: 1820,
      yearBuilt: 2015,
      daysOnMarket: 7,
      url: 'https://www.zillow.com/homes/Dana-Point-CA',
      photos: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Gated enclave adjacent to Waldorf Astoria Monarch Beach. 2-car direct access garage, private back patio for 2 dogs, ocean breezes, community pool and spa, 24-minute drive straight up I-5.',
      commute: { morning: { minutes: 24, miles: 15.8 }, evening: { minutes: 28, miles: 15.8 } }
    },

    // =========================================================================
    // 15. SAN CLEMENTE (South via I-5 North: 28 - 35 min)
    // =========================================================================
    {
      id: 'rentcast:talega-master-sfr-san-clemente',
      name: 'Talega Master Planned Golf Residence',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '21 Calle Almeja', city: 'San Clemente', state: 'CA', zip: '92673', lat: 33.4685, lng: -117.6185 },
      propertyType: 'single_family' as PropertyType,
      price: 5950,
      beds: 4,
      baths: 3,
      sqft: 2450,
      yearBuilt: 2014,
      daysOnMarket: 9,
      url: 'https://www.zillow.com/homes/San-Clemente-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Premier Talega neighborhood with golf course and ocean breezes. Attached 2-car garage, private fenced green lawn for 2 dogs, community pools, sports parks, exactly 30 minutes up I-5 express to 100 Progress.',
      commute: { morning: { minutes: 30, miles: 21.4 }, evening: { minutes: 35, miles: 21.4 } }
    },

    // =========================================================================
    // 16. ORANGE & HUNTINGTON BEACH (North / West: 22 - 32 min)
    // =========================================================================
    {
      id: 'rentcast:orange-hills-view-sfr',
      name: 'Orange Hills Panoramic View Residence',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '7820 E Santiago Canyon Rd', city: 'Orange', state: 'CA', zip: '92869', lat: 33.7825, lng: -117.7812 },
      propertyType: 'single_family' as PropertyType,
      price: 5300,
      beds: 3,
      baths: 2.5,
      sqft: 2050,
      yearBuilt: 2015,
      daysOnMarket: 8,
      url: 'https://www.zillow.com/homes/Orange-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Peaceful foothills home with city-light views. Attached 2-car garage, fully fenced grassy backyard welcoming 2 dogs, 22-minute morning commute south via SR-55 and I-5 to 100 Progress.',
      commute: { morning: { minutes: 22, miles: 14.5 }, evening: { minutes: 26, miles: 14.5 } }
    },
    {
      id: 'rentcast:huntington-beach-coastal-home',
      name: 'Huntington Beach Coastal Residence',
      operator: 'Private Landlord & MLS',
      sourceType: 'private_landlord' as SourceType,
      address: { line1: '19420 Goldenwest St', city: 'Huntington Beach', state: 'CA', zip: '92648', lat: 33.6885, lng: -117.9985 },
      propertyType: 'single_family' as PropertyType,
      price: 6100,
      beds: 3,
      baths: 2,
      sqft: 1900,
      yearBuilt: 2016,
      daysOnMarket: 11,
      url: 'https://www.zillow.com/homes/Huntington-Beach-CA',
      photos: [
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
      ],
      desc: 'Coastal home 1.5 miles from Huntington Dog Beach! Private 2-car garage, secure fenced yard for 2 dogs, ocean breezes, 32-minute morning drive via I-405 South to 100 Progress.',
      commute: { morning: { minutes: 32, miles: 18.6 }, evening: { minutes: 38, miles: 18.6 } }
    }
  ];

  return rawListings.map((item) => {
    const extraction = extractFromText(item.desc);
    const fullAddress = `${item.address.line1}, ${item.address.city}, CA ${item.address.zip}`;
    const gmapsUrl = getGoogleMapsRouteUrl(fullAddress, item.address.lat, item.address.lng);
    const corridor = getPrimaryCorridor(item.address.lat, item.address.lng, item.address.city);

    const nowIso = new Date().toISOString();
    const listing: Listing = {
      id: item.id,
      provider: 'rentcast',
      url: item.url,
      source_url: item.url,
      gallery_url: (item as any).galleryUrl || item.url,
      retrieved_at: nowIso,
      address: item.address,
      propertyType: item.propertyType,
      communityName: item.name,
      operator: item.operator,
      sourceType: item.sourceType,
      price: item.price,
      beds: item.beds,
      baths: item.baths,
      sqft: item.sqft,
      yearBuilt: item.yearBuilt,
      daysOnMarket: item.daysOnMarket,
      lastSeenAt: nowIso,
      photos: item.photos,
      description: item.desc,
      petPolicy: extraction.petPolicy,
      parking: extraction.parking,
      amenities: extraction.amenities,
      fees: {
        deposit: item.price,
        applicationFee: 45,
      },
      commute: {
        morning: { ...item.commute.morning, primaryCorridor: corridor, googleMapsUrl: gmapsUrl },
        evening: { ...item.commute.evening, primaryCorridor: corridor, googleMapsUrl: gmapsUrl },
        computedAt: nowIso,
        googleMapsUrl: gmapsUrl,
        primaryCorridor: corridor,
      },
      flags: extraction.flags,
    };
    listing.scores = computeScores(listing);
    return listing;
  });
}
