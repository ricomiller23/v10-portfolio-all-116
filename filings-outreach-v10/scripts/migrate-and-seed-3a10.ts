// scripts/migrate-and-seed-3a10.ts
import { getPool } from "../lib/db";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const SEED_DATA = [
  {
    company_name: "Regen BioPharma, Inc.",
    ticker: "RGBP",
    contact_name: "CFO / Legal Representative",
    title: "CFO",
    email: "cfo@regenbiopharma.com",
    phone: "619-702-1404",
    funder: "Trillium Partners, LP",
    deal_value: 398740,
    filing_date: "2026-07-10",
    legal_counsel: "Branden T. Burningham, Esq.",
    accounting_firm: "Simon & Edward LLP",
    notes: "Settled $398,740 of claims; shares issued in tranches (65% net proceeds from stock sales). Court: Superior Court of California, County of San Diego."
  },
  {
    company_name: "VCI Global Limited",
    ticker: "VCIG",
    contact_name: "Victor Chow (CFO)",
    title: "CFO",
    email: "cfo@vciglobal.co",
    phone: "+60 3-2242 2279",
    funder: "Esousa Group Holdings, LLC",
    deal_value: 1500000,
    filing_date: "2026-06-23",
    legal_counsel: "Lucosky Brookman LLP",
    accounting_firm: "SFAI Malaysia PLT",
    notes: "Settled dispute regarding warrant obligations by issuing ordinary shares and warrants. Court: Circuit Court of the 11th Judicial Circuit, Miami-Dade County, Florida."
  },
  {
    company_name: "Trulieve Cannabis Corp.",
    ticker: "TCNNF",
    contact_name: "Alex D'Amico (CFO)",
    title: "CFO",
    email: "cfo@trulieve.com",
    phone: "850-488-5130",
    funder: "Share Exchange",
    deal_value: 5000000,
    filing_date: "2026-06-26",
    legal_counsel: "Akerman LLP",
    accounting_firm: "WithumSmith+Brown, PC",
    notes: "Plan of Arrangement acquisition of assets; stock issued under 3(a)(10) exemption to US holders. Court: Supreme Court of British Columbia (Canada)."
  },
  {
    company_name: "Vireo Growth Inc.",
    ticker: "VREOF",
    contact_name: "Amber Shimpa (CFO)",
    title: "CFO",
    email: "cfo@vireogrowth.com",
    phone: "612-999-1606",
    funder: "C21 Investments Inc.",
    deal_value: 3000000,
    filing_date: "2026-06-19",
    legal_counsel: "Troutman Pepper Locke LLP",
    accounting_firm: "Davidson & Company LLP",
    notes: "Plan of Arrangement to acquire C21; shares issued under 3(a)(10) exemption. Court: Supreme Court of British Columbia (Canada)."
  },
  {
    company_name: "Kartoon Studios, Inc.",
    ticker: "TOON",
    contact_name: "Robert Denton (CFO)",
    title: "CFO",
    email: "cfo@kartoonstudios.com",
    phone: "310-273-4222",
    funder: "Continuation Capital, Inc.",
    deal_value: 1458884,
    filing_date: "2026-04-20",
    legal_counsel: "Sichenzia Ross Ference Carmel LLP",
    accounting_firm: "Mazars USA LLP",
    notes: "Settled $1,458,884 of outstanding AP liabilities in exchange for 2,553,047 common shares. Court: Circuit Court of the Twelfth Judicial Circuit, Sarasota County, Florida."
  },
  {
    company_name: "Wellgistics Health, Inc.",
    ticker: "WGRX",
    contact_name: "CFO / Financial Director",
    title: "CFO",
    email: "cfo@wellgistics.com",
    phone: "800-449-7412",
    funder: "Silverback Capital Corporation",
    deal_value: 10700000,
    filing_date: "2026-02-04",
    legal_counsel: "DeMint Law, PLLC",
    accounting_firm: "Suri & Co.",
    notes: "Settled $10.7M in liabilities in exchange for stock. Terminated April 3, 2026, after issuing 6.8M shares. Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "American Rebel Holdings",
    ticker: "AREB",
    contact_name: "CFO / Compliance Representative",
    title: "CFO",
    email: "cfo@americanrebel.com",
    phone: "615-890-2480",
    funder: "Silverback Capital Corporation",
    deal_value: 1500000,
    filing_date: "2025-04-02",
    legal_counsel: "DeMint Law, PLLC",
    accounting_firm: "GBQ Partners LLC",
    notes: "Settled outstanding payables and defaulted liabilities in exchange for stock. Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "Nuburu, Inc.",
    ticker: "BURUW",
    contact_name: "Brian Knaley (CFO)",
    title: "CFO",
    email: "cfo@nuburu.com",
    phone: "720-767-1400",
    funder: "Silverback Capital Corporation",
    deal_value: 5660000,
    filing_date: "2025-07-30",
    legal_counsel: "Wilson Sonsini Goodrich & Rosati",
    accounting_firm: "WithumSmith+Brown, PC",
    notes: "Settled $5.66M of creditor claims in exchange for common stock. Terminated October 2025 (806K shares issued). Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "Mullen Automotive, Inc.",
    ticker: "MULN",
    contact_name: "Chester Bragado (CAO/CFO)",
    title: "CFO",
    email: "cfo@mullenautomotive.com",
    phone: "714-619-1900",
    funder: "Silverback Capital Corporation",
    deal_value: 4620000,
    filing_date: "2024-05-29",
    legal_counsel: "Manatt, Phelps & Phillips, LLP",
    accounting_firm: "RBSM LLP",
    notes: "Settled $4.62M in outstanding overdue liabilities in exchange for stock. Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "Nukkleus Inc.",
    ticker: "NUKK",
    contact_name: "CFO / Accounting Dept",
    title: "CFO",
    email: "cfo@nukkleus.com",
    phone: "917-512-7018",
    funder: "Silverback Capital Corporation",
    deal_value: 1100000,
    filing_date: "2024-05-28",
    legal_counsel: "Lucosky Brookman LLP",
    accounting_firm: "GreenGrowth CPAs",
    notes: "Settled $1.1M in acquired defaulted liabilities by issuing 700,000 common shares. Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "Jet.AI Inc.",
    ticker: "JTAI",
    contact_name: "CFO / Treasury Representative",
    title: "CFO",
    email: "cfo@jet.ai",
    phone: "702-747-4000",
    funder: "Sunpeak Holdings Corporation",
    deal_value: 2400000,
    filing_date: "2024-08-20",
    legal_counsel: "Dykema Gossett PLLC",
    accounting_firm: "Hacker Johnson & Smith PA",
    notes: "Settled $2.4M in payables by issuing common stock plus a 100,000-share settlement fee. Court: Circuit Court of the Twelfth Judicial Circuit, Manatee County, Florida."
  },
  {
    company_name: "1812 Brewing Company",
    ticker: "KEGS",
    contact_name: "CFO / Finance Director",
    title: "CFO",
    email: "cfo@1812brewing.com",
    phone: "315-788-1812",
    funder: "Trillium Partners, LP",
    deal_value: 500000,
    filing_date: "2024-06-01",
    legal_counsel: "Branden T. Burningham, Esq.",
    accounting_firm: "Simon & Edward LLP",
    notes: "Settled $500,000 in debt. Terminated March 2026; replaced by $50,000 note. Court: U.S. District Court (Federal Oversight)."
  },
  {
    company_name: "Tamboran Resources",
    ticker: "TMBR",
    contact_name: "Eric Dyer (CFO)",
    title: "CFO",
    email: "cfo@tamboran.com",
    phone: "+61 2 8394 6400",
    funder: "Share Exchange",
    deal_value: 8000000,
    filing_date: "2025-09-01",
    legal_counsel: "Vinson & Elkins LLP",
    accounting_firm: "Deloitte & Touche LLP",
    notes: "Re-domiciled corporate structure to Delaware, US, relying on 3(a)(10) for stock distribution. Court: Federal Court of Australia / Supreme Court."
  }
];

