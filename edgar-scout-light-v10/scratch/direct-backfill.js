const { Pool } = require('pg');
const dotenv = require('dotenv');
const { XMLParser } = require("fast-xml-parser");

dotenv.config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL || process.env.DATABASE_URL
});

function parseEntryDetails(entry) {
  const title = typeof entry.title === "string" ? entry.title : entry.title?.["#text"] || "";
  const summary = typeof entry.summary === "string" ? entry.summary : entry.summary?.["#text"] || "";
  const link = typeof entry.link === "string" ? entry.link : entry.link?.["@_href"] || "";

  const titleMatch = title.match(/^([A-Za-z0-9\-\/\s]+?) - (.*?) \((\d+)\)/);
  if (!titleMatch) return null;

  let [_, type, companyName, cik] = titleMatch;
  type = type.trim();
  
  const accNoMatch = summary.match(/Acc No:<\/b> ([\d-]+)/);
  const accNo = accNoMatch ? accNoMatch[1] : entry.id?.split("=").pop() || "";
  const accNoClean = accNo.replace(/-/g, "");
  const landingPageUrl = `https://www.sec.gov/Archives/edgar/data/${cik}/${accNoClean}/${accNo}-index.html`;

  return {
    type,
    companyName,
    cik,
    accNo,
    link: landingPageUrl,
    rawXmlUrl: landingPageUrl,
    landingPageUrl,
    filedAt: new Date(entry.updated),
  };
}

async function fetchRange(start) {
  const URL = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&datea=20260505&dateb=20260505&owner=include&start=${start}&count=100&output=atom`;
  
  const response = await fetch(URL, {
    headers: {
      "User-Agent": process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com",
    },
  });

  if (!response.ok) return [];

  const xmlData = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
  });
  const result = parser.parse(xmlData);

  const entries = result.feed?.entry || [];
  return Array.isArray(entries) ? entries : [entries];
}

async function main() {
  console.log("Starting Direct May 5th Backfill...");
  let start = 0;
  let totalInserted = 0;

  while (true) {
    console.log(`Fetching start=${start}...`);
    const entries = await fetchRange(start);
    if (entries.length === 0) break;

    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e) => e !== null && (e.type === "3" || e.type === "4" || e.type === "S-1" || e.type === "S-1/A" || e.type.startsWith("SC 13D") || e.type.startsWith("SC 13G")));

    for (const filing of parsedEntries) {
      try {
        const now = new Date();
        // 1. Upsert Issuer
        const issuerRes = await pool.query(
          `INSERT INTO "Issuer" (id, cik, name, ticker, "marketTier", "createdAt", "updatedAt")
           VALUES ($1, $2, $3, $4, $5, $6, $6)
           ON CONFLICT (cik) DO UPDATE SET name = $3, "updatedAt" = $6
           RETURNING id`,
          [`cli${Math.random().toString(36).substring(2, 10)}`, filing.cik, filing.companyName, "", "PINK_CURRENT", now]
        );
        const issuerId = issuerRes.rows[0].id;

        // 2. Simple Insider Placeholder
        const insiderRes = await pool.query(
          `INSERT INTO "Insider" (id, cik, "fullName", "createdAt", "updatedAt")
           VALUES ($1, $2, $3, $4, $4)
           ON CONFLICT (cik) DO UPDATE SET "fullName" = $3, "updatedAt" = $4
           RETURNING id`,
          [`cln${Math.random().toString(36).substring(2, 10)}`, filing.cik, "Corporate Filing", now]
        );
        const insiderId = insiderRes.rows[0].id;

        // 3. Insert Filing
        const formTypeMap = {
            "3": "F3",
            "4": "F4",
            "S-1": "S1",
            "S-1/A": "S1A"
        };
        const finalType = formTypeMap[filing.type] || "F4";

        await pool.query(
          `INSERT INTO "Filing" (id, "accessionNumber", "formType", "filedAt", "issuerId", "insiderId", "rawXmlUrl", "primaryDocUrl", "rawHtmlUrl", score, "hasAgedDebt", "hasRestricted", "createdAt")
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
           ON CONFLICT ("accessionNumber") DO NOTHING`,
          [`clf${Math.random().toString(36).substring(2, 10)}`, filing.accNo, finalType, filing.filedAt, issuerId, insiderId, filing.rawXmlUrl, filing.link, filing.landingPageUrl, 0, false, false, now]
        );
        totalInserted++;
      } catch (err) {
        console.error(`Failed to insert ${filing.accNo}:`, err.message);
      }
    }

    if (entries.length < 100) break;
    start += 100;
  }

  console.log(`Backfill complete. Inserted ${totalInserted} filings for May 5th.`);
  await pool.end();
}

main().catch(console.error);
