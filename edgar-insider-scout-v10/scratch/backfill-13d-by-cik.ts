import { db } from '../lib/db';
import { fetchFilingContent } from '../lib/edgar/fetchFilings';
import { detectAgedDebt } from '../lib/edgar/detectAgedDebt';
import { detectRestricted } from '../lib/edgar/detectRestricted';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';

async function fetchIssuerFilings(cik: string): Promise<any[]> {
  const paddedCik = cik.padStart(10, '0');
  const url = `https://data.sec.gov/submissions/CIK${paddedCik}.json`;
  console.log(`Fetching submissions for CIK ${paddedCik}: ${url}`);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Antigravity Research (eric@ricomiller.com)",
        "Accept-Encoding": "gzip, deflate",
        "Host": "data.sec.gov"
      }
    });
    if (!res.ok) {
      console.log(`Failed to fetch submissions for CIK ${paddedCik}: ${res.statusText}`);
      return [];
    }
    const data = await res.json();
    const recent = data.filings?.recent;
    if (!recent) return [];
    
    const filings: any[] = [];
    for (let i = 0; i < recent.accessionNumber.length; i++) {
      const form = recent.form[i];
      if (form.startsWith("SC 13D") || form.startsWith("SC 13G") || form === "3" || form === "4") {
        filings.push({
          accNo: recent.accessionNumber[i],
          form: recent.form[i],
          filedAt: new Date(recent.filingDate[i]),
          primaryDoc: recent.primaryDocument[i]
        });
      }
    }
    return filings;
  } catch (e) {
    console.error(`Error fetching filings for CIK ${paddedCik}:`, e);
    return [];
  }
}

async function main() {
  // Get all active issuers in our database
  const issuers = await db.issuer.findMany({
    select: { id: true, cik: true, name: true, ticker: true, marketTier: true }
  });

  console.log(`Checking submissions for ${issuers.length} issuers in the database...`);
  let totalIngested = 0;

  for (const issuer of issuers) {
    const filings = await fetchIssuerFilings(issuer.cik);
    console.log(`Found ${filings.length} matching filings (13D, 13G, 3, 4) for ${issuer.name}`);
    
    for (const f of filings) {
      try {
        const existing = await db.filing.findFirst({
          where: { accessionNumber: f.accNo }
        });
        if (existing) {
          continue;
        }

        console.log(`Ingesting ${f.form} filing ${f.accNo} for ${issuer.name}...`);
        
        // Fetch Content & Detect
        const content = await fetchFilingContent(issuer.cik, f.accNo);
        const agedDebt = await detectAgedDebt(content);
        const restricted = await detectRestricted(content);
        const s3a10 = await detect3a10(content);

        // Extract Insider Info
        const extracted = extractInsiderData(content);
        const insiderCik = extracted?.cik || issuer.cik.padStart(10, '0');
        const insiderName = extracted?.name || issuer.name;
        
        // Upsert Insider
        const insider = await db.insider.upsert({
          where: { cik: insiderCik },
          update: { 
            fullName: insiderName,
            updatedAt: new Date()
          },
          create: {
            id: crypto.randomUUID(),
            cik: insiderCik,
            fullName: insiderName,
            updatedAt: new Date(),
          }
        });

        const accNoClean = f.accNo.replace(/-/g, "");
        const landingPageUrl = `https://www.sec.gov/Archives/edgar/data/${issuer.cik}/${accNoClean}/${f.accNo}-index.html`;

        // Create Filing
        await db.filing.create({
          data: {
            id: crypto.randomUUID(),
            accessionNumber: f.accNo,
            formType: (
              f.form === "3" ? "F3" : 
              f.form === "4" ? "F4" : 
              f.form === "S-1" ? "S1" : 
              f.form === "S-1/A" ? "S1A" : 
              f.form.startsWith("SC 13D") ? "SC13D" : 
              f.form.startsWith("SC 13G") ? "SC13G" : 
              "F4"
            ) as any,
            filedAt: f.filedAt,
            score: 50, // default score
            issuerId: issuer.id,
            insiderId: insider.id,
            rawXmlUrl: landingPageUrl,
            rawHtmlUrl: landingPageUrl,
            primaryDocUrl: landingPageUrl,
            hasAgedDebt: agedDebt.detected,
            hasRestricted: restricted.detected,
            has3a10: s3a10.detected,
          },
        });
        totalIngested++;
      } catch (err) {
        console.error(`Error processing filing ${f.accNo}:`, err);
      }
    }
  }

  console.log(`Finished. Ingested ${totalIngested} new filings from targeted SEC submissions.`);
}

main().catch(console.error).finally(() => db.$disconnect());
