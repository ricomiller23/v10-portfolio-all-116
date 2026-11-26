export interface AliasName {
  id: string;
  name: string;
  script: "Latin" | "Cyrillic" | "Arabic" | "Hanzi";
  aliasType: "aka" | "fka" | "nka" | "transliteration";
}

export interface Listing {
  id: string;
  authority: "OFAC" | "BIS" | "EU" | "UK_OFSI" | "UN";
  list: string;
  programme: string; // REQUIRED
  legalInstrument: string;
  effectiveDate: string;
  publishedAt: string;
  status: "active" | "delisted" | "amended";
  documentUrl: string;
}

export interface ListingChange {
  id: string;
  listingId: string;
  entityName: string;
  authority: string;
  list: string;
  programme: string;
  change: "added" | "amended" | "removed";
  changedAt: string;
  fieldChanged?: string;
  priorValue?: string;
  newValue?: string;
  documentUrl: string;
}

export interface SanctionedEntity {
  id: string;
  primaryName: string;
  entityType: "individual" | "entity" | "vessel" | "aircraft";
  nationalities: string[];
  identifiers: {
    passport?: string;
    imoNumber?: string;
    taxId?: string;
    lei?: string;
  };
  aliases: AliasName[];
  listings: Listing[];
  isSeed: boolean;
}
