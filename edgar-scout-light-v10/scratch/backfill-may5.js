const dotenv = require('dotenv');
dotenv.config({ path: '.env.local' });

const { Inngest } = require("inngest");
const { XMLParser } = require("fast-xml-parser");

const inngest = new Inngest({ id: "edgar-insider-scout" });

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
  console.log("Starting May 5th backfill (JS)...");
  let totalProcessed = 0;
  let start = 0;

  while (true) {
    console.log(`Fetching start=${start}...`);
    const entries = await fetchRange(start);
    if (entries.length === 0) break;

    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e) => e !== null && (e.type === "3" || e.type === "4" || e.type === "S-1" || e.type === "S-1/A" || e.type.startsWith("SC 13D") || e.type.startsWith("SC 13G")));

    if (parsedEntries.length > 0) {
      console.log(`Sending ${parsedEntries.length} events to Inngest...`);
      const events = parsedEntries.map((filing) => ({
        name: "edgar/filing.new",
        data: { filing },
      }));

      // We need to send these via an HTTP request to the local/remote Inngest endpoint 
      // or use the inngest client if it works in node.
      // Since I don't have the event key in the client, I'll just use the client send.
      await inngest.send(events);
      totalProcessed += parsedEntries.length;
    }

    if (entries.length < 100) break;
    start += 100;
    if (start > 2000) break;
  }

  console.log(`Backfill complete. Total high-priority filings sent: ${totalProcessed}`);
}

main().catch(console.error);
