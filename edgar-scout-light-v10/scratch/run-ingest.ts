import { runDailyPoll } from "../lib/edgar/ingestion";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function main() {
  console.log("Starting manual ingestion check...");
  try {
    const result = await runDailyPoll();
    console.log("Success:", JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Failed:", error);
  }
}

main();
