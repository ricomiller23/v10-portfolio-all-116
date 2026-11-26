import { fetchLatestFilings, parseEntryDetails } from "../lib/edgar/fetchFilings";
import { inngest } from "../inngest/client";

async function triggerDailyPoll() {
  console.log("Triggering edgar/daily.poll...");
  
  // We fetch them and then send individual events to avoid cron dependency
  const entries = await fetchLatestFilings();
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

  console.log(`Sending ${parsedEntries.length} events to Inngest...`);

  for (const filing of parsedEntries) {
    await inngest.send({
      name: "edgar/filing.new",
      data: { filing }
    });
  }
  
  console.log("Events sent. If Inngest is running on Vercel/Local, it will process them.");
}

triggerDailyPoll().catch(console.error);
