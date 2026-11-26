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
    
    const res = await client.query('SELECT outreach_score, count(*) FROM public.contacts GROUP BY outreach_score ORDER BY outreach_score DESC');
    console.log('Outreach score distribution:', res.rows);
    
    const res2 = await client.query('SELECT count(*) FROM public.contact_queue_view');
    console.log('contact_queue_view count:', res2.rows[0].count);

    const res3 = await client.query('SELECT outreach_score, contact_name, issuer_name FROM public.contact_queue_view ORDER BY outreach_score DESC LIMIT 10');
    console.log('Top 10 in contact_queue_view:', res3.rows);

    const res4 = await client.query('SELECT count(*) FROM public."Filing" WHERE "filedAt" >= NOW() - INTERVAL \'24 hours\'');
    console.log('Filings today in "Filing" table:', res4.rows[0].count);

    const res5 = await client.query('SELECT count(*) FROM public.contacts WHERE is_active = true');
    console.log('Active contacts count:', res5.rows[0].count);

    // Let's see some details of the filings today
    const res6 = await client.query('SELECT f.id, f."filedAt", f.score, i.name as issuer_name, f."hasAgedDebt", f."hasRestricted", f."has3a10" FROM public."Filing" f JOIN public."Issuer" i ON f."issuerId" = i.id WHERE f."filedAt" >= NOW() - INTERVAL \'24 hours\' LIMIT 10');
    console.log('Filings today sample:', res6.rows);

    // Let's see if contacts have been created/updated today
    const res7 = await client.query('SELECT count(*) FROM public.contacts WHERE updated_at >= NOW() - INTERVAL \'24 hours\'');
    console.log('Contacts created/updated today:', res7.rows[0].count);

    // Let\'s see if there are any contacts at all
    const res8 = await client.query('SELECT count(*) FROM public.contacts');
    console.log('Total contacts:', res8.rows[0].count);

  } catch (err) {
    console.error('Check failed:', err);
  } finally {
    await client.end();
  }
}

main().catch(console.error);
