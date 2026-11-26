import { Pool } from "pg";
import * as dotenv from "dotenv";

dotenv.config({ path: "/Users/ericmiller/Projects/edgar-insider-scout/.env.local" });

const SEC_TICKER_JSON_URL = "https://www.sec.gov/files/company_tickers_exchange.json";
const SEC_USER_AGENT = "EDGAR Insider Scout contact@yourdomain.com";

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\b(inc|corp|ltd|co|plc|corporation|incorporated|limited|holdings|holding|group|lp|llc)\b/gi, "")
    .replace(/[^a-z0-9]/g, "");
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("No DATABASE_URL found.");
    return;
  }

  console.log("Fetching SEC company ticker exchange mapping...");
  const secRes = await fetch(SEC_TICKER_JSON_URL, {
    headers: { "User-Agent": SEC_USER_AGENT }
  });

  if (!secRes.ok) {
    console.error("Failed to fetch SEC tickers exchange JSON:", secRes.statusText);
    return;
  }

  const secData = await secRes.json();
  const fields: string[] = secData.fields;
  const data: any[][] = secData.data;

  const cikIndex = fields.indexOf("cik");
  const nameIndex = fields.indexOf("name");
  const tickerIndex = fields.indexOf("ticker");

  console.log(`Loaded ${data.length} companies from SEC exchange mapping.`);

  // Build a lookup map of normalized name -> CIK
  const nameToCik: Record<string, { cik: string, ticker: string, name: string }> = {};
  for (const row of data) {
    const name = row[nameIndex]?.toString() || "";
    const cik = row[cikIndex]?.toString().padStart(10, '0') || "";
    const ticker = row[tickerIndex]?.toString() || "";
    if (name && cik) {
      nameToCik[normalizeName(name)] = { cik, ticker, name };
    }
  }

  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  const client = await pool.connect();

  try {
    const seedsRes = await client.query("SELECT seed_id, target_company, email FROM outreach_seed_watchlist WHERE issuer_cik IS NULL");
    const seeds = seedsRes.rows;
    console.log(`Found ${seeds.length} seeds in database with missing CIKs.`);

    let resolvedCount = 0;

    for (const seed of seeds) {
      const targetCompany = seed.target_company;
      const normTarget = normalizeName(targetCompany);

      // 1. Direct normalized match
      let match = nameToCik[normTarget];

      // 2. Substring match fallback if no direct match
      if (!match) {
        const potentialKeys = Object.keys(nameToCik).filter(k => k.includes(normTarget) || normTarget.includes(k));
        if (potentialKeys.length > 0) {
          // Find the closest length match
          potentialKeys.sort((a, b) => Math.abs(a.length - normTarget.length) - Math.abs(b.length - normTarget.length));
          match = nameToCik[potentialKeys[0]];
        }
      }

      // 3. Try parsing ticker/domain clues if no match
      if (!match && seed.email) {
        const domain = seed.email.split("@")[1]?.split(".")[0];
        if (domain && domain.length >= 3) {
          const domainKeys = Object.keys(nameToCik).filter(k => k.startsWith(domain));
          if (domainKeys.length > 0) {
            match = nameToCik[domainKeys[0]];
          }
        }
      }

      if (match) {
        console.log(`Resolved: "${targetCompany}" -> CIK: ${match.cik} (Ticker: ${match.ticker}, SEC Name: "${match.name}")`);
        await client.query(
          "UPDATE outreach_seed_watchlist SET issuer_cik = $1, notes = COALESCE(notes || ' | ', '') || $2, live_enabled = true WHERE seed_id = $3",
          [match.cik, `Resolved CIK ${match.cik} (${match.ticker}) on recovery.`, seed.seed_id]
        );
        resolvedCount++;
      } else {
        console.log(`Could not resolve CIK for: "${targetCompany}"`);
      }
    }

    console.log(`\nCIK Resolution complete. Resolved ${resolvedCount}/${seeds.length} missing CIKs.`);
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch(console.error);
