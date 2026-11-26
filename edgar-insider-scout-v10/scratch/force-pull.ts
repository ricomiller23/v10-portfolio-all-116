import { fetchLatestFilings, parseEntryDetails } from "../lib/edgar/fetchFilings";
import { db } from "../lib/db";
import { inngest } from "../inngest/client";

async function forceManualPull() {
  console.log("Starting manual filing pull...");
  
  const entries = await fetchLatestFilings();
  console.log(`Fetched ${entries.length} raw entries from SEC RSS.`);
  
  const parsedEntries = entries
    .map(parseEntryDetails)
    .filter((e) => e !== null && (
      e.type === "3" || 
      e.type === "4" || 
      e.type === "S-1" || 
      e.type === "S-1/A" || 
      e.type.startsWith("SC 13D") || 
      e.type.startsWith("SC 13G")
    ));

  console.log(`Filtered down to ${parsedEntries.length} relevant filings.`);

  for (const filing of parsedEntries) {
    console.log(`Processing ${filing.type} for CIK ${filing.cik} - Acc No: ${filing.accNo}`);
    
    // We'll send the event to Inngest if it's running, 
    // OR we can just call the ingestion logic directly if we want to be sure.
    // Let's send the event.
    await inngest.send({
      name: "edgar/filing.new",
      data: { filing }
    });
  }
  
  console.log("Manual trigger complete. Check Inngest dashboard or database.");
}

forceManualPull().catch(console.error);
