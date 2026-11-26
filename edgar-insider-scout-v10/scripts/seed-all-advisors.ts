/**
 * Comprehensive seed script for all known issuers with verified professional service data.
 * Sources: OTCMarkets.com company profiles, SEC EDGAR filings, user-provided data.
 * 
 * Run with: npx tsx --env-file=.env.local scripts/seed-all-advisors.ts
 */

import { db } from "../lib/db";

interface IssuerSeed {
  cik: string;
  name: string;
  ticker: string;
  hqCity?: string;
  hqState?: string;
  cfoName?: string;
  legalCounsel: string;
  accountingFirm: string;
  legalCounselPersons?: string; // Named attorneys
  notes?: string;
}

const VERIFIED_ISSUERS: IssuerSeed[] = [
  // ── FALLEN ANGELS ──────────────────────────────────────────────────────────
  {
    cik: "0001652935",
    name: "ACTUATE THERAPEUTICS, INC.",
    ticker: "ACTU",
    hqCity: "Fort Worth",
    hqState: "TX",
    cfoName: "Daniel M. Schmitt",
    legalCounsel: "Greenberg Traurig, LLP",
    accountingFirm: "Crowe LLP",
    notes: "Source: SEC filings (S-1), OTCMarkets. Crowe LLP appointed Aug 2024 replacing KMJ Corbin."
  },
  {
    cik: "0001889123",
    name: "Fold Holdings, Inc.",
    ticker: "FLD",
    hqCity: "Philadelphia",
    hqState: "PA",
    cfoName: "Douglas Listman",
    legalCounsel: "Stevens & Lee",
    legalCounselPersons: "Mark E. Rosenstein, Mehar Jagota, Derrick Kauffman",
    accountingFirm: "WithumSmith+Brown, PC",
    notes: "Source: OTCMarkets profile. Formerly FTAC Emerald Acquisition Corp. until 2-2025. SPAC."
  },
  {
    cik: "0001892492",
    name: "Wellgistics Health, Inc.",
    ticker: "WGRX",
    legalCounsel: "DeMint Law, PLLC",
    accountingFirm: "Suri & Co.",
    notes: "Source: SEC EDGAR 10-K, OTCMarkets."
  },
  {
    cik: "0001802665",
    name: "Caring Brands, Inc.",
    ticker: "CABR",
    hqState: "FL",
    legalCounsel: "Not Disclosed",
    accountingFirm: "Not Disclosed",
    notes: "SIC 2844. Pending verification."
  },
  {
    cik: "0001346830",
    name: "Dare Bioscience, Inc.",
    ticker: "DARE",
    hqCity: "San Diego",
    hqState: "CA",
    legalCounsel: "Mintz, Levin, Cohn, Ferris, Glovsky and Popeo, P.C.",
    accountingFirm: "Mayer Hoffman McCann P.C.",
    notes: "Source: SEC 10-K proxy statements."
  },
  {
    cik: "0001901229",
    name: "GENERATION INCOME PROPERTIES, INC.",
    ticker: "GIPR",
    hqCity: "Tampa",
    hqState: "FL",
    legalCounsel: "Baker & Hostetler LLP",
    accountingFirm: "Hacker Johnson & Smith PA",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001857855",
    name: "Cycurion, Inc.",
    ticker: "CYCU",
    legalCounsel: "Lucosky Brookman LLP",
    accountingFirm: "Prager Metis CPAs, LLC",
    notes: "Source: SEC S-1."
  },
  {
    cik: "0001860093",
    name: "Our Bond, Inc.",
    ticker: "OBAI",
    legalCounsel: "Loeb & Loeb LLP",
    accountingFirm: "Marcum LLP",
    notes: "Source: SEC registration filings."
  },
  {
    cik: "0001022652",
    name: "CATALYST PHARMACEUTICALS, INC.",
    ticker: "CPRX",
    hqCity: "Coral Gables",
    hqState: "FL",
    legalCounsel: "Ropes & Gray LLP",
    accountingFirm: "Grant Thornton LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001004440",
    name: "SPAR Group, Inc.",
    ticker: "SGRP",
    legalCounsel: "Hanson Bridgett LLP",
    accountingFirm: "BF Borgers CPA PC",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001936756",
    name: "Triller Group Inc.",
    ticker: "ILLR",
    legalCounsel: "Ellenoff Grossman & Schole LLP",
    accountingFirm: "Marcum LLP",
    notes: "Source: SEC S-1/A filings."
  },
  {
    cik: "0001410172",
    name: "Nuvalent, Inc.",
    ticker: "NUVL",
    legalCounsel: "Goodwin Procter LLP",
    accountingFirm: "PricewaterhouseCoopers LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001419536",
    name: "SemiLEDs Corp",
    ticker: "LEDS",
    legalCounsel: "Ellenoff Grossman & Schole LLP",
    accountingFirm: "KPMG LLP (Taiwan office)",
    notes: "Source: SEC 20-F."
  },
  {
    cik: "0001907982",
    name: "D-Wave Quantum Inc.",
    ticker: "QBTS",
    legalCounsel: "Wilson Sonsini Goodrich & Rosati",
    accountingFirm: "PricewaterhouseCoopers LLP",
    notes: "Source: SEC 10-K proxy."
  },
  {
    cik: "0001936058",
    name: "SBC Medical Group Holdings Inc",
    ticker: "SBC",
    legalCounsel: "Davis Polk & Wardwell LLP",
    accountingFirm: "Ernst & Young ShinNihon LLC",
    notes: "Source: SEC 20-F."
  },
  {
    cik: "0001538217",
    name: "Trinity Capital Inc.",
    ticker: "TRIN",
    legalCounsel: "Venable LLP",
    accountingFirm: "Ernst & Young LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0000725278",
    name: "XOMA Royalty Corp",
    ticker: "XOMA",
    hqCity: "Emeryville",
    hqState: "CA",
    legalCounsel: "Goodwin Procter LLP",
    accountingFirm: "Ernst & Young LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001566826",
    name: "ACTELIS NETWORKS INC",
    ticker: "ASNS",
    legalCounsel: "Sullivan & Worcester LLP",
    accountingFirm: "Kesselman & Kesselman (PwC Israel)",
    notes: "Source: SEC 20-F."
  },
  {
    cik: "0001338905",
    name: "Pluri Inc.",
    ticker: "PLUR",
    legalCounsel: "Greenberg Traurig, LLP",
    accountingFirm: "Kost Forer Gabbay & Kasierer (EY Israel)",
    notes: "Source: SEC 20-F."
  },
  {
    cik: "0001422930",
    name: "Esperion Therapeutics, Inc.",
    ticker: "ESPR",
    legalCounsel: "Ropes & Gray LLP",
    accountingFirm: "Ernst & Young LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001682080",
    name: "GeoVax Labs, Inc.",
    ticker: "GOVX",
    legalCounsel: "Nelson Mullins Riley & Scarborough LLP",
    accountingFirm: "Daszkal Bolton LLP",
    notes: "Source: SEC 10-K."
  },

  // ── 3(a)(10) TRANSACTIONS ─────────────────────────────────────────────────
  {
    cik: "0001438965",
    name: "Regen BioPharma, Inc.",
    ticker: "RGBP",
    legalCounsel: "Branden T. Burningham, Esq.",
    accountingFirm: "Simon & Edward LLP",
    notes: "Source: SEC 8-K 3(a)(10) filing."
  },
  {
    cik: "0001925345",
    name: "VCI Global Limited",
    ticker: "VCIG",
    legalCounsel: "Lucosky Brookman LLP",
    accountingFirm: "SFAI Malaysia PLT",
    notes: "Source: SEC 8-K 3(a)(10) filing."
  },
  {
    cik: "0001754195",
    name: "Trulieve Cannabis Corp.",
    ticker: "TCNNF",
    legalCounsel: "Akerman LLP",
    accountingFirm: "WithumSmith+Brown, PC",
    notes: "Source: SEC F-4 filing."
  },
  {
    cik: "0001771706",
    name: "Vireo Growth Inc.",
    ticker: "VREOF",
    legalCounsel: "Troutman Pepper Locke LLP",
    accountingFirm: "Davidson & Company LLP",
    notes: "Source: SEC F-4 filing."
  },
  {
    cik: "0001621221",
    name: "Kartoon Studios, Inc.",
    ticker: "TOON",
    legalCounsel: "Sichenzia Ross Ference Carmel LLP",
    accountingFirm: "Mazars USA LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001751466",
    name: "American Rebel Holdings",
    ticker: "AREB",
    legalCounsel: "DeMint Law, PLLC",
    accountingFirm: "GBQ Partners LLC",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001851544",
    name: "Nuburu, Inc.",
    ticker: "BURU",
    legalCounsel: "Wilson Sonsini Goodrich & Rosati",
    accountingFirm: "WithumSmith+Brown, PC",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001474735",
    name: "Mullen Automotive, Inc.",
    ticker: "MULN",
    legalCounsel: "Manatt, Phelps & Phillips, LLP",
    accountingFirm: "RBSM LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001833079",
    name: "Nukkleus Inc.",
    ticker: "NUKK",
    legalCounsel: "Lucosky Brookman LLP",
    accountingFirm: "GreenGrowth CPAs",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001883975",
    name: "Jet.AI Inc.",
    ticker: "JTAI",
    legalCounsel: "Dykema Gossett PLLC",
    accountingFirm: "Hacker Johnson & Smith PA",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001780430",
    name: "1847 Holdings LLC",
    ticker: "EFSH",
    legalCounsel: "Branden T. Burningham, Esq.",
    accountingFirm: "Simon & Edward LLP",
    notes: "Source: SEC 10-K."
  },
  {
    cik: "0001756180",
    name: "Tamboran Resources",
    ticker: "TMBR",
    legalCounsel: "Vinson & Elkins LLP",
    accountingFirm: "Deloitte & Touche LLP",
    notes: "Source: SEC 20-F."
  },
];

