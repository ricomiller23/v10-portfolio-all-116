import { fetchLatestFilings, parseEntryDetails } from './lib/edgar/fetchFilings';

async function main() {
  console.log("Fetching latest filings...");
  const entries = await fetchLatestFilings();
  console.log(`Fetched ${entries.length} entries.`);
  
  const parsed = entries.map(parseEntryDetails).filter(e => e !== null);
  console.log(`Parsed ${parsed.length} valid entries.`);
  
  const today = new Date().toISOString().split('T')[0];
  const todayFilings = parsed.filter(f => f.filedAt.toISOString().startsWith(today));
  
  console.log(`Filings today (${today}): ${todayFilings.length}`);
  
  if (todayFilings.length > 0) {
    console.log("Samples:", todayFilings.slice(0, 5).map(f => ({
      type: f.type,
      company: f.companyName,
      filedAt: f.filedAt
    })));
  } else {
    console.log("No filings found for today in the latest 100 entries.");
    if (parsed.length > 0) {
      console.log("Latest filing date:", parsed[0].filedAt);
    }
  }
}

main().catch(console.error);
