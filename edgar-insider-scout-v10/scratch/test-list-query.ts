import { db } from "../lib/db";

async function main() {
  const result = await db.$queryRawUnsafe(`
    SELECT 
      contact_name,
      cik,
      issuer_name,
      -- Priority 1: Filing where the insider name matches this contact's name
      (
        SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
        FROM public."Filing" f 
        JOIN public."Insider" ins ON f."insiderId" = ins.id
        JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
        WHERE i_cap.cik = public.contact_queue_view.cik 
          AND lower(regexp_replace(ins."fullName", '[^a-zA-Z0-9]+', '', 'g'))
            = lower(regexp_replace(public.contact_queue_view.contact_name, '[^a-zA-Z0-9]+', '', 'g'))
        ORDER BY f."filedAt" DESC 
        LIMIT 1
      ) as p1,
      -- Priority 2: Issuer-level latest filing URL from issuers table
      (SELECT latest_filing_url FROM public.issuers WHERE id = issuer_id) as p2,
      -- Priority 3: Any recent filing for this issuer
      (
        SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
        FROM public."Filing" f 
        JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
        WHERE i_cap.cik = public.contact_queue_view.cik 
        ORDER BY f."filedAt" DESC 
        LIMIT 1
      ) as p3,
      -- Overall coalesced latest_filing_url
      COALESCE(
        (
          SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
          FROM public."Filing" f 
          JOIN public."Insider" ins ON f."insiderId" = ins.id
          JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
          WHERE i_cap.cik = public.contact_queue_view.cik 
            AND lower(regexp_replace(ins."fullName", '[^a-zA-Z0-9]+', '', 'g'))
              = lower(regexp_replace(public.contact_queue_view.contact_name, '[^a-zA-Z0-9]+', '', 'g'))
          ORDER BY f."filedAt" DESC 
          LIMIT 1
        ),
        (SELECT latest_filing_url FROM public.issuers WHERE id = issuer_id),
        (
          SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
          FROM public."Filing" f 
          JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
          WHERE i_cap.cik = public.contact_queue_view.cik 
          ORDER BY f."filedAt" DESC 
          LIMIT 1
        )
      ) as final_url
    FROM public.contact_queue_view
    WHERE contact_name LIKE '%Corrales%'
  `);

  console.log("SQL query result for Corrales:", JSON.stringify(result, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
