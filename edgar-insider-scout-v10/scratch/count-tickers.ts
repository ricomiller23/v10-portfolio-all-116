import { db } from "../lib/db";

async function main() {
  const issuers = await db.issuers.findMany({ select: { ticker: true, cik: true } });
  const filings = await db.filings_3a10.findMany({ select: { ticker: true, cik: true } });

  const seen = new Set<string>();
  for (const i of issuers) {
    if (!i.ticker) continue;
    i.ticker.split(/[,\s]+/).map(t => t.trim()).filter(Boolean).forEach(t => seen.add(t));
  }
  for (const f of filings) {
    if (!f.ticker) continue;
    f.ticker.split(/[,\s]+/).map(t => t.trim()).filter(Boolean).forEach(t => seen.add(t));
  }

  const sorted = [...seen].sort();
  console.log("Total unique tickers:", sorted.length);
  console.log("\nAll tickers:");
  // Print in columns of 8
  for (let i = 0; i < sorted.length; i += 8) {
    console.log(sorted.slice(i, i+8).map(t => t.padEnd(10)).join(""));
  }
}

main().catch(console.error).finally(() => db.$disconnect());
