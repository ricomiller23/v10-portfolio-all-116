import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function sync() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('Connected to database for sync');

    // 1. Sync Issuers
    console.log('Syncing issuers...');
    await client.query(`
      insert into public.issuers (cik, ticker, issuer_name, market_tier)
      select 
        cik, 
        ticker, 
        name, 
        case 
          when "marketTier"::text = 'NYSE' then 'NYSE'::"MarketTier"
          when "marketTier"::text = 'NASDAQ' then 'NASDAQ'::"MarketTier"
          when "marketTier"::text = 'OTCQX' then 'OTCQX'::"MarketTier"
          when "marketTier"::text = 'OTCQB' then 'OTCQB'::"MarketTier"
          when "marketTier"::text = 'PINK_CURRENT' then 'PINK_CURRENT'::"MarketTier"
          else 'OTHER'::"MarketTier"
        end
      from public."Issuer"
      on conflict (cik) do update set
        ticker = excluded.ticker,
        issuer_name = excluded.issuer_name,
        market_tier = excluded.market_tier;
    `);

    // 2. Sync Contacts
    console.log('Syncing contacts from Filings...');
    await client.query(`
      insert into public.contacts (
        issuer_id, 
        contact_name, 
        role_title, 
        email, 
        phone, 
        thesis_type, 
        why_this_contact,
        status,
        is_active
      )
      select distinct on (iss.id, ins."fullName")
        iss.id,
        ins."fullName",
        'Insider' as role_title,
        ins.email,
        ins.phone,
        'unknown'::thesis_type,
        'Discovered from Filing' as why_this_contact,
        'new'::contact_status,
        true
      from public."Filing" f
      join public."Insider" ins on ins.id = f."insiderId"
      join public."Issuer" legacy_iss on legacy_iss.id = f."issuerId"
      join public.issuers iss on lpad(iss.cik, 10, '0') = lpad(legacy_iss.cik, 10, '0')
      where not exists (
        select 1 from public.contacts c 
        where c.issuer_id = iss.id 
        and lower(regexp_replace(c.contact_name, '[^a-zA-Z0-9]+', '', 'g')) = lower(regexp_replace(ins."fullName", '[^a-zA-Z0-9]+', '', 'g'))
      )
      on conflict do nothing;
    `);

    console.log('Sync completed successfully');
  } catch (err) {
    console.error('Sync failed:', err);
  } finally {
    await client.end();
  }
}

sync();
