const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const counts = await prisma.filing.groupBy({
    by: ['filedAt'],
    _count: {
      id: true
    },
    where: {
      filedAt: {
        gte: new Date('2026-05-01')
      }
    },
    orderBy: {
      filedAt: 'desc'
    }
  });

  console.log(JSON.stringify(counts, null, 2));
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
