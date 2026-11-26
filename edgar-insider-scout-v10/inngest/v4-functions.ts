import { inngest } from "./client";
import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from "@/lib/edgar/fetchFilings";
import { db } from "@/lib/db";
import { computeCompositeScore } from "@/lib/edgar/scoreFiling";
import { detectAgedDebt } from "@/lib/edgar/detectAgedDebt";
import { detectRestricted } from "@/lib/edgar/detectRestricted";
import { lookupTickerByCik } from "@/lib/edgar/tickerLookup";
import { extractInsiderData } from "@/lib/edgar/extractInsiderData";

/**
 * V4.1: Handle New Filing (Unified Engine)
 * Ingests into the new EntityV4 and FilingV4 models
 */
export const handleNewFilingV4 = inngest.createFunction(
  { id: "handle-new-filing-v4", name: "Handle New Filing (V4)", triggers: [{ event: "edgar/filing.new" }] },
  async ({ event, step }) => {
    const { filing } = event.data;

    // 1. Process Issuer (Subject Company)
    const issuerEntity = await step.run("v4-upsert-issuer", async () => {
      const ticker = await lookupTickerByCik(filing.cik);
      
      return await db.entityV4.upsert({
        where: { cik: filing.cik },
        update: { 
          name: filing.companyName,
          ticker: ticker || undefined,
          role: "BOTH", // If it's in the RSS as an issuer, it's at least an ISSUER
          updatedAt: new Date()
        },
        create: {
          cik: filing.cik,
          name: filing.companyName,
          ticker: ticker || "",
          role: "ISSUER",
          marketTier: "OTHER"
        },
      });
    });

    // 2. Fetch Content & Extract Insider
    const content = await step.run("v4-fetch-content", async () => {
      return await fetchFilingContent(filing.cik, filing.accNo);
    });

    const extracted = await step.run("v4-extract-insider", async () => {
      return extractInsiderData(content);
    });

    // 3. Upsert Insider Entity
    const insiderEntity = extracted?.cik ? await step.run("v4-upsert-insider", async () => {
      return await db.entityV4.upsert({
        where: { cik: extracted.cik },
        update: { 
          name: extracted.name,
          role: "BOTH",
          address1: extracted.address1,
          city: extracted.city,
          state: extracted.state,
          updatedAt: new Date()
        },
        create: {
          cik: extracted.cik,
          name: extracted.name,
          role: "INSIDER",
          address1: extracted.address1,
          city: extracted.city,
          state: extracted.state,
        },
      });
    }) : null;

    // 4. Signal Detection
    const agedDebt = await step.run("v4-detect-aged-debt", async () => {
      return await detectAgedDebt(content);
    });
    const restricted = await step.run("v4-detect-restricted", async () => {
      return await detectRestricted(content);
    });

    const score = await step.run("v4-calculate-score", async () => {
      return computeCompositeScore({
        hasAgedDebt: agedDebt.detected,
        hasRestricted: restricted.detected,
        adv30: 0, // Will be updated by volume refresh
        marketTier: issuerEntity.marketTier || "OTHER",
        isOfficerOrDirector: extracted?.isOfficer || extracted?.isDirector || false,
        isTenPctOwner: extracted?.isTenPercentOwner || false,
        filedAt: filing.filedAt,
      });
    });

    // 5. Save Filing V4
    await step.run("v4-save-filing", async () => {
      return await db.filingV4.create({
        data: {
          accessionNumber: filing.accNo,
          formType: filing.type,
          filedAt: filing.filedAt,
          issuerId: issuerEntity.id,
          insiderId: insiderEntity?.id,
          score,
          rawUrl: filing.link,
          readableUrl: filing.landingPageUrl,
          signals: {
            agedDebt: agedDebt.detected,
            restricted: restricted.detected,
            agedDebtHits: agedDebt.hits,
            restrictedLots: restricted.lots
          }
        }
      });
    });

    return { score };
  }
);
