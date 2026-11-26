import { db } from '../lib/db';

async function main() {
  console.log("Querying database filings count...");
  const total = await db.filing.count();
  console.log(`Total filings in DB: ${total}`);

  const agedDebt = await db.filing.count({
    where: { AgedDebt: { some: {} } }
  });
  console.log(`Aged Debt filings in DB (with related records): ${agedDebt}`);

  const agedDebtFlags = await db.filing.count({
    where: { hasAgedDebt: true }
  });
  console.log(`Aged Debt filings in DB (with hasAgedDebt flag): ${agedDebtFlags}`);

  const restricted = await db.filing.count({
    where: { RestrictedShareLot: { some: {} } }
  });
  console.log(`Restricted filings in DB (with related records): ${restricted}`);

  const restrictedFlags = await db.filing.count({
    where: { hasRestricted: true }
  });
  console.log(`Restricted filings in DB (with hasRestricted flag): ${restrictedFlags}`);

  const s3a10 = await db.filing.count({
    where: { has3a10: true }
  });
  console.log(`3(a)(10) filings in DB: ${s3a10}`);
}

main().catch(console.error).finally(() => db.$disconnect());
