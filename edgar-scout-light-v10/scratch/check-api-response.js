const { db } = require('../lib/db');

async function main() {
  const insiders = await db.insider.findMany({
    include: {
      links: {
        include: { issuer: true },
      },
      filings: {
        orderBy: { filedAt: "desc" },
        take: 1,
        include: { issuer: true },
      },
    },
  });

  const contacts = insiders.map((insider) => ({
    ...insider,
    links:
      insider.links.length > 0
        ? insider.links
        : insider.filings[0]
          ? [{ issuer: insider.filings[0].issuer }]
          : [],
  }));

  console.log(JSON.stringify(contacts, null, 2));
}

main().catch(console.error);
