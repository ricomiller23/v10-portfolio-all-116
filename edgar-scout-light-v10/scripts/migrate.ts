import { Client } from 'pg';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function migrate() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('Connected to database');

    const migrationFiles = [
      '001_enums.sql',
      '002_issuers.sql',
      '003_contacts.sql',
      '004_activities.sql',
      '005_views_templates.sql',
      '006_views_logic.sql',
      '007_functions_triggers.sql',
      '008_rls_policies.sql',
      '009_seeds.sql'
    ];

    for (const file of migrationFiles) {
      console.log(`Running migration: ${file}`);
      const sql = fs.readFileSync(path.join(process.cwd(), 'supabase/migrations', file), 'utf8');
      await client.query(sql);
    }

    console.log('Migrations completed successfully');
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    await client.end();
  }
}

migrate();
