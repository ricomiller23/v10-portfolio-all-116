import { db } from '../lib/db';

async function main() {
  const issuers = await db.issuer.findMany();
  console.log("Total Issuers in Issuer table:", issuers.length);
  console.log("Sample issuers:", issuers.slice(0, 5).map(i => ({ cik: i.cik, name: i.name, ticker: i.ticker })));
  
  const crmIssuers = await db.issuers.findMany();
  console.log("Total Issuers in CRM issuers table:", crmIssuers.length);
}

main().catch(console.error).finally(() => db.$disconnect());
