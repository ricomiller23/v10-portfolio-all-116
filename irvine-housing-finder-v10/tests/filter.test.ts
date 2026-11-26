import { describe, it, expect } from "vitest";
import { applyFilters, normalizeCityAlias, listingRegistry } from "../lib/providers";
import { getIrvineLuxuryLiveListings } from "../lib/providers/rentcast";
import { Listing } from "../lib/providers/types";

describe("Regional Multi-City, Aliso Viejo Apartments & 40-Minute Filter Suite", () => {
  const sampleListings: Listing[] = [
    {
      id: "test-aliso-1",
      provider: "rentcast",
      url: "https://www.sheaapartments.com/apartments/vantis/",
      source_url: "https://www.sheaapartments.com/apartments/vantis/",
      retrieved_at: new Date().toISOString(),
      address: { line1: "90 Vantis Dr", city: "Aliso Viejo", state: "CA", zip: "92656", lat: 33.579718, lng: -117.729312 },
      propertyType: "apartment",
      operator: "Shea Properties",
      sourceType: "reit_operator",
      price: 2920,
      beds: 1,
      baths: 1,
      sqft: 742,
      lastSeenAt: new Date().toISOString(),
      photos: [],
      petPolicy: { dogsAllowed: true, twoDogsOk: "yes" },
      parking: { coveredConfirmed: true, twoCarsCovered: "yes" },
      amenities: {},
      fees: {},
      flags: [],
      commute: {
        morning: { minutes: 17, miles: 9.0, primaryCorridor: "SR-133 Toll", googleMapsUrl: "https://maps.google.com" },
        evening: { minutes: 20, miles: 9.0, primaryCorridor: "SR-133 Toll", googleMapsUrl: "https://maps.google.com" },
        computedAt: new Date().toISOString()
      },
      scores: { overall: 86, lincolnParity: 88, value: 84, dogFriendly: 88 }
    },
    {
      id: "test-lakeforest-1",
      provider: "rentcast",
      url: "https://www.avaloncommunities.com/california/lake-forest-apartments/avalon-baker-ranch/",
      source_url: "https://www.avaloncommunities.com/california/lake-forest-apartments/avalon-baker-ranch/",
      retrieved_at: new Date().toISOString(),
      address: { line1: "12 Alton Pkwy", city: "Lake Forest", state: "CA", zip: "92630", lat: 33.66, lng: -117.68 },
      propertyType: "townhome",
      operator: "Shea Properties / Private Landlord",
      sourceType: "private_landlord",
      price: 4250,
      beds: 3,
      baths: 2.5,
      sqft: 1680,
      lastSeenAt: new Date().toISOString(),
      photos: [],
      petPolicy: { dogsAllowed: true, twoDogsOk: "yes" },
      parking: { coveredConfirmed: true, twoCarsCovered: "yes" },
      amenities: {},
      fees: {},
      flags: [],
      commute: {
        morning: { minutes: 11, miles: 5.6, primaryCorridor: "Alton Pkwy", googleMapsUrl: "https://maps.google.com" },
        evening: { minutes: 13, miles: 5.6, primaryCorridor: "Alton Pkwy", googleMapsUrl: "https://maps.google.com" },
        computedAt: new Date().toISOString()
      },
      scores: { overall: 88, lincolnParity: 92, value: 85, dogFriendly: 90 }
    },
    {
      id: "test-sanclemente-1",
      provider: "rentcast",
      url: "https://www.zillow.com/homes/San-Clemente-CA",
      source_url: "https://www.zillow.com/homes/San-Clemente-CA",
      retrieved_at: new Date().toISOString(),
      address: { line1: "21 Calle Almeja", city: "San Clemente", state: "CA", zip: "92673", lat: 33.46, lng: -117.61 },
      propertyType: "single_family",
      operator: "Private Landlord & MLS",
      sourceType: "private_landlord",
      price: 5950,
      beds: 4,
      baths: 3,
      sqft: 2450,
      lastSeenAt: new Date().toISOString(),
      photos: [],
      petPolicy: { dogsAllowed: true, twoDogsOk: "yes" },
      parking: { coveredConfirmed: true, twoCarsCovered: "yes" },
      amenities: {},
      fees: {},
      flags: [],
      commute: {
        morning: { minutes: 30, miles: 21.4, primaryCorridor: "I-5 North", googleMapsUrl: "https://maps.google.com" },
        evening: { minutes: 35, miles: 21.4, primaryCorridor: "I-5 North", googleMapsUrl: "https://maps.google.com" },
        computedAt: new Date().toISOString()
      },
      scores: { overall: 80, lincolnParity: 88, value: 82, dogFriendly: 95 }
    }
  ];

  it("normalizes Alisa Viejo, Aliso Viejo, and 92656 to Aliso Viejo", () => {
    expect(normalizeCityAlias("Alisa Viejo")).toBe("Aliso Viejo");
    expect(normalizeCityAlias("Alisa Viejo, California")).toBe("Aliso Viejo");
    expect(normalizeCityAlias("alisa viejo, ca")).toBe("Aliso Viejo");
    expect(normalizeCityAlias("Aliso Viejo, CA")).toBe("Aliso Viejo");
    expect(normalizeCityAlias("92656")).toBe("Aliso Viejo");
  });

  it("matches Aliso Viejo apartments via both Aliso Viejo and Alisa Viejo spellings", () => {
    const viaAliso = applyFilters(sampleListings, {
      cities: ["Aliso Viejo"],
      propertyTypes: ["apartment"],
    });
    const viaAlisa = applyFilters(sampleListings, {
      cities: ["Alisa Viejo, California"],
      propertyTypes: ["apartment"],
    });
    const viaQuery = applyFilters(sampleListings, {
      query: "Alisa Viejo california",
      propertyTypes: ["apartment"],
    });

    expect(viaAliso.map((l) => l.id)).toEqual(["test-aliso-1"]);
    expect(viaAlisa.map((l) => l.id)).toEqual(viaAliso.map((l) => l.id));
    expect(viaQuery.map((l) => l.id)).toEqual(viaAliso.map((l) => l.id));
  });

  it("ensures all Aliso Viejo apartment entries in dataset carry source_url, retrieved_at, and 92656 zip", async () => {
    const rawDataset = getIrvineLuxuryLiveListings();
    const expectedIds = rawDataset
      .filter((l) => l.address.city === "Aliso Viejo" && l.propertyType === "apartment")
      .map((l) => l.id)
      .sort();

    const { listings } = await listingRegistry.getListings({
      cities: ["Alisa Viejo"],
      propertyTypes: ["apartment"],
    });

    expect(listings.map((l) => l.id).sort()).toEqual(expectedIds);
    for (const item of listings) {
      expect(item.address.city).toBe("Aliso Viejo");
      expect(item.address.zip).toBe("92656");
      expect(item.propertyType).toBe("apartment");
      expect(item.source_url?.startsWith("https://")).toBe(true);
      expect(item.gallery_url?.startsWith("https://")).toBe(true);
      expect(item.photos.length).toBeGreaterThan(0);
      expect(Boolean(item.retrieved_at)).toBe(true);
    }
  });

  it("enforces 40-minute driving commute ceiling", () => {
    const within25 = applyFilters(sampleListings, { maxDriveMinutes: 25, useWorstCaseCommute: true });
    expect(within25.map((l) => l.address.city)).not.toContain("San Clemente");

    const within40 = applyFilters(sampleListings, { maxDriveMinutes: 40, useWorstCaseCommute: true });
    expect(within40.length).toBe(sampleListings.length);
  });

  it("filters by operator and source type", () => {
    const reitOnly = applyFilters(sampleListings, { sourceTypes: ["reit_operator"] });
    expect(reitOnly.map((l) => l.id)).toEqual(["test-aliso-1"]);

    const privateOnly = applyFilters(sampleListings, { sourceTypes: ["private_landlord"] });
    expect(privateOnly.length).toBe(2);
  });
});

