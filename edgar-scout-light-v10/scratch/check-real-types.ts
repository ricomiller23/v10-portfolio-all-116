import { db } from '../lib/db';

async function main() {
  const filings = await db.filing.findMany({
    where: { formType: "F4" },
    select: {
      accessionNumber: true,
      rawXmlUrl: true,
      primaryDocUrl: true,
      Issuer: { select: { name: true, cik: true } }
    },
    take: 50
  });

  console.log(`Analyzing ${filings.length} F4 filings...`);
  for (const f of filings) {
    // Let's check the URL or check the actual filing type if possible
    console.log(`Filing: ${f.accessionNumber} for ${f.Issuer.name} - URL: ${f.rawXmlUrl}`);
  }
}

main().catch(console.error).finally(() => db.$disconnect());