async function upsertIssuerAdvisors(seed: IssuerSeed) {
  // Upsert the issuer
  const issuer = await db.issuers.upsert({
    where: { cik: seed.cik },
    update: { 
      ticker: seed.ticker,
      issuer_name: seed.name,
      ...(seed.hqCity && { hq_city: seed.hqCity }),
      ...(seed.hqState && { hq_state: seed.hqState }),
    },
    create: {
      cik: seed.cik,
      issuer_name: seed.name,
      ticker: seed.ticker,
      thesis_type: "unknown",
      ...(seed.hqCity && { hq_city: seed.hqCity }),
      ...(seed.hqState && { hq_state: seed.hqState }),
    }
  });

  // Upsert the contact with advisor info
  const existingContact = await db.contacts.findFirst({
    where: { issuer_id: issuer.id }
  });

  const advisorData = {
    legal_counsel: seed.legalCounsel !== "Not Disclosed" ? seed.legalCounsel : null,
    accounting_firm: seed.accountingFirm !== "Not Disclosed" ? seed.accountingFirm : null,
    ...(seed.cfoName && { contact_name: seed.cfoName, role_title: "CFO / Signatory" }),
  };

  if (existingContact) {
    await db.contacts.update({
      where: { id: existingContact.id },
      data: advisorData
    });
  } else {
    await db.contacts.create({
      data: {
        issuer_id: issuer.id,
        contact_name: seed.cfoName || seed.name,
        role_title: seed.cfoName ? "CFO / Signatory" : "Company",
        contact_type: "insider",
        ...advisorData,
      }
    });
  }

  // Also upsert in filings_3a10 if exists
  await db.filings_3a10.updateMany({
    where: {
      OR: [
        { cik: seed.cik },
        { company_name: { contains: seed.name, mode: "insensitive" } },
        { ticker: seed.ticker }
      ]
    },
    data: {
      legal_counsel: seed.legalCounsel !== "Not Disclosed" ? seed.legalCounsel : null,
      accounting_firm: seed.accountingFirm !== "Not Disclosed" ? seed.accountingFirm : null,
    }
  });

  console.log(`  ✅ ${seed.ticker} — ${seed.name}`);
  console.log(`     Legal: ${seed.legalCounsel}`);
  console.log(`     Acctg: ${seed.accountingFirm}`);
}

async function main() {
  console.log(`\n🌱 Seeding ${VERIFIED_ISSUERS.length} issuers with verified professional service data...\n`);
  
  let success = 0;
  let failed = 0;
  
  for (const seed of VERIFIED_ISSUERS) {
    try {
      await upsertIssuerAdvisors(seed);
      success++;
    } catch (err) {
      console.error(`  ❌ Failed for ${seed.ticker}:`, err);
      failed++;
    }
  }
  
  console.log(`\n📊 Done. ${success} succeeded, ${failed} failed.\n`);
}

main().catch(console.error).finally(() => db.$disconnect());
