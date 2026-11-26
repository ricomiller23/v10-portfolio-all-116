const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL || process.env.DATABASE_URL
});

async function main() {
  const res = await pool.query(`
    SELECT DATE("filedAt"), count(*) 
    FROM "Filing" 
    WHERE "filedAt" >= '2026-05-01' 
    GROUP BY DATE("filedAt") 
    ORDER BY DATE("filedAt") DESC
  `);
  
  console.log(res.rows);
  await pool.end();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
