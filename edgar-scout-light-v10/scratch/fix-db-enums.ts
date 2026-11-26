import { Client } from 'pg';

async function fixEnum() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  
  console.log("Adding missing values to FormType enum...");
  try {
    // Note: ALTER TYPE ... ADD VALUE cannot be executed in a transaction block
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'3\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'4\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'5\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'S1\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'S1A\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'SC13D\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'SC13G\'');
    await client.query('ALTER TYPE "FormType" ADD VALUE IF NOT EXISTS \'OTHER\'');
    console.log("Enum values added successfully.");
  } catch (err: any) {
    console.error("Failed to add enum values:", err.message);
  } finally {
    await client.end();
  }
}

fixEnum().catch(console.error);
