import { db } from "../lib/db";

async function checkTiers() {
  const counts = await db.issuer.groupBy({
    by: ['marketTier'],
    _count: true
  });
  console.log(JSON.stringify(counts, null, 2));
}

checkTiers().catch(console.error).finally(() => process.exit());
