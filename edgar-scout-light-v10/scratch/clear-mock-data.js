const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL_UNPOOLED, // Try unpooled URL to avoid issues
  });
  
  await client.connect();
  console.log("Connected to Neon via pg!");
  
  const countRes = await client.query(`SELECT COUNT(*) FROM "Insider"`);
  console.log(`Total insiders in DB: ${countRes.rows[0].count}`);

  const mockRes = await client.query(`SELECT id, cik, phone, email FROM "Insider" WHERE phone IS NOT NULL OR email IS NOT NULL LIMIT 10`);
  console.log(`Found ${mockRes.rows.length} insiders with SOME phone/email.`);
  for (const row of mockRes.rows) {
    console.log(`- CIK: ${row.cik}, Phone: ${row.phone}, Email: ${row.email}`);
  }
  
  // Update mock data to NULL
  if (res.rows.length > 0) {
    console.log("Clearing mock data...");
    const updateRes = await client.query(`
      UPDATE "Insider" 
      SET phone = NULL, email = NULL, "enrichedAt" = NULL 
      WHERE phone LIKE '%555-0%' OR email LIKE '%investors.com%'
    `);
    console.log(`Updated ${updateRes.rowCount} rows.`);
  }

  await client.end();
}

main().catch(console.error);
