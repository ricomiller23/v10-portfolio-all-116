import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from '../lib/edgar/fetchFilings';
import { computeCompositeScore } from '../lib/edgar/scoreFiling';
import { detectAgedDebt } from '../lib/edgar/detectAgedDebt';
import { detectRestricted } from '../lib/edgar/detectRestricted';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { db } from '../lib/db';
import { XMLParser } from "fast-xml-parser";
import { Pool } from 'pg';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';

async function testConnection() {
  console.log("Testing DB connection...");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const client = await pool.connect();
    console.log("✅ DB Connected via pg Pool");
    client.release();
  } catch (err: any) {
    console.error("❌ DB Connection failed:", err.message);
    process.exit(1);
  }
}

import { isAllowedTier, getOtcData, mapToMarketTier } from '../lib/edgar/otc-universe';

const SEC_USER_AGENT = process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com";

async function fetchTargetedFilings(type: string, start: number) {
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=${encodeURIComponent(type)}&start=${start}&count=100&output=atom`;
  console.log(`Fetching ${type}: ${url}`);
  
  const response = await fetch(url, {
    headers: { "User-Agent": SEC_USER_AGENT }
  });

  if (!response.ok) return [];
  
  const xmlData = await response.text();
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const result = parser.parse(xmlData);
  const entries = result.feed?.entry || [];
  return Array.isArray(entries) ? entries : [entries];
}

async function backfill() {
  await testConnection();
  const targetTypes = ["", "3", "4", "S-1", "SC 13D", "SC 13G", "144"];
  const LOOKBACK_DATE = new Date();
  LOOKBACK_DATE.setDate(LOOKBACK_DATE.getDate() - 90);

  console.log("🚀 Starting Targeted Historical Backfill (90-day lookback)...");
  let totalProcessed = 0;

  for (const targetType of targetTypes) {
    console.log(`\n=== Processing Type: ${targetType || "All (General Feed)"} ===`);
    
    for (let page = 0; page < 20; page++) {
      const start = page * 100;
      const entries = await fetchTargetedFilings(targetType, start);
      if (entries.length === 0) break;
 
      const parsedEntries = entries
        .map(parseEntryDetails)
        .filter((e: any) => e !== null);
 
      let foundOld = false;
      for (const filing of parsedEntries) {
        if (new Date(filing.filedAt) < LOOKBACK_DATE) {
          foundOld = true;
          continue; 
        }

        if (!isAllowedTier(filing.cik, filing.companyName)) {
          // Skip non-OTC
          continue;
        }

        const type = filing.type.toUpperCase();
        const isTarget = type === "3" || type === "4" || type === "S-1" || type === "S-1/A" || 
                         type.includes("13D") || type.includes("13G") || type === "144";

        if (!isTarget) continue;

        const exists = await db.filing.findUnique({ where: { accessionNumber: filing.accNo } });
        if (exists) continue;

        console.log(` + Ingesting: ${filing.type} for ${filing.companyName} (${filing.accNo})`);
        
        try {
          const content = await fetchFilingContent(filing.cik, filing.accNo);
          const otcData = getOtcData(filing.cik, filing.companyName);
          const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";

          const extracted = extractInsiderData(content);
          const insiderCik = extracted?.cik || filing.cik.padStart(10, '0');
          const insiderName = extracted?.name || filing.companyName;

          const issuer = await db.issuer.upsert({
            where: { cik: filing.cik },
            update: { 
              name: filing.companyName,
              marketTier: marketTier,
              updatedAt: new Date()
            },
            create: { 
              id: crypto.randomUUID(),
              cik: filing.cik, 
              name: filing.companyName, 
              ticker: otcData?.ticker || "", 
              marketTier: marketTier,
              updatedAt: new Date()
            }
          });

          const phoneMatch = content.match(/<rptOwnerPhone>(.*?)<\/rptOwnerPhone>/i) || content.match(/BUSINESS PHONE:\s+([\d\s.()-]{7,20})/i);

          const agedDebt = await detectAgedDebt(content);
          const restricted = await detectRestricted(content);
          const s3a10 = await detect3a10(content);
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

          const insider = await db.insider.upsert({
            where: { cik: insiderCik },
            update: { 
              fullName: insiderName,
              phone: phoneMatch?.[1] || undefined,
              updatedAt: new Date()
            },
            create: { 
              id: crypto.randomUUID(),
              cik: insiderCik, 
              fullName: insiderName, 
              phone: phoneMatch?.[1] || null,
              updatedAt: new Date()
            }
          });

          // Create the link between insider and issuer
          await db.insiderIssuerLink.upsert({
            where: { 
              insiderId_issuerId: {
                insiderId: insider.id,
                issuerId: issuer.id
              }
            },
            update: { 
              lastSeen: filing.filedAt,
              officerTitle: content.match(/<officerTitle>(.*?)<\/officerTitle>/i)?.[1] || undefined
            },
            create: {
              id: crypto.randomUUID(),
              insiderId: insider.id,
              issuerId: issuer.id,
              firstSeen: filing.filedAt,
              lastSeen: filing.filedAt,
              officerTitle: content.match(/<officerTitle>(.*?)<\/officerTitle>/i)?.[1],
              isOfficer: content.includes("<isOfficer>1</isOfficer>") || content.includes("<isOfficer>true</isOfficer>"),
              isDirector: content.includes("<isDirector>1</isDirector>") || content.includes("<isDirector>true</isDirector>"),
              isTenPctOwn: content.includes("<isTenPercentOwner>1</isTenPercentOwner>") || content.includes("<isTenPercentOwner>true</isTenPercentOwner>"),
            }
          });

          await db.filing.create({
            data: {
              id: crypto.randomUUID(),
              accessionNumber: filing.accNo,
              formType: (
                type === "3" ? "F3" : 
                type === "4" ? "F4" : 
                type === "S-1" ? "S1" : 
                type === "S-1/A" ? "S1A" : 
                type.includes("13D") ? "SC13D" : 
                type.includes("13G") ? "SC13G" : 
                "F4"
              ) as any,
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
        } catch (e) {
          console.error(`Error processing ${filing.accNo}:`, e);
        }
      }
      
      if (foundOld) break;
      await new Promise(r => setTimeout(r, 500));
    }
  }

  console.log(`\n✅ Backfill complete. Processed ${totalProcessed} total new filings.`);
  process.exit(0);
}

backfill();
