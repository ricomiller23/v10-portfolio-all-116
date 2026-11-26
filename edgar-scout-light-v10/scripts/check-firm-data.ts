import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();

    // Check what legal contacts look like
    const legalSample = await client.query(`
      SELECT 
        c.contact_name, c.role_title, c.contact_type, 
        c.phone, c.email, c.legal_counsel, c.accounting_firm,
        i.ticker, i.issuer_name, i.phone as issuer_phone, i.website, i.ir_email, i.hq_address, i.hq_city, i.hq_state
      FROM public.contacts c
      JOIN public.issuers i ON c.issuer_id = i.id
      WHERE c.legal_counsel IS NOT NULL AND c.legal_counsel != ''
      LIMIT 8
    `);
    console.log('\n=== Sample contacts with legal_counsel ===');
    legalSample.rows.forEach(r => console.log(JSON.stringify(r)));

    // Get distinct law firms
    const firms = await client.query(`
      SELECT DISTINCT legal_counsel, count(*) as client_count
      FROM public.contacts
      WHERE legal_counsel IS NOT NULL AND legal_counsel != ''
      GROUP BY legal_counsel
      ORDER BY client_count DESC
      LIMIT 15
    `);
    console.log('\n=== Top law firms in contacts table ===');
    firms.rows.forEach(r => console.log(r));

    // Check issuer table for company contact info fields
    const issuerSample = await client.query(`
      SELECT ticker, issuer_name, phone, website, ir_email, ir_contact_name, hq_address, hq_city, hq_state, hq_zip
      FROM public.issuers
      WHERE phone IS NOT NULL OR website IS NOT NULL
      LIMIT 5
    `);
    console.log('\n=== Sample issuers with contact info ===');
    issuerSample.rows.forEach(r => console.log(JSON.stringify(r)));

    // Check if OTCMarkets profile data is stored anywhere
    const otcData = await client.query(`
      SELECT ticker, company_name, legal_counsel, accounting_firm
      FROM public.filings_3a10
      WHERE legal_counsel IS NOT NULL
      LIMIT 10
    `);
    console.log('\n=== Filings with legal_counsel ===');
    otcData.rows.forEach(r => console.log(JSON.stringify(r)));

  } catch (err) {
    console.error('Query failed:', err);
  } finally {
    await client.end();
  }
}

main().catch(console.error);
