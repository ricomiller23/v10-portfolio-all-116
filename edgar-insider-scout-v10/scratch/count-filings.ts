import { db } from '../lib/db';

async function count() {
  const counts = await db.filing.groupBy({
    by: ['formType'],
    _count: { _all: true }
  });
  console.log(JSON.stringify(counts, null, 2));
  process.exit(0);
}

count();
