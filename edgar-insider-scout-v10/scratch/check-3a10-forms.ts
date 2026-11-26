import { db } from '../lib/db';

async function main() {
  const filings = await db.filings_3a10.findMany({
    select: {
      id: true,
      filing_type: true,
      company_name: true,
      source_url: true
    }
  });
  console.log("3a10 Filings list:", filings);
}

main().catch(console.error).finally(() => db.$disconnect());
