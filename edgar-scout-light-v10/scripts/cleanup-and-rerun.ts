import { db } from "../lib/db";
import { isAllowedTier } from "../lib/edgar/otc-universe";
import { runDailyPoll } from "../lib/edgar/ingestion";

async function cleanupAndRerun() {
  console.log("DB URL:", process.env.DATABASE_URL?.substring(0, 20) + "...");
  console.log("🧹 Starting Data Cleanup...");

  // 1. Find all non-OTC issuers
  const issuers = await db.issuer.findMany({
    select: { id: true, cik: true, name: true }
  });

  const nonOtcIssuers = issuers.filter(i => !isAllowedTier(i.cik, i.name));
  console.log(`Found ${nonOtcIssuers.length} non-OTC issuers to remove.`);

  const idsToRemove = nonOtcIssuers.map(i => i.id);

  if (idsToRemove.length > 0) {
    // 2. Delete filings for these issuers
    const filingDelete = await db.filing.deleteMany({
      where: { issuerId: { in: idsToRemove } }
    });
    console.log(`Deleted ${filingDelete.count} non-OTC filings.`);

    // 3. Delete from plural 'issuers' table
    // Match by CIK
    const ciksToRemove = nonOtcIssuers.map(i => i.cik);
    const pluralIssuersDelete = await db.issuers.deleteMany({
      where: { cik: { in: ciksToRemove } }
    });
    console.log(`Deleted ${pluralIssuersDelete.count} from plural issuers table.`);

    // 4. Delete the issuers themselves
    const issuerDelete = await db.issuer.deleteMany({
      where: { id: { in: idsToRemove } }
    });
    console.log(`Deleted ${issuerDelete.count} issuers.`);
  }

  console.log("🚀 Starting fresh ingestion re-run (Last 30 days)...");
  
  const { execSync } = require('child_process');
  try {
    console.log("Running backfill script...");
    execSync('npx tsx scripts/backfill.ts', { stdio: 'inherit' });
    console.log(`✅ Re-run complete.`);
  } catch (err) {
    console.error("❌ Re-run failed:", err);
  }

  console.log("✨ Cleanup and Re-run complete!");
}

cleanupAndRerun().catch(console.error).finally(() => process.exit());
