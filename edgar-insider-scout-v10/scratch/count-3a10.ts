import { db } from '../lib/db';

async function main() {
  console.log("Checking filings_3a10 count in database...");
  const count = await db.filings_3a10.count();
  console.log(`Count in filings_3a10 table: ${count}`);

  const filings = await db.filings_3a10.findMany({
    take: 10
  });
  console.log("Filings:");
  for (const f of filings) {
    console.log(`- ${f.company_name} (${f.ticker || f.cik || 'N/A'}) on ${f.filing_date?.toISOString()}: Value ${f.value_of_securities}`);
  }
}

main().catch(console.error).finally(() => db.$disconnect());
