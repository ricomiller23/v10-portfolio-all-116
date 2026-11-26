import { SanctionedEntity, ListingChange } from "./definitions";

export const GLOBAL_SANCTIONS_METRICS = {
  ofacSdnTotalEntries: 12450,
  ofacSdnLastUpdated: "2026-09-17T18:00:00Z",
  totalDesignationRecordsTracked: 34890,
  activeProgrammesCount: 42,
  asOf: "2026-09-19T14:00:00Z"
};

export const FALLBACK_ENTITIES: SanctionedEntity[] = [
  {
    id: "ent-polar-marine-logistics",
    primaryName: "Polar Marine Shipping Logistics Ltd",
    entityType: "entity",
    nationalities: ["Cyprus", "Russian Federation"],
    identifiers: {
      taxId: "CY-10492819",
      lei: "213800XYZ9876543210"
    },
    aliases: [
      { id: "a-1", name: "ООО Полярная Морская Логистика", script: "Cyrillic", aliasType: "transliteration" },
      { id: "a-2", name: "Polar Marine Line", script: "Latin", aliasType: "aka" }
    ],
    listings: [
      {
        id: "list-ofac-polar",
        authority: "OFAC",
        list: "Specially Designated Nationals (SDN) List",
        programme: "RUSSIA-EO14024",
        legalInstrument: "Executive Order 14024",
        effectiveDate: "2026-08-23",
        publishedAt: "2026-08-23T15:00:00Z",
        status: "active",
        documentUrl: "https://ofac.treasury.gov/recent-actions"
      },
      {
        id: "list-uk-polar",
        authority: "UK_OFSI",
        list: "OFSI Consolidated Sanctions List",
        programme: "Russia (Sanctions) (EU Exit) Regulations 2019",
        legalInstrument: "SAMLA 2018 Statutory Instrument 2019/855",
        effectiveDate: "2026-09-02",
        publishedAt: "2026-09-02T10:00:00Z",
        status: "active",
        documentUrl: "https://www.gov.uk/government/publications/the-uk-sanctions-list"
      }
    ],
    isSeed: true
  },
  {
    id: "ent-vessel-ocean-drifter",
    primaryName: "MT OCEAN DRIFTER (Crude Oil Tanker)",
    entityType: "vessel",
    nationalities: ["Cook Islands"],
    identifiers: {
      imoNumber: "IMO 9284710"
    },
    aliases: [
      { id: "a-3", name: "ex-NORDIC BREEZE", script: "Latin", aliasType: "fka" }
    ],
    listings: [
      {
        id: "list-ofac-vessel",
        authority: "OFAC",
        list: "Specially Designated Nationals (SDN) List",
        programme: "IRAN-EO13902",
        legalInstrument: "Executive Order 13902 (Petroleum Sector)",
        effectiveDate: "2026-09-12",
        publishedAt: "2026-09-12T16:30:00Z",
        status: "active",
        documentUrl: "https://ofac.treasury.gov/recent-actions"
      }
    ],
    isSeed: true
  },
  {
    id: "ent-shanghai-advanced-photonics",
    primaryName: "Shanghai Micro-Optics & Photonics Technology Co., Ltd.",
    entityType: "entity",
    nationalities: ["China"],
    identifiers: {
      taxId: "CN-91310000MA1FL4982"
    },
    aliases: [
      { id: "a-4", name: "上海微光光子科技有限公司", script: "Hanzi", aliasType: "transliteration" }
    ],
    listings: [
      {
        id: "list-bis-shanghai",
        authority: "BIS",
        list: "Entity List (Supplement No. 4 to Part 744)",
        programme: "EXPORT-CONTROL-CHINA",
        legalInstrument: "Federal Register Vol. 91, No. 178 (15 CFR 744)",
        effectiveDate: "2026-09-15",
        publishedAt: "2026-09-15T12:45:00Z",
        status: "active",
        documentUrl: "https://www.federalregister.gov/"
      }
    ],
    isSeed: true
  }
];

