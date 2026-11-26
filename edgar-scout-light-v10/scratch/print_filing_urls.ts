import { db } from '../lib/db';

async function main() {
  const filings = await db.filing.findMany({
    take: 5,
    include: { Issuer: true }
  });
  
  console.log("Filing URLs from DB:");
  for (const f of filings) {
    console.log(`ID: ${f.id}`);
    console.log(`  formType: ${f.formType}`);
    console.log(`  accession: ${f.accessionNumber}`);
    console.log(`  primaryDocUrl: ${f.primaryDocUrl}`);
    console.log(`  rawHtmlUrl: ${f.rawHtmlUrl}`);
    console.log(`  rawXmlUrl: ${f.rawXmlUrl}`);
  }
}

main().catch(console.error).finally(() => db.$disconnect());
