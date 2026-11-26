import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

import { fetchFilingContent } from '../lib/edgar/fetchFilings';
import { computeCompositeScore, computeContactScores } from '../lib/edgar/scoreFiling';
import { detectAgedDebt } from '../lib/edgar/detectAgedDebt';
import { detectRestricted } from '../lib/edgar/detectRestricted';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';
import { isAllowedTier, getOtcData, mapToMarketTier } from '../lib/edgar/otc-universe';
import { db } from '../lib/db';
import { XMLParser } from "fast-xml-parser";

const SEC_USER_AGENT = process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com";

interface CompanyFilingsResult {
  companyName: string;
  cik: string;
  entries: any[];
}

async function fetchCompanyFilings(cik: string, type: string): Promise<CompanyFilingsResult> {
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}&type=${encodeURIComponent(type)}&count=100&output=atom`;
  console.log(`Fetching CIK ${cik} filings of type ${type}: ${url}`);
  
  const response = await fetch(url, {
    headers: { 
      "User-Agent": SEC_USER_AGENT,
      "Accept-Encoding": "gzip, deflate",
      "Host": "www.sec.gov"
    }
  });

  if (!response.ok) {
    console.error(`Error fetching SEC data for CIK ${cik}: ${response.statusText}`);
    return { companyName: "", cik, entries: [] };
  }
  
  const xmlData = await response.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const result = parser.parse(xmlData);
  const entries = result.feed?.entry || [];
  const entriesList = Array.isArray(entries) ? entries : [entries];
  
  const companyInfo = result.feed?.["company-info"];
  const companyName = companyInfo?.["conformed-name"] || "";
  const companyCik = companyInfo?.["cik"] || cik;

  return {
    companyName,
    cik: companyCik,
    entries: entriesList
  };
}

function parseCompanyEntryDetails(entry: any, companyName: string, cik: string) {
  const title = typeof entry.title === "string" ? entry.title : entry.title?.["#text"] || "";
  const summary = typeof entry.summary === "string" ? entry.summary : entry.summary?.["#text"] || "";
  const link = typeof entry.link === "string" ? entry.link : entry.link?.["@_href"] || "";

  const typeMatch = title.match(/^([A-Za-z0-9\-\/\s]+?)\s+-/);
  const type = typeMatch ? typeMatch[1].trim() : "4";

  const accNoMatch = summary.match(/Acc No:<\/b> ([\d-]+)/) || summary.match(/Accession Number:\s*([\d-]+)/i);
  const accNo = accNoMatch ? accNoMatch[1] : entry.id?.split("=").pop() || "";

  const accNoClean = accNo.replace(/-/g, "");
  const landingPageUrl = `https://www.sec.gov/Archives/edgar/data/${cik}/${accNoClean}/${accNo}-index.html`;

  return {
    type,
    companyName,
    cik,
    accNo,
    link: landingPageUrl,
    rawXmlUrl: landingPageUrl,
    landingPageUrl,
    filedAt: new Date(entry.updated),
  };
}

