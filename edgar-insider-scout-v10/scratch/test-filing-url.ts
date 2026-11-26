import { db } from "../lib/db";

async function main() {
  const url = "https://www.sec.gov/Archives/edgar/data/0001580864/000203498426000004/0002034984-26-000004-index.html";
  const filing = await db.filing.findFirst({
    where: {
      OR: [
        { rawHtmlUrl: url },
        { primaryDocUrl: url },
        { rawXmlUrl: url }
      ]
    },
    include: { Insider: true, Issuer: true }
  });

  console.log("Filing for URL:", JSON.stringify(filing, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
