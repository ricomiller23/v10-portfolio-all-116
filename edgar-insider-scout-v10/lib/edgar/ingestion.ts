import { db } from "@/lib/db";
import { fetchLatestFilings, fetchFilingContent, parseEntryDetails } from "./fetchFilings";
import { computeCompositeScore, computeContactScores } from "./scoreFiling";
import { detectAgedDebt } from "./detectAgedDebt";
import { detectRestricted } from "./detectRestricted";
import { detect3a10 } from "./detect3a10";
import { extractInsiderData } from "./extractInsiderData";
import { isAllowedTier, getOtcData, mapToMarketTier } from "./otc-universe";
import { saveToCloudStore, FallbackFiling } from "./liveFallback";
import { getReadableFilingUrl } from "./urls";

export async function runDailyPoll() {
  console.log("[runDailyPoll] Starting direct multi-feed poll...");
  try {
    // 1. Fetch from multiple feeds to ensure coverage
    const [general, f3, f4, f13d, f13g, f144, f8k] = await Promise.all([
      fetchLatestFilings(""),
      fetchLatestFilings("3"),
      fetchLatestFilings("4"),
      fetchLatestFilings("SC 13D"),
      fetchLatestFilings("SC 13G"),
      fetchLatestFilings("144"),
      fetchLatestFilings("8-K")
    ]);

    // Combine and deduplicate by ID
    const allEntriesMap = new Map();
    [...general, ...f3, ...f4, ...f13d, ...f13g, ...f144, ...f8k].forEach(e => {
      const id = typeof e.id === "string" ? e.id : e.id?.["#text"] || "";
      if (id) allEntriesMap.set(id, e);
    });
    const entries = Array.from(allEntriesMap.values());

    console.log(`[runDailyPoll] Fetched ${entries.length} unique entries from combined feeds`);
    
    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e): e is unknown => e !== null && (
        e.type === "3" || 
        e.type === "4" || 
        e.type === "3/A" || 
        e.type === "4/A" || 
        e.type === "144" ||
        e.type === "S-1" || 
        e.type === "S-1/A" || 
        e.type === "8-K" ||
        e.type === "DEF 14A" ||
        e.type === "1-U" ||
        e.type.startsWith("SC 13D") || 
        e.type.startsWith("SC 13G")
      ))
      .filter(e => {
        const allowed = isAllowedTier(e.cik, e.companyName);
        if (!allowed) console.log(`[runDailyPoll] Skipping non-OTC company: ${e.companyName} (${e.cik})`);
        return allowed;
      });

    console.log(`[runDailyPoll] Parsed ${parsedEntries.length} valid OTC entries`);
    
    let processed = 0;
    const errors: string[] = [];
    const fallbackList: FallbackFiling[] = [];

    for (const filing of parsedEntries) {
      try {
        const otcData = getOtcData(filing.cik, filing.companyName);
        const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";

        // 2. Fetch Content & Detect
        let content = "";
        try {
          content = await fetchFilingContent(filing.cik, filing.accNo);
        } catch (cErr) {
          console.warn(`[runDailyPoll] Could not fetch content for ${filing.accNo}:`, cErr);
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
          marketTier: marketTier,
          isOfficerOrDirector: true,
          isTenPctOwner: false,
          filedAt: filing.filedAt,
        });

        // Add to resilient Cloud/Local fallback list
        fallbackList.push({
          id: filing.accNo,
          accessionNumber: filing.accNo,
          formType: filing.type,
          filedAt: filing.filedAt instanceof Date ? filing.filedAt.toISOString() : String(filing.filedAt),
          score,
          hasAgedDebt: agedDebt.detected,
          hasRestricted: restricted.detected,
          has3a10: s3a10.detected,
          primaryDocUrl: getReadableFilingUrl({ accessionNumber: filing.accNo, cik: filing.cik, formType: filing.type }),
          rawHtmlUrl: getReadableFilingUrl({ accessionNumber: filing.accNo, cik: filing.cik, formType: "INDEX" }),
          Issuer: {
            id: `iss_${filing.cik}`,
            cik: filing.cik,
            name: filing.companyName,
            ticker: otcData?.ticker || "OTC",
            marketTier,
          },
          Insider: {
            id: `ins_${insiderCik}`,
            cik: insiderCik,
            fullName: insiderName,
            city: extracted?.city || "",
            state: extracted?.state || "",
            phone: phone || null,
          },
          Transaction: [],
          RestrictedShareLot: [],
          AgedDebt: [],
        });

        processed++;

        // Attempt DB writes if database is operational
        try {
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

          await db.filing.upsert({
            where: { accessionNumber: filing.accNo },
            update: {},
            create: {
              id: crypto.randomUUID(),
              accessionNumber: filing.accNo,
              formType: (
                filing.type === "3" ? "F3" : 
                filing.type === "4" ? "F4" : 
                filing.type === "S-1" ? "S1" : 
                filing.type === "S-1/A" ? "S1A" : 
                filing.type.startsWith("SC 13D") ? "SC13D" : 
                filing.type.startsWith("SC 13G") ? "SC13G" : 
                "OTHER"
              ) as unknown,
              filedAt: filing.filedAt,
              score: score,
              issuerId: issuer.id,
              insiderId: insider.id,
              rawXmlUrl: filing.link,
              rawHtmlUrl: filing.link,
              primaryDocUrl: filing.link,
              hasAgedDebt: agedDebt.detected,
              hasRestricted: restricted.detected,
              has3a10: s3a10.detected,
            },
          });
        } catch (dbErr: any) {
          // Soft notice: filing is already secured in fallbackList
          console.warn(`[runDailyPoll] DB write skipped for ${filing.accNo}:`, dbErr.message);
        }
      } catch (err: any) {
        console.error(`[runDailyPoll] Failed to process filing ${filing.accNo}:`, err);
        errors.push(`${filing.accNo}: ${err.message || String(err)}`);
      }
    }

    // Persist all parsed filings to Cloud Gist & Local Cache
    if (fallbackList.length > 0) {
      try {
        await saveToCloudStore(fallbackList);
        console.log(`[runDailyPoll] Successfully backed up ${fallbackList.length} filings to resilient cloud store`);
      } catch (saveErr) {
        console.error("[runDailyPoll] Cloud store save error:", saveErr);
      }
    }
    
    return { 
      success: true, 
      count: parsedEntries.length, 
      processed, 
      fallbackSaved: fallbackList.length,
      errors: errors.length > 0 ? errors : undefined,
      debug: entries[0] ? {
        title: typeof entries[0].title === 'string' ? entries[0].title : entries[0].title?.['#text'],
        updated: entries[0].updated,
        summary: typeof entries[0].summary === 'string' ? entries[0].summary : entries[0].summary?.['#text'],
      } : "No entries found"
    };
  } catch (error) {
    console.error("[runDailyPoll] Error:", error);
    throw error;
  }
}