async function main() {
  console.log("🚀 Starting Watchlist Companies Historical Backfill...");

  // Load all unique live CIKs from the outreach_seed_watchlist table
  const seeds = await db.$queryRaw`
    SELECT DISTINCT issuer_cik 
    FROM outreach_seed_watchlist 
    WHERE live_enabled = true AND issuer_cik IS NOT NULL
  ` as { issuer_cik: string }[];

  const ciks = seeds.map(s => s.issuer_cik.padStart(10, '0'));
  console.log(`Found ${ciks.length} unique CIKs on the live watchlist:`, ciks);

  let totalProcessed = 0;

  for (const cik of ciks) {
    console.log(`\n--------------------------------------------`);
    console.log(`Processing CIK: ${cik}`);
    console.log(`--------------------------------------------`);

    // Fetch both Form 4 and Form 144 filings for this company
    const formTypes = ["4", "144"];
    
    for (const formType of formTypes) {
      try {
        const { companyName, entries } = await fetchCompanyFilings(cik, formType);
        if (entries.length === 0) continue;

        const parsedEntries = entries
          .map((entry) => parseCompanyEntryDetails(entry, companyName, cik))
          .filter((e: any) => e !== null);

        console.log(`Found ${parsedEntries.length} filings of type ${formType} for ${companyName} (${cik})`);

        for (const filing of parsedEntries) {
          const otcData = getOtcData(filing.cik, filing.companyName);
          const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";

          const exists = await db.filing.findFirst({ where: { accessionNumber: filing.accNo } });
          if (exists) {
            continue;
          }

          console.log(` + Ingesting: Form ${formType} for ${filing.companyName} (${filing.accNo})`);
          
          try {
            const content = await fetchFilingContent(filing.cik, filing.accNo);

            // 1. Upsert Issuer
            const issuerId = crypto.randomUUID();
            const issuer = await db.issuer.upsert({
              where: { cik: filing.cik },
              update: { 
                name: filing.companyName,
                marketTier: marketTier,
                updatedAt: new Date()
              },
              create: {
                id: issuerId,
                cik: filing.cik,
                name: filing.companyName,
                ticker: otcData?.ticker || "",
                marketTier: marketTier,
                updatedAt: new Date(),
              },
            });

            // Sync to plural issuers
            let targetIssuer;
            try {
              targetIssuer = await db.issuers.upsert({
                where: { cik: filing.cik },
                update: { 
                  issuer_name: filing.companyName,
                  market_tier: marketTier,
                  updated_at: new Date()
                },
                create: {
                  id: crypto.randomUUID(),
                  cik: filing.cik,
                  issuer_name: filing.companyName,
                  ticker: otcData?.ticker || "",
                  market_tier: marketTier,
                  updated_at: new Date()
                }
              });
            } catch (e) {
              console.error("Failed to sync issuers:", e);
            }

            const agedDebt = await detectAgedDebt(content);
            const restricted = await detectRestricted(content);
            const s3a10 = await detect3a10(content);

            // 3. Extract Insider Info
            const extracted = extractInsiderData(content);
            const insiderCik = extracted?.cik || filing.cik.padStart(10, '0');
            const insiderName = extracted?.name || filing.companyName;
            const phone = extracted?.phone || null;

            const score = computeCompositeScore({
              hasAgedDebt: agedDebt.detected,
              hasRestricted: restricted.detected,
              has3a10: s3a10.detected,
              adv30: 0,
              marketTier: issuer.marketTier,
              isOfficerOrDirector: true,
              isTenPctOwner: false,
              filedAt: filing.filedAt,
            });

            // 4. Upsert Insider
            const insider = await db.insider.upsert({
              where: { cik: insiderCik },
              update: { 
                fullName: insiderName,
                phone: phone || undefined,
                address1: extracted?.address1 || undefined,
                address2: extracted?.address2 || undefined,
                city: extracted?.city || undefined,
                state: extracted?.state || undefined,
                zip: extracted?.zip || undefined,
                country: extracted?.country || undefined,
                updatedAt: new Date()
              },
              create: {
                id: crypto.randomUUID(),
                cik: insiderCik,
                fullName: insiderName,
                phone: phone,
                address1: extracted?.address1,
                address2: extracted?.address2,
                city: extracted?.city,
                state: extracted?.state,
                zip: extracted?.zip,
                country: extracted?.country,
                updatedAt: new Date(),
              }
            });

            // Sync to contacts
            if (targetIssuer) {
              try {
                const existingContact = await db.contacts.findFirst({
                  where: { issuer_id: targetIssuer.id, contact_name: insiderName }
                });

                const contactScores = computeContactScores({
                  hasAgedDebt: agedDebt.detected,
                  hasRestricted: restricted.detected,
                  has3a10: s3a10.detected,
                  adv30: 0,
                  marketTier: issuer.marketTier,
                  isOfficerOrDirector: extracted?.isDirector || extracted?.isOfficer || true,
                  isTenPctOwner: extracted?.isTenPercentOwner || false,
                  filedAt: filing.filedAt,
                  hasPhone: !!phone,
                  hasEmail: false,
                  hasAddress: !!(extracted?.address1 || extracted?.city),
                });

                if (existingContact) {
                  await db.contacts.update({
                    where: { id: existingContact.id },
                    data: { 
                      phone: phone || undefined,
                      address1: extracted?.address1 || undefined,
                      address2: extracted?.address2 || undefined,
                      city: extracted?.city || undefined,
                      state: extracted?.state || undefined,
                      zip: extracted?.zip || undefined,
                      country: extracted?.country || undefined,
                      ...contactScores,
                      updated_at: new Date()
                    }
                  });
                } else {
                  await db.contacts.create({
                    data: {
                      id: crypto.randomUUID(),
                      issuer_id: targetIssuer.id,
                      contact_name: insiderName,
                      phone: phone,
                      contact_type: "insider",
                      address1: extracted?.address1,
                      address2: extracted?.address2,
                      city: extracted?.city,
                      state: extracted?.state,
                      zip: extracted?.zip,
                      country: extracted?.country,
                      ...contactScores,
                      updated_at: new Date()
                    }
                  });
                }
              } catch (e) {
                console.error("Failed to sync contacts:", e);
              }
            }

            await db.filing.create({
              data: {
                id: crypto.randomUUID(),
                accessionNumber: filing.accNo,
                formType: (formType === "4" ? "F4" : "OTHER") as any,
                filedAt: filing.filedAt,
                score: score,
                issuerId: issuer.id,
                insiderId: insider.id,
                rawXmlUrl: filing.link,
                primaryDocUrl: filing.link,
                hasAgedDebt: agedDebt.detected,
                hasRestricted: restricted.detected,
                has3a10: s3a10.detected,
              }
            });
            
            totalProcessed++;
            await new Promise(r => setTimeout(r, 200)); // Be respectful of SEC API rate limit
          } catch (e) {
            console.error(`Error processing ${filing.accNo}:`, e);
          }
        }
      } catch (err: any) {
        console.error(`Failed to process form ${formType} for CIK ${cik}:`, err.message);
      }
    }
  }

  console.log(`\n✅ Watchlist backfill complete. Processed ${totalProcessed} total new filings.`);
  process.exit(0);
}

main().catch((e) => {
  console.error("❌ Backfill failed:", e.message);
  process.exit(1);
});
