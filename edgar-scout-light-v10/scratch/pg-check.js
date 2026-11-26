const { Pool } = require('pg');

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_KdGuj6z9XIvJ@ep-bold-art-am03gmhb-pooler.c-5.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
});

async function main() {
  console.log("Checking Neon DB...");
  const res = await pool.query('SELECT count(*) FROM "Filing"');
  console.log('Total filings:', res.rows[0].count);
  
  const today = new Date();
  today.setHours(today.getHours() - 24);
  const resToday = await pool.query('SELECT count(*) FROM "Filing" WHERE "filedAt" >= $1', [today]);
  console.log('Filings today (last 24h):', resToday.rows[0].count);
  
  const latest = await pool.query('SELECT "filedAt", "formType", "accessionNumber" FROM "Filing" ORDER BY "filedAt" DESC LIMIT 5');
  console.log('Latest 5 filings:', latest.rows);
  
  await pool.end();
}

main().catch(console.error);
