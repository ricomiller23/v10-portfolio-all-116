import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { db } from "../lib/db";

async function main() {
  try {
    const filing = await db.filing.findFirst();
    console.log("Query succeeded! Found filing:", filing);
  } catch (err: any) {
    console.error("Query failed!");
    console.error("Error properties:");
    console.error("Code:", err.code);
    console.error("Meta:", JSON.stringify(err.meta, null, 2));
    if (err.meta && err.meta.driverAdapterError) {
      console.error("Driver Adapter Error Cause:", err.meta.driverAdapterError.cause);
    }
  }
}

main();
