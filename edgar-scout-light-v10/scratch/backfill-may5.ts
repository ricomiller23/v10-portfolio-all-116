import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { inngest } from '../inngest/client';
import { XMLParser } from "fast-xml-parser";
import { parseEntryDetails } from '../lib/edgar/fetchFilings';

async function fetchRange(start: number) {
  // May 5th date filters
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
  console.log("Starting May 5th backfill...");
  let totalProcessed = 0;
  let start = 0;

  while (true) {
    console.log(`Fetching start=${start}...`);
    const entries = await fetchRange(start);
    if (entries.length === 0) break;

    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e: any) => e !== null && (e.type === "3" || e.type === "4" || e.type === "S-1" || e.type === "S-1/A" || e.type.startsWith("SC 13D") || e.type.startsWith("SC 13G")));

    if (parsedEntries.length > 0) {
      console.log(`Sending ${parsedEntries.length} events to Inngest...`);
      const events = parsedEntries.map((filing: any) => ({
        name: "edgar/filing.new",
        data: { filing },
      }));

      await inngest.send(events);
      totalProcessed += parsedEntries.length;
    }

    if (entries.length < 100) break;
    start += 100;
    
    // Safety break
    if (start > 2000) break;
  }

  console.log(`Backfill complete. Total high-priority filings sent: ${totalProcessed}`);
}

main().catch(console.error);
