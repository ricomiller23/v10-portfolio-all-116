import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const filings = await prisma.filing.findMany({
    take: 5,
    select: {
      id: true,
      accessionNumber: true,
      rawXmlUrl: true,
      rawHtmlUrl: true,
      primaryDocUrl: true
    }
  });

  console.log(JSON.stringify(filings, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