async function main() {
  console.log("🛠️ Starting DB schema update...");
  const pool = getPool();
  const client = await pool.connect();

  try {
    // 1. Alter crm_contacts
    console.log("Altering 'crm_contacts' table...");
    await client.query(`
      ALTER TABLE crm_contacts 
      ADD COLUMN IF NOT EXISTS legal_counsel TEXT,
      ADD COLUMN IF NOT EXISTS accounting_firm TEXT
    `);

    // 2. Alter filings_3a10
    console.log("Altering 'filings_3a10' table...");
    await client.query(`
      ALTER TABLE filings_3a10 
      ADD COLUMN IF NOT EXISTS legal_counsel TEXT,
      ADD COLUMN IF NOT EXISTS accounting_firm TEXT,
      ADD COLUMN IF NOT EXISTS deal_value NUMERIC DEFAULT 0
    `);

    console.log("✅ Schema altered successfully.");

    // 3. Seed/Upsert 3(a)(10) contacts
    console.log("🌱 Seeding 3(a)(10) contacts into 'crm_contacts'...");
    for (const data of SEED_DATA) {
      // First, delete existing to prevent duplicates
      await client.query(
        `DELETE FROM crm_contacts WHERE company = $1 AND security_type = 'Section_3a10'`,
        [data.company_name]
      );

      // Insert new contact
      await client.query(`
        INSERT INTO crm_contacts (
          contact_name, title, company, email, phone, source,
          is_individual, is_decision_maker, influence_level, security_type,
          deal_value, security_description, status, priority, notes,
          legal_counsel, accounting_firm
        ) VALUES ($1, $2, $3, $4, $5, 'manual_entry', true, true, 'decision_maker', 'Section_3a10', $6, $7, 'Warm', 'High', $8, $9, $10)
      `, [
        data.contact_name,
        data.title,
        data.company_name,
        data.email,
        data.phone,
        data.deal_value,
        `Section 3(a)(10) filing on ${data.filing_date} with ${data.funder}`,
        data.notes,
        data.legal_counsel,
        data.accounting_firm
      ]);
      console.log(`   ✓ Seeded contact for ${data.company_name}`);
    }

    // 4. Update filings_3a10 table metadata where matching ticker or company exists
    console.log("🌱 Seeding/Updating filings in 'filings_3a10'...");
    for (const data of SEED_DATA) {
      // Check if filing exists
      const existing = await client.query(
        `SELECT id FROM filings_3a10 WHERE ticker = $1 OR company_name ILIKE $2`,
        [data.ticker, `%${data.company_name}%`]
      );

      if (existing.rows.length > 0) {
        // Update existing filings
        await client.query(`
          UPDATE filings_3a10 
          SET legal_counsel = $1, accounting_firm = $2, deal_value = $3
          WHERE ticker = $4 OR company_name ILIKE $5
        `, [data.legal_counsel, data.accounting_firm, data.deal_value, data.ticker, `%${data.company_name}%`]);
        console.log(`   ✓ Updated filing info for ${data.company_name}`);
      } else {
        // Insert new filing entry
        await client.query(`
          INSERT INTO filings_3a10 (
            filing_id, cik, company_name, ticker, filing_date, filing_type,
            transaction_type, securities_being_exchanged, value_of_securities,
            court_approval, court_approval_date, legal_counsel, accounting_firm, deal_value
          ) VALUES ($1, $2, $3, $4, $5, '3a10_exemption', 'Debt Settlement', 'Common Stock', $6, true, $7, $8, $9, $6)
        `, [
          `3a10-seed-${data.ticker.toLowerCase()}`,
          "0000000000", // placeholder CIK
          data.company_name,
          data.ticker,
          new Date(data.filing_date),
          data.deal_value,
          new Date(data.filing_date),
          data.legal_counsel,
          data.accounting_firm
        ]);
        console.log(`   ✓ Created new filing record for ${data.company_name}`);
      }
    }

    console.log("🎉 Migration and seeding completed successfully!");

  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((e) => {
  console.error("❌ Migration failed:", e);
  process.exit(1);
});
