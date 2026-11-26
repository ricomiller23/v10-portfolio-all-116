import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    
    const filingCount = await client.query('SELECT count(*) FROM public."Filing"');
    console.log('Filing count:', filingCount.rows[0].count);

    const issuerCount = await client.query('SELECT count(*) FROM public."Issuer"');
    console.log('Issuer count:', issuerCount.rows[0].count);

    const insiderCount = await client.query('SELECT count(*) FROM public."Insider"');
    console.log('Insider count:', insiderCount.rows[0].count);

    const issuersPluralCount = await client.query('SELECT count(*) FROM public.issuers');
    console.log('issuers (plural) count:', issuersPluralCount.rows[0].count);

    const contactsCount = await client.query('SELECT count(*) FROM public.contacts');
    console.log('contacts count:', contactsCount.rows[0].count);

  } catch (err) {
    console.error('Check failed:', err);
  } finally {
    await client.end();
  }
}

main().catch(console.error);