export const FALLBACK_CHANGES: ListingChange[] = [
  {
    id: "chg-2026-09-15-bis",
    listingId: "list-bis-shanghai",
    entityName: "Shanghai Micro-Optics & Photonics Technology Co., Ltd.",
    authority: "BIS",
    list: "Entity List",
    programme: "EXPORT-CONTROL-CHINA",
    change: "added",
    changedAt: "2026-09-15T12:45:00Z",
    newValue: "Export license required with presumption of denial under foreign direct product rule.",
    documentUrl: "https://www.federalregister.gov/"
  },
  {
    id: "chg-2026-09-12-ofac",
    listingId: "list-ofac-vessel",
    entityName: "MT OCEAN DRIFTER (IMO 9284710)",
    authority: "OFAC",
    list: "SDN List",
    programme: "IRAN-EO13902",
    change: "added",
    changedAt: "2026-09-12T16:30:00Z",
    newValue: "Vessel blocked under secondary sanctions authority.",
    documentUrl: "https://ofac.treasury.gov/recent-actions"
  },
  {
    id: "chg-2026-09-08-delist",
    listingId: "list-ofac-delist-sample",
    entityName: "Aero Cargo Services FZE",
    authority: "OFAC",
    list: "SDN List",
    programme: "SYRIA",
    change: "removed",
    changedAt: "2026-09-08T18:00:00Z",
    priorValue: "Active SDN Listing",
    newValue: "Delisted following administrative petition and corporate restructuring verification.",
    documentUrl: "https://ofac.treasury.gov/recent-actions"
  },
  {
    id: "chg-2026-09-02-uk",
    listingId: "list-uk-polar",
    entityName: "Polar Marine Shipping Logistics Ltd",
    authority: "UK_OFSI",
    list: "Consolidated Sanctions List",
    programme: "Russia Regulations 2019",
    change: "amended",
    changedAt: "2026-09-02T10:00:00Z",
    fieldChanged: "aliases",
    priorValue: "1 registered alias",
    newValue: "Added Cyrillic script transliteration",
    documentUrl: "https://www.gov.uk/government/publications/the-uk-sanctions-list"
  }
];

export const SANCTIONS_SOURCES = [
  { id: "ofac-sdn", name: "OFAC SDN List Data Feed", tier: "A", kind: "xml", url: "https://sanctionslist.ofac.treas.gov/Home/SdnList", cadence: "as published", enabled: true, licenceNote: "US Treasury Public Domain" },
  { id: "ofac-recent", name: "OFAC Recent Actions Feed", tier: "A", kind: "html", url: "https://ofac.treasury.gov/recent-actions", cadence: "realtime", enabled: true, licenceNote: "US Treasury Official Release" },
  { id: "bis-fedreg", name: "Federal Register (BIS Entity List Additions)", tier: "A", kind: "api", url: "https://www.federalregister.gov/api/v1/documents", cadence: "as published", enabled: true, licenceNote: "US Federal Register API" },
  { id: "eu-fsf", name: "EU Financial Sanctions Database (FSF)", tier: "A", kind: "xml", url: "https://webgate.ec.europa.eu/fsd/fsf", cadence: "as published", enabled: true, licenceNote: "European External Action Service" },
  { id: "uk-ofsi", name: "UK OFSI Consolidated List", tier: "A", kind: "csv", url: "https://www.gov.uk/government/publications/the-uk-sanctions-list", cadence: "as published", enabled: true, licenceNote: "Open Government Licence" },
  { id: "un-sc", name: "UN Security Council Consolidated List", tier: "A", kind: "xml", url: "https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list", cadence: "as published", enabled: true, licenceNote: "UN Official Record" },
  { id: "opensanctions", name: "OpenSanctions Consolidated Database", tier: "B", kind: "api", url: "https://api.opensanctions.org/", cadence: "daily", enabled: true, licenceNote: "OpenSanctions Commercial License" }
];
