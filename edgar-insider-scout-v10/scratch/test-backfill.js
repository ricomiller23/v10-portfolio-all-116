const { XMLParser } = require("fast-xml-parser");
const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

async function main() {
  const URL = "https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&datea=20260505&dateb=20260505&owner=include&count=100&output=atom";
  
  const response = await fetch(URL, {
    headers: {
      "User-Agent": process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com",
    },
  });

  if (!response.ok) {
      console.error("Fetch failed", response.statusText);
      return;
  }

  const xmlData = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
  });
  const result = parser.parse(xmlData);

  const entries = result.feed?.entry || [];
  const entryArray = Array.isArray(entries) ? entries : [entries];
  
  console.log(`Found ${entryArray.length} entries for May 5th using date filters.`);
  if (entryArray.length > 0) {
      console.log("Sample:", entryArray[0].title);
  }
}

main().catch(console.error);
