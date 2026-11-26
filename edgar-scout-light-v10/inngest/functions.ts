import { inngest } from "./client";
import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from "@/lib/edgar/fetchFilings";
import { db } from "@/lib/db";
import { computeCompositeScore, computeContactScores } from "@/lib/edgar/scoreFiling";
import { isGenericEmail } from "@/lib/email-validator";
import { detectAgedDebt } from "@/lib/edgar/detectAgedDebt";
import { detectRestricted } from "@/lib/edgar/detectRestricted";
import { detect3a10 } from "@/lib/edgar/detect3a10";
import { extractInsiderData } from "@/lib/edgar/extractInsiderData";
import { compute30DayAdv } from "@/lib/edgar/computeAdv";
import { lookupTickerByCik } from "@/lib/edgar/tickerLookup";
import { processForm144Filing } from "@/lib/edgar/processForm144Filing";

import { isAllowedTier, getOtcData, mapToMarketTier } from "@/lib/edgar/otc-universe";

/**
 * 1. Process Daily Filings
 * Runs on cron or manual trigger to poll SEC RSS
 */
export const processDailyFilings = inngest.createFunction(
  { id: "process-daily-filings", name: "Process Daily Filings", triggers: [{ event: "edgar/daily.poll" }] },
  async ({ step }) => {
    const entries = await step.run("fetch-sec-rss", async () => {
      const [general, f3, f4, f13d, f13g, f144, f8k] = await Promise.all([
        fetchLatestFilings(""),
        fetchLatestFilings("3"),
        fetchLatestFilings("4"),
        fetchLatestFilings("SC 13D"),
        fetchLatestFilings("SC 13G"),
        fetchLatestFilings("144"),
        fetchLatestFilings("8-K")
      ]);
      const all = [...general, ...f3, ...f4, ...f13d, ...f13g, ...f144, ...f8k];
      const seen = new Set();
      const unique = all.filter(e => {
        const id = typeof e.id === "string" ? e.id : e.id?.["#text"] || "";
        if (!id || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      console.log(`[processDailyFilings] Fetched ${unique.length} unique entries from SEC RSS (all feeds)`);
      return unique;
    });

    const parsedEntries = entries
      .map(parseEntryDetails)
      .filter((e) => e !== null && (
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
        if (!allowed) console.log(`[processDailyFilings] Skipping non-OTC company: ${e.companyName} (${e.cik})`);
        return allowed;
      });

    console.log(`[processDailyFilings] Parsed ${parsedEntries.length} valid OTC filings after filtering`);

    if (parsedEntries.length === 0 && entries.length > 0) {
      console.log("[processDailyFilings] Sample types found in feed:", entries.slice(0, 5).map(e => e.title?.split(' - ')[0]));
    }

    const events = parsedEntries.map((filing) => ({
      name: "edgar/filing.new",
      data: { filing },
    }));

    if (events.length > 0) {
      await step.sendEvent("trigger-filing-processing", events);
      console.log(`[processDailyFilings] Sent ${events.length} events for processing`);
    }

    return { count: parsedEntries.length };
  }
);

/**
 * 2. Handle New Filing
 * Ingests, scores, and flags a single filing
 */
export const handleNewFiling = inngest.createFunction(
  { id: "handle-new-filing", name: "Handle New Filing", triggers: [{ event: "edgar/filing.new" }] },
  async ({ event, step }) => {
    const { filing } = event.data;

    // 0. Final safety check on tier
    if (!isAllowedTier(filing.cik, filing.companyName)) {
      console.log(`[handleNewFiling] Skipping non-OTC filing for ${filing.cik}`);
      return { skipped: true };
    }

    // 1. Get or create issuer (Subject Company)
    const issuer = await step.run("upsert-issuer", async () => {
      const otcData = getOtcData(filing.cik, filing.companyName);
      const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";
      const ticker = otcData?.ticker || await lookupTickerByCik(filing.cik);

      const data = await db.issuer.upsert({
        where: { cik: filing.cik },
        update: { 
          name: filing.companyName,
          ticker: ticker || undefined,
          marketTier: marketTier
        },
        create: {
          cik: filing.cik,
          name: filing.companyName,
          ticker: ticker || "",
          marketTier: marketTier,
        },
      });

      // SYNC to plural 'issuers' table for CRM logic
      let targetIssuer;
      try {
        targetIssuer = await db.issuers.upsert({
          where: { cik: filing.cik },
          update: { 
            issuer_name: filing.companyName,
            ticker: ticker || undefined,
            market_tier: marketTier
          },
          create: {
            cik: filing.cik,
            issuer_name: filing.companyName,
            ticker: ticker || "",
            market_tier: marketTier,
          }
        });
      } catch (e) {
        console.error("Failed to sync to plural issuers table:", e);
      }

      return { ...data, uuid: targetIssuer?.id };
    });

    // 2. Fetch real content and detect signals
    const content = await step.run("fetch-filing-text", async () => {
      return await fetchFilingContent(filing.cik, filing.accNo);
    });

    // 2c. If it's Form 144, run the Form 144 parser
    const form144Metrics = await step.run("parse-form-144-metrics", async () => {
      if (filing.type === "144") {
        return await processForm144Filing(content, issuer.ticker);
      }
      return null;
    });

    // 2b. Multi-Stage Forensic Extraction (CIK, Name, Phone, Address)
    const insiderInfo = await step.run("extract-insider-info", async () => {
      if (filing.type === "144" && form144Metrics?.insiderName) {
        return {
          cik: filing.cik,
          name: form144Metrics.insiderName,
          firstName: form144Metrics.insiderFirstName,
          lastName: form144Metrics.insiderLastName,
          phone: null,
          address1: null,
          address2: null,
          city: null,
          state: null,
          zip: null,
          country: null,
          isDirector: true,
          isOfficer: false,
          isTenPercentOwner: false,
        };
      }
      const extracted = extractInsiderData(content);
      if (extracted) return {
        ...extracted,
        firstName: null,
        lastName: null
      };

      // Fallback to basic extraction if utility fails
      return {
        cik: filing.cik,
        name: filing.companyName,
        firstName: null,
        lastName: null,
        phone: null,
        address1: null,
        address2: null,
        city: null,
        state: null,
        zip: null,
        country: null,
        isDirector: true,
        isOfficer: false,
        isTenPercentOwner: false,
      };
    });

    const agedDebt = await step.run("detect-aged-debt", async () => {
      if (filing.type === "144") return { detected: false, hits: [] };
      return await detectAgedDebt(content);
    });
    const restricted = await step.run("detect-restricted", async () => {
      if (filing.type === "144") return { detected: true, lots: [] };
      return await detectRestricted(content);
    });
    const s3a10 = await step.run("detect-3a10", async () => {
      if (filing.type === "144") return { detected: false, hits: [] };
      return await detect3a10(content);
    });

    // 3. Score the filing
    const score = await step.run("calculate-score", async () => {
      if (filing.type === "144") return 90;
      return computeCompositeScore({
        hasAgedDebt: agedDebt.detected,
        hasRestricted: restricted.detected,
        has3a10: s3a10.detected,
        adv30: Number(issuer.avgDailyVolume || 0),
        marketTier: issuer.marketTier,
        isOfficerOrDirector: true,
        isTenPctOwner: false,
        filedAt: filing.filedAt,
      });
    });

    // 4. Save to DB
    const savedFiling = await step.run("save-filing", async () => {
      const insider = await db.insider.upsert({
        where: { cik: insiderInfo.cik },
        update: { 
          fullName: insiderInfo.name,
          firstName: insiderInfo.firstName || undefined,
          lastName: insiderInfo.lastName || undefined,
          phone: insiderInfo.phone || undefined,
          address1: insiderInfo.address1 || undefined,
          address2: insiderInfo.address2 || undefined,
          city: insiderInfo.city || undefined,
          state: insiderInfo.state || undefined,
          zip: insiderInfo.zip || undefined,
          country: insiderInfo.country || undefined,
        },
        create: {
          cik: insiderInfo.cik,
          fullName: insiderInfo.name,
          firstName: insiderInfo.firstName || null,
          lastName: insiderInfo.lastName || null,
          phone: insiderInfo.phone,
          address1: insiderInfo.address1,
          address2: insiderInfo.address2,
          city: insiderInfo.city,
          state: insiderInfo.state,
          zip: insiderInfo.zip,
          country: insiderInfo.country,
        }
      });

      // SYNC to plural 'contacts' table for CRM logic
      if (issuer.uuid) {
        try {
          // Find existing contact by name and issuer
          const existingContact = await db.contacts.findFirst({
            where: { 
              issuer_id: issuer.uuid,
              contact_name: insiderInfo.name 
            }
          });

          const cleanEmail = insider.email && !isGenericEmail(insider.email) ? insider.email : null;

          const contactScores = computeContactScores({
            hasAgedDebt: agedDebt.detected,
            hasRestricted: restricted.detected,
            has3a10: s3a10.detected,
            adv30: Number(issuer.avgDailyVolume || 0),
            marketTier: issuer.marketTier,
            isOfficerOrDirector: insiderInfo.isDirector || insiderInfo.isOfficer || true,
            isTenPctOwner: insiderInfo.isTenPercentOwner || false,
            filedAt: filing.filedAt,
            hasPhone: !!insiderInfo.phone,
            hasEmail: !!cleanEmail,
            hasAddress: !!(insiderInfo.address1 || insiderInfo.city),
          });

          if (existingContact) {
            await db.contacts.update({
              where: { id: existingContact.id },
              data: {
                phone: insiderInfo.phone || undefined,
                email: cleanEmail || undefined,
                address1: insiderInfo.address1 || undefined,
                address2: insiderInfo.address2 || undefined,
                city: insiderInfo.city || undefined,
                state: insiderInfo.state || undefined,
                zip: insiderInfo.zip || undefined,
                country: insiderInfo.country || undefined,
                ...contactScores,
                updated_at: new Date()
              }
            });
          } else {
            await db.contacts.create({
              data: {
                issuer_id: issuer.uuid,
                contact_name: insiderInfo.name,
                phone: insiderInfo.phone,
                email: cleanEmail,
                contact_type: "insider",
                address1: insiderInfo.address1,
                address2: insiderInfo.address2,
                city: insiderInfo.city,
                state: insiderInfo.state,
                zip: insiderInfo.zip,
                country: insiderInfo.country,
                ...contactScores,
                updated_at: new Date()
              }
            });
          }
        } catch (e) {
          console.error("Failed to sync to plural contacts table:", e);
        }
      }

      const newFiling = await db.filing.create({
        include: { issuer: true, insider: true },
        data: {
          accessionNumber: filing.accNo,
          formType: (
            filing.type === "3" ? "F3" : 
            filing.type === "4" ? "F4" : 
            filing.type === "144" ? "FORM_144" : 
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
          rawXmlUrl: filing.rawXmlUrl,
          primaryDocUrl: filing.link,
          rawHtmlUrl: filing.landingPageUrl,
          hasAgedDebt: agedDebt.detected,
          hasRestricted: restricted.detected,
          has3a10: s3a10.detected,
          sharesToBeSold: form144Metrics?.sharesToBeSold || null,
          aggregateMarketValue: form144Metrics?.aggregateMarketValue || null,
          positionToAdvRatio: form144Metrics?.positionToAdvRatio || null,
          agedDebts: agedDebt.detected ? {
            create: agedDebt.hits.map((h: any) => ({
              issuerId: issuer.id,
              source: "footnote",
              principalUsd: h.principal,
              ageDays: h.ageDays,
              rationale: h.rationale,
              originationDate: h.originationDate,
            }))
          } : undefined,
          restrictedLots: restricted.detected ? {
            create: restricted.lots.map((l: any) => ({
              issuerId: issuer.id,
              insiderId: insider.id,
              shares: l.shares,
              rule: l.rule,
              status: l.status,
              rationale: l.rationale,
              originationDate: l.originationDate,
            }))
          } : undefined,
        },
      });

      // Sync 3(a)(10) specific filings
      if (s3a10.detected) {
        try {
          const existing3a10 = await db.filings_3a10.findFirst({
            where: { filing_id: filing.accNo }
          });
          if (!existing3a10) {
            const details = extract3a10Details(content);
            const contactsList: any[] = [];
            if (insiderInfo?.name) {
              contactsList.push({
                name: insiderInfo.name,
                title: insiderInfo.isDirector ? "Director" : insiderInfo.isOfficer ? "Officer" : "Insider",
                email: insiderInfo.email || "",
                phone: insiderInfo.phone || "",
                source: "filing"
              });
            }
            await db.filings_3a10.create({
              data: {
                filing_id: filing.accNo,
                cik: filing.cik,
                company_name: filing.companyName,
                ticker: issuer.ticker || "",
                filing_date: filing.filedAt,
                filing_type: filing.type === "8-K" ? "8k_notice" : "3a10_exemption",
                transaction_type: details.transactionType,
                securities_being_exchanged: details.securityType === "Common_Stock" ? "Common Stock" : details.securityType,
                value_of_securities: details.valueOfSecurities,
                number_of_shares: details.numberOfShares,
                court_approval: details.courtApproval,
                court_approval_date: details.courtApproval ? filing.filedAt : null,
                security_type: details.securityType,
                source_url: filing.link,
                extracted_text: s3a10.hits.join("; "),
                extracted_by: "automated",
                confidence_score: 95,
                is_new: true,
                is_reviewed: false,
                is_relevant: true,
                relevance_score: score,
                identified_contacts: contactsList,
                outreach_status: "not_contacted"
              }
            });
          }
        } catch (err) {
          console.error("Failed to sync 3a10 filing in save-filing step:", err);
        }
      }

      return newFiling;
    });

    // 5. Notify if High Score (V2)
    if (score >= 80) {
      await step.run("send-notifications", async () => {
        const { sendHighPriorityAlert } = await import("@/lib/notifications/webhooks");
        await sendHighPriorityAlert(savedFiling);
      });
    }

    return { score };
  }
);

/**
 * 3. Refresh Issuer Volume
 * Updates ADV for active issuers using market data API
 */
export const refreshIssuerVolume = inngest.createFunction(
  { id: "refresh-issuer-volume", name: "Refresh Issuer Volume", triggers: [{ event: "issuer/volume.refresh" }] },
  async ({ step }) => {
    const issuers = await step.run("get-active-issuers", async () => {
      return await db.issuer.findMany({ take: 50 });
    });

    for (const issuer of issuers) {
      await step.run(`update-volume-${issuer.cik}`, async () => {
        const adv = await compute30DayAdv(issuer.ticker || "");
        await db.issuer.update({
          where: { id: issuer.id },
          data: { avgDailyVolume: adv },
        });
      });
    }
  }
);

/**
 * 4. Update OTC Universe
 * Syncs the list of OTC symbols
 */
export const updateOtcUniverse = inngest.createFunction(
  { id: "update-otc-universe", name: "Update OTC Universe", triggers: [{ event: "otc/universe.sync" }] },
  async ({ step }) => {
    // Mocking syncing with an external CSV or API
    await step.run("sync-otc-list", async () => {
      console.log("Syncing OTC Universe...");
    });
  }
);

function extract3a10Details(text: string) {
  let transactionType = "debt_settlement";
  if (text.match(/merger|acquisition/i)) {
    transactionType = "merger_consideration";
  } else if (text.match(/exchange/i)) {
    transactionType = "stock_exchange";
  }

  let valueOfSecurities = 0;
  const valueMatch = text.match(/\$\s*([0-9,]+(\.[0-9]{2})?)/);
  if (valueMatch) {
    valueOfSecurities = parseFloat(valueMatch[1].replace(/,/g, ""));
  }

  let numberOfShares = 0;
  const sharesMatch = text.match(/([0-9,]+)\s+shares/i);
  if (sharesMatch) {
    numberOfShares = parseFloat(sharesMatch[1].replace(/,/g, ""));
  }

  const courtApproval = text.match(/court\s+(approved|approval|order)|fairness\s+hearing/i) !== null;

  let securityType = "Common_Stock";
  if (text.match(/preferred\s+stock/i)) {
    securityType = "Preferred_Stock";
  } else if (text.match(/convertible\s+note/i)) {
    securityType = "Convertible_Notes";
  } else if (text.match(/warrant/i)) {
    securityType = "Warrants";
  } else if (text.match(/debt|note|loan/i)) {
    securityType = "Debt";
  }

  return {
    transactionType,
    valueOfSecurities,
    numberOfShares,
    courtApproval,
    securityType,
  };
}
