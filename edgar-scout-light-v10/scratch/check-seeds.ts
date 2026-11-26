import { db } from "../lib/db";

async function main() {
  const allSeeds = await db.$queryRaw`SELECT COUNT(*) FROM outreach_seed_watchlist` as any;
  const withCik = await db.$queryRaw`SELECT COUNT(*) FROM outreach_seed_watchlist WHERE issuer_cik IS NOT NULL` as any;
  const liveWithCik = await db.$queryRaw`SELECT COUNT(*) FROM outreach_seed_watchlist WHERE live_enabled = true AND issuer_cik IS NOT NULL` as any;
  
  console.log("Total seeds in DB:", allSeeds[0].count);
  console.log("Seeds with CIK:", withCik[0].count);
  console.log("Live seeds with CIK:", liveWithCik[0].count);

  const samples = await db.$queryRaw`SELECT seed_id, target_company, contact_person, email, issuer_cik, live_enabled FROM outreach_seed_watchlist LIMIT 10` as any;
  console.table(samples);
}

main().catch(console.error);