describe("Brand-New Irvine Company Communities & Promenade at Irvine Spectrum", () => {
  it("includes Promenade at Irvine Spectrum (1100 Perlita) with starting price $2,710", async () => {
    const { listings } = await listingRegistry.getListings({
      query: "Promenade",
    });

    expect(listings.length).toBeGreaterThanOrEqual(1);
    const promenade = listings.find((l) => l.communityName?.includes("Promenade"));
    expect(promenade).toBeDefined();
    expect(promenade?.address.line1).toBe("1100 Perlita");
    expect(promenade?.address.city).toBe("Irvine");
    expect(promenade?.address.zip).toBe("92618");
    expect(promenade?.operator).toBe("Irvine Company Apartments");
    expect(promenade?.source_url).toBe("https://www.irvinecompanyapartments.com/brand-new-apartments.html");

    // Check studio starting price
    const studio = listings.find((l) => l.id === "rentcast:promenade-spectrum-studio");
    expect(studio).toBeDefined();
    expect(studio?.price).toBe(2710);
    expect(studio?.beds).toBe(0);
    expect(studio?.baths).toBe(1);
  });

  it("finds brand-new Irvine Company communities by name and address", async () => {
    const { listings: perlitaResults } = await listingRegistry.getListings({ query: "1100 Perlita" });
    expect(perlitaResults.length).toBeGreaterThanOrEqual(1);

    const { listings: pacificaResults } = await listingRegistry.getListings({ query: "Pacifica Place" });
    expect(pacificaResults.length).toBeGreaterThanOrEqual(1);

    const { listings: colonnadeResults } = await listingRegistry.getListings({ query: "Colonnade" });
    expect(colonnadeResults.length).toBeGreaterThanOrEqual(1);

    const { listings: meridianResults } = await listingRegistry.getListings({ query: "Meridian" });
    expect(meridianResults.length).toBeGreaterThanOrEqual(1);
  });
});
