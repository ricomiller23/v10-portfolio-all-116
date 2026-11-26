import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fetchFilingContent } from "@/lib/edgar/fetchFilings";

export async function POST(request: Request) {
  try {
    const { cik } = await request.json();
    if (!cik) return NextResponse.json({ error: "CIK required" }, { status: 400 });

    const paddedCik = cik.padStart(10, '0');
    
    // Fetch submissions JSON from SEC
    const response = await fetch(`https://data.sec.gov/submissions/CIK${paddedCik}.json`, {
      headers: {
        "User-Agent": process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com",
      }
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Failed to fetch from SEC" }, { status: 500 });
    }

    const data = await response.json();
    const recent = data.filings?.recent;
    if (!recent) return NextResponse.json({ success: true, processed: 0 });

    let processedCount = 0;

    // Process the 50 most recent form 3/4/5 for this CIK to avoid massive timeouts on Vercel
    const maxToProcess = 50;
    
    // We only care about Form 3, 4, 5
    const validIndices = [];
    for (let i = 0; i < recent.form.length; i++) {
      if (["3", "4", "5", "3/A", "4/A", "5/A"].includes(recent.form[i])) {
        validIndices.push(i);
        if (validIndices.length >= maxToProcess) break;
      }
    }

    for (const idx of validIndices) {
      const formType = recent.form[idx];
      const accNo = recent.accessionNumber[idx];
      const filingDateStr = recent.filingDate[idx];
      const accNoClean = accNo.replace(/-/g, "");

      // Check if filing exists
      const existing = await db.filing.findUnique({ where: { accessionNumber: accNo } });
      if (existing) continue;

      try {
        // Fetch full text
        const content = await fetchFilingContent(paddedCik, accNo);
        if (!content) continue;

        // Use refined extraction utility
        const extracted = extractInsiderData(content);
        
        const issuerCik = extracted?.cik ? paddedCik : paddedCik; // Fallback to paddedCik if we are searching for an issuer
        let issuerName = data.name;

        // Try to identify the issuer correctly if it's not the CIK we searched for
        const subjCompCikMatch = content.match(/<SUBJECT-COMPANY>[\s\S]*?CENTRAL INDEX KEY:\s+(\d+)/i);
        const subjCompNameMatch = content.match(/<SUBJECT-COMPANY>[\s\S]*?COMPANY CONFORMED NAME:\s+(.*?)\n/i);
        if (subjCompCikMatch) {
          const matchedIssuerCik = subjCompCikMatch[1].padStart(10, '0');
          issuerName = subjCompNameMatch ? subjCompNameMatch[1].trim() : "Unknown Issuer";
          // If we found a specific subject company, use it as the issuer
          const issuer = await db.issuer.upsert({
            where: { cik: matchedIssuerCik },
            update: { name: issuerName },
            create: { cik: matchedIssuerCik, name: issuerName, marketTier: "PINK_CURRENT" }
          });
          // Update the current issuerId for the filing
          var targetIssuerId = issuer.id;
        } else {
          const issuer = await db.issuer.upsert({
            where: { cik: paddedCik },
            update: { name: issuerName },
            create: { cik: paddedCik, name: issuerName, marketTier: "PINK_CURRENT" }
          });
          var targetIssuerId = issuer.id;
        }

        const insiderCik = extracted?.cik || paddedCik;
        const insiderName = extracted?.name || data.name;

        // Ensure Insider
        let insider = await db.insider.upsert({
          where: { cik: insiderCik },
          update: { 
            fullName: insiderName,
            address1: extracted?.address1 || undefined,
            city: extracted?.city || undefined,
            state: extracted?.state || undefined,
            zip: extracted?.zip || undefined,
            country: extracted?.country || undefined,
            phone: extracted?.phone || undefined,
          },
          create: {
            cik: insiderCik,
            fullName: insiderName,
            address1: extracted?.address1,
            city: extracted?.city,
            state: extracted?.state,
            zip: extracted?.zip,
            country: extracted?.country,
            phone: extracted?.phone,
          }
        });

        // Link
        await db.insiderIssuerLink.upsert({
          where: {
            insiderId_issuerId: {
              insiderId: insider.id,
              issuerId: targetIssuerId,
            }
          },
          update: {},
          create: {
            insiderId: insider.id,
            issuerId: targetIssuerId,
            firstSeen: new Date(),
            lastSeen: new Date(),
          }
        });

        const fullTextUrl = `https://www.sec.gov/Archives/edgar/data/${paddedCik}/${accNoClean}/${accNo}.txt`;

        let score = 38;
        const isDirector = /Director|10% Owner|Officer/i.test(content);
        if (isDirector) score += 37;

        await db.filing.create({
          data: {
            accessionNumber: accNo,
            formType: formType.replace('/', '_') as unknown, // "4/A" -> "4_A"
            filedAt: new Date(filingDateStr),
            issuerId: targetIssuerId,
            insiderId: insider.id,
            rawXmlUrl: fullTextUrl,
            primaryDocUrl: fullTextUrl,
            score: score,
          }
        });

        processedCount++;
      } catch (e) {
        console.error(`Error processing history for ${accNo}:`, e);
      }
    }

    return NextResponse.json({ success: true, processed: processedCount });
  } catch (error) {
    console.error("[SYNC_HISTORY]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
