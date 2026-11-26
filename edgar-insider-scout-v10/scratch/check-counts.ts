import { db } from '../lib/db';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const counts = await db.filing.groupBy({
    by: ['filedAt'],
    _count: {
      id: true
    },
    where: {
      filedAt: {
        gte: new Date('2026-05-04')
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
