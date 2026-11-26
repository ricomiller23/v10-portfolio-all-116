import { db } from "../lib/db";

async function main() {
  const count = await db.filing.count();
  console.log("Total filings in database:", count);

  if (count > 0) {
    const minFiling = await db.filing.findFirst({
      orderBy: { filedAt: "asc" },
      select: { filedAt: true }
    });
    const maxFiling = await db.filing.findFirst({
      orderBy: { filedAt: "desc" },
      select: { filedAt: true }
    });
    console.log("Oldest filing date:", minFiling?.filedAt);
    console.log("Newest filing date:", maxFiling?.filedAt);
  }
}

main().catch(console.error).finally(() => db.$disconnect());
