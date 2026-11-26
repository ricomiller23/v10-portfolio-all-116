const { XMLParser } = require("fast-xml-parser");
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

async function fetchRange(start) {
  const RSS_URL = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=&company=&dateb=&owner=include&start=${start}&count=100&output=atom`;
  
  const response = await fetch(RSS_URL, {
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
  let allEntries = [];
  for (let i = 0; i < 500; i += 100) {
    console.log(`Fetching start=${i}...`);
    const entries = await fetchRange(i);
    allEntries = allEntries.concat(entries);
    if (entries.length < 100) break;
  }
  
  console.log(`Total entries found: ${allEntries.length}`);
  
  // Filter for May 5th
  const may5th = allEntries.filter(e => {
    const updated = e.updated || "";
    return updated.includes("2026-05-05");
  });
  
  console.log(`May 5th entries: ${may5th.length}`);
  if (may5th.length > 0) {
      console.log("Sample May 5th entry:", may5th[0].title);
  }
}

main().catch(console.error);
