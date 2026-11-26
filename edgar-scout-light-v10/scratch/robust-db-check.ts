import * as dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Checking DB stats...");
  const total = await prisma.filing.count();
  const last24h = new Date();
  last24h.setHours(last24h.getHours() - 24);
  const todayCount = await prisma.filing.count({
    where: { filedAt: { gte: last24h } }
  });
  
  console.log(`Total Filings: ${total}`);
  console.log(`Filings in last 24h: ${todayCount}`);
  
  if (todayCount > 0) {
    const latest = await prisma.filing.findMany({
      orderBy: { filedAt: 'desc' },
      take: 5,
      include: { Issuer: true }
    });
    console.log("Latest filings:", latest.map(f => ({
      ticker: f.Issuer?.ticker,
      form: f.formType,
      filedAt: f.filedAt
    })));
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
