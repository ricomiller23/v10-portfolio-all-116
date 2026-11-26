import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from '../lib/edgar/fetchFilings';
import { computeCompositeScore, computeContactScores } from '../lib/edgar/scoreFiling';
import { detectAgedDebt } from '../lib/edgar/detectAgedDebt';
import { detectRestricted } from '../lib/edgar/detectRestricted';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';
import { isAllowedTier, getOtcData, mapToMarketTier } from '../lib/edgar/otc-universe';
import { db } from '../lib/db';
import { XMLParser } from "fast-xml-parser";

const SEC_USER_AGENT = process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com";

async function fetchTargetedFilings(type: string, start: number) {
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=${encodeURIComponent(type)}&start=${start}&count=100&output=atom`;
  console.log(`Fetching ${type} (start=${start}): ${url}`);
  
  const response = await fetch(url, {
    headers: { 
      "User-Agent": SEC_USER_AGENT,
      "Accept-Encoding": "gzip, deflate",
      "Host": "www.sec.gov"
    }
  });

  if (!response.ok) return [];
  
  const xmlData = await response.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const result = parser.parse(xmlData);
  const entries = result.feed?.entry || [];
  return Array.isArray(entries) ? entries : [entries];
}

async function main() {
  const THIRTY_DAYS_AGO = new Date();
  THIRTY_DAYS_AGO.setDate(THIRTY_DAYS_AGO.getDate() - 30);

  console.log("🚀 Starting Form 144 Historical Backfill (30-day lookback)...");
  let totalProcessed = 0;

  // Let's scrape the first 10 pages (up to 1000 filings) of the Form 144 feed
  for (let page = 0; page < 10; page++) {
    const start = page * 100;
    const entries = await fetchTargetedFilings("144", start);
    if (entries.length === 0) break;

    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e: any) => e !== null);

    let foundOld = false;
    for (const filing of parsedEntries) {
      if (new Date(filing.filedAt) < THIRTY_DAYS_AGO) {
        foundOld = true;
        continue; 
      }

      if (!isAllowedTier(filing.cik, filing.companyName)) {
        continue; // Skip non-OTC
      }

      const exists = await db.filing.findFirst({ where: { accessionNumber: filing.accNo } });
      if (exists) continue;

      console.log(` + Ingesting: Form 144 for ${filing.companyName} (${filing.accNo})`);
      
      try {
        const content = await fetchFilingContent(filing.cik, filing.accNo);
        const otcData = getOtcData(filing.cik, filing.companyName);
        const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";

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
            formType: "F4" as any, // F4 stands in for most generic transactions or 144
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
    
    if (foundOld) {
      console.log("Found filings older than 30 days. Stopping.");
      break;
    }
  }

  console.log(`\n✅ Form 144 Backfill complete. Processed ${totalProcessed} total new filings.`);
  process.exit(0);
}

main().catch((e) => {
  console.error("❌ Backfill failed:", e.message);
  process.exit(1);
});
