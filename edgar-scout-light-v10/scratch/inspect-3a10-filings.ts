import { db } from '../lib/db';

async function main() {
  const { detect3a10 } = require('../lib/edgar/detect3a10');
  const { fetchFilingContent } = require('../lib/edgar/fetchFilings');
  const filings = await db.filing.findMany({
    include: { Issuer: true }
  });

  console.log(`Scanning all ${filings.length} filings in DB for 3(a)(10)...`);
  let found = 0;
  for (const f of filings) {
    try {
      const content = await fetchFilingContent(f.Issuer.cik, f.accessionNumber);
      const detection = await detect3a10(content);
      if (detection.detected) {
        console.log(`[FOUND 3(a)(10)] AccNo: ${f.accessionNumber}, Form: ${f.formType}, Issuer: ${f.Issuer.name}`);
        console.log(`Hits:`, detection.hits);
        found++;
      }
    } catch (e: any) {
      console.error(`Failed to scan ${f.accessionNumber}:`, e.message);
    }
  }
  console.log(`Total manually detected 3(a)(10) filings: ${found}`);
}

main().catch(console.error).finally(() => db.$disconnect());
