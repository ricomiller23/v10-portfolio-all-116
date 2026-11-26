import { runDailyPoll } from '../lib/edgar/ingestion';
import { db } from '../lib/db';

async function main() {
  console.log("Triggering runDailyPoll with new feeds...");
  const result = await runDailyPoll();
  console.log("Result:", JSON.stringify(result, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
