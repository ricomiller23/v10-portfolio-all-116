import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const totalFilings = await prisma.filing.count();
  const totalIssuers = await prisma.issuer.count();
  const agedDebtFlags = await prisma.filing.count({ where: { hasAgedDebt: true } });
  const restrictedFlags = await prisma.filing.count({ where: { hasRestricted: true } });
  
  const today = new Date();
  today.setHours(today.getHours() - 24);
  const filingsToday = await prisma.filing.count({ where: { filedAt: { gte: today } } });

  console.log(JSON.stringify({
    totalFilings,
    totalIssuers,
    agedDebtFlags,
    restrictedFlags,
    filingsToday
  }, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
