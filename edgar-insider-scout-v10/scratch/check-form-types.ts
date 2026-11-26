import { db } from '../lib/db';

async function main() {
  console.log("Analyzing formType counts in Filing table...");
  const counts = await db.filing.groupBy({
    by: ['formType'],
    _count: {
      _all: true
    }
  });

  console.log("Results:");
  for (const c of counts) {
    console.log(`- Form: ${c.formType}, Count: ${c._count._all}`);
  }

  // Look at some actual filings for Form 3/4
  const filings = await db.filing.findMany({
    take: 5,
    select: {
      id: true,
      formType: true,
      accessionNumber: true,
      has3a10: true,
      hasRestricted: true,
      hasAgedDebt: true
    }
  });
  console.log("\nSample filings in database:");
  console.log(JSON.stringify(filings, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
