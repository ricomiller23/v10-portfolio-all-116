import * as dotenv from 'dotenv';
dotenv.config();

import { fetchLatestFilings, parseEntryDetails } from './lib/edgar/fetchFilings';
import { db } from './lib/db';

async function main() {
  console.log("Starting manual poll debug...");
  const entries = await fetchLatestFilings();
  console.log(`Fetched ${entries.length} entries.`);
  
  if (entries.length === 0) {
    console.log("No entries fetched. Check SEC_USER_AGENT or network.");
    return;
  }

  const parsedEntries = entries
    .map(parseEntryDetails)
    .filter((e: any) => e !== null && (
      e.type === "3" || 
      e.type === "4" || 
      e.type === "3/A" || 
      e.type === "4/A" || 
      e.type === "144" ||
      e.type === "S-1" || 
      e.type === "S-1/A" || 
      e.type.startsWith("SC 13D") || 
      e.type.startsWith("SC 13G")
    ));

  console.log(`Parsed ${parsedEntries.length} entries after filtering.`);
  
  if (parsedEntries.length > 0) {
    console.log("Latest parsed entry:", parsedEntries[0].accNo, parsedEntries[0].type, parsedEntries[0].filedAt);
    
    // Check if this entry already exists in DB
    const existing = await db.filing.findFirst({
      where: { accessionNumber: parsedEntries[0].accNo }
    });
    
    if (existing) {
      console.log(`Latest entry ${parsedEntries[0].accNo} already exists in DB.`);
    } else {
      console.log(`Latest entry ${parsedEntries[0].accNo} is NEW.`);
    }
  } else {
    console.log("No matches for filtered types in the latest 100 entries.");
    console.log("Sample types found:", entries.slice(0, 10).map((e: any) => e.title?.split(' - ')[0]));
  }
}

main().catch(console.error).finally(() => db.$disconnect());
