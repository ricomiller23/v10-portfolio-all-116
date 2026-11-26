import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });
import { db } from "../lib/db";


async function main() {
  const insiders = await db.insider.findMany();
  console.log("Total insiders:", insiders.length);
  for (const i of insiders) {
    if (i.phone?.includes("555-0")) {
      console.log(`Mock phone found for CIK ${i.cik}: ${i.phone}`);
    }
  }
}

main().catch(console.error);
