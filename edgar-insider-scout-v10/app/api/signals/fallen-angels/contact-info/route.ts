import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fetchAdvisorsFromEDGAR } from "@/lib/edgar/fetch-advisors";
import { scrapeOTCProfileAdvisors } from "@/lib/edgar/scrape-otc-profile";

async function searchWeb(query: string): Promise<string> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    console.warn("[fallen-angels-contact-api] TAVILY_API_KEY is not configured");
    return "";
  }
  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        query: query,
        max_results: 5,
      }),
    });
    if (!response.ok) return "";
    const data = await response.json();
    return (data.results || []).map((r: any) => `[Link: ${r.url}] ${r.content}`).join("\n\n");
  } catch (err) {
    console.error("[fallen-angels-contact-api] Tavily search error:", err);
    return "";
  }
}

function isBlacklistedLawFirm(name: string, companyName: string): boolean {
  const normalized = name.toLowerCase().trim();
  const blacklist = [
    "nasdaq", 
    "the nasdaq stock market", 
    "new york stock exchange", 
    "nyse", 
    "securities and exchange commission", 
    "sec", 
    "finra", 
    "dtc", 
    "depository trust",
    "the depository trust company",
    "federal reserve",
    "court",
    "district court",
    "state court",
    "united states",
    companyName.toLowerCase().trim()
  ];
  return blacklist.some(item => normalized.includes(item) || item.includes(normalized));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cik = searchParams.get("cik");
  const adsh = searchParams.get("adsh");
  const docName = searchParams.get("docName");
  const companyName = searchParams.get("companyName") || "";

  if (!cik && !ticker) {
    return NextResponse.json(
      { success: false, error: "Missing required parameters: CIK or Ticker must be provided" },
      { status: 400 }
    );
  }

  const ticker = searchParams.get("ticker") || "";

  // 1. Look up verified professional service data from the database first
  let dbCounsel = "";
  let dbAccounting = "";
  try {
    const dbMatch = await db.filings_3a10.findFirst({
      where: {
        OR: [
          { cik: cik },
          { company_name: { contains: companyName, mode: "insensitive" } }
        ]
      }
    });
    if (dbMatch) {
      dbCounsel = dbMatch.legal_counsel || "";
      dbAccounting = dbMatch.accounting_firm || "";
    }

    if (!dbCounsel || !dbAccounting) {
      // Look up in contacts joined with issuers
      const contactMatch = await db.contacts.findFirst({
        where: {
          issuers: {
            cik: cik
          }
        }
      });
      if (contactMatch) {
        if (contactMatch.legal_counsel && !dbCounsel) dbCounsel = contactMatch.legal_counsel;
        if (contactMatch.accounting_firm && !dbAccounting) dbAccounting = contactMatch.accounting_firm;
      }
    }
    
    // Tier-2 fallback: scrape OTCMarkets profile page (highest-quality source)
    if (!dbCounsel || !dbAccounting) {
      const tickerToUse = ticker || searchParams.get("ticker") || "";
      if (tickerToUse) {
        console.log(`[fallen-angels-contact-api] DB miss, scraping OTCMarkets for ${tickerToUse}...`);
        try {
          const otcData = await scrapeOTCProfileAdvisors(tickerToUse);
          if (otcData) {
            if (otcData.legalCounsel !== "Not Disclosed" && !dbCounsel) {
              dbCounsel = otcData.legalCounsel;
              console.log(`[fallen-angels-contact-api] OTCMarkets found counsel: ${dbCounsel}`);
            }
            if (otcData.accountingFirm !== "Not Disclosed" && !dbAccounting) {
              dbAccounting = otcData.accountingFirm;
              console.log(`[fallen-angels-contact-api] OTCMarkets found auditor: ${dbAccounting}`);
            }
          }
        } catch (otcErr) {
          console.warn("[fallen-angels-contact-api] OTCMarkets scrape failed:", otcErr);
        }
      }
    }

    // Tier-3 fallback: fetch from EDGAR 10-K/20-F if still missing
    if (!dbCounsel || !dbAccounting) {
      console.log(`[fallen-angels-contact-api] OTCMarkets miss for CIK ${cik}, fetching from EDGAR filings...`);
      const edgarResult = await fetchAdvisorsFromEDGAR(cik, companyName);
      if (edgarResult.legalCounsel !== "Not Disclosed" && !dbCounsel) {
        dbCounsel = edgarResult.legalCounsel;
        console.log(`[fallen-angels-contact-api] EDGAR found counsel: ${dbCounsel}`);
      }
      if (edgarResult.accountingFirm !== "Not Disclosed" && !dbAccounting) {
        dbAccounting = edgarResult.accountingFirm;
        console.log(`[fallen-angels-contact-api] EDGAR found auditor: ${dbAccounting}`);
      }
      
      // Cache it back to DB for next request
      if (dbCounsel || dbAccounting) {
        try {
          const issuerRecord = await db.issuers.findFirst({ where: { cik } });
          if (issuerRecord) {
            const existingContact = await db.contacts.findFirst({ where: { issuer_id: issuerRecord.id } });
            if (existingContact) {
              await db.contacts.update({
                where: { id: existingContact.id },
                data: {
                  ...(dbCounsel && { legal_counsel: dbCounsel }),
                  ...(dbAccounting && { accounting_firm: dbAccounting })
                }
              });
            }
          }
        } catch (cacheErr) {
          console.warn("[fallen-angels-contact-api] Cache write failed:", cacheErr);
        }
      }
    }
  } catch (err) {
    console.error("[fallen-angels-contact-api] Database query failed:", err);
  }

  let combinedSnippets = "";
  let cfoName = "";
  let lawFirm = dbCounsel || "";
  let attorneyName = "";
  let accountingFirm = dbAccounting || "";

  if (adsh) {
    const adshClean = adsh.replace(/-/g, "");
    const secUrl = docName 
      ? `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${docName}`
      : `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}.txt`;

    console.log(`[fallen-angels-contact-api] Fetching SEC filing for CIK ${cik}: ${secUrl}`);

    const userAgent = process.env.SEC_USER_AGENT || "EDGAR Insider Scout (eric@ricomiller.com) (Individual)";
    const headers = {
      "User-Agent": userAgent,
      "Accept-Encoding": "gzip, deflate",
    };

    try {
      const secResponse = await fetch(secUrl, { headers, cache: "no-store" });
      if (secResponse.ok) {
        const htmlContent = await secResponse.text();
        const textContent = htmlContent
          .replace(/<[^>]*>/g, " ")
          .replace(/\s+/g, " ")
          .trim();

        const headerSnippet = textContent.slice(0, 6000);
        const signatureSnippet = textContent.length > 6000 
          ? textContent.slice(textContent.length - 6000) 
          : "";
        
        combinedSnippets = `=== FILING HEADER ===\n${headerSnippet}\n\n=== FILING SIGNATURES/FOOTER ===\n${signatureSnippet}`;

        const signatureMatch = combinedSnippets.match(/By:\s*\/s\/\s*([A-Za-z\s.]+)\b/i);
        if (signatureMatch) cfoName = signatureMatch[1].trim();

        const lawFirmMatch = combinedSnippets.match(/([A-Z][a-zA-Z\s&,]+(?:LLP|PC|LLC|P\.C\.|L\.L\.P\.))/);
        if (lawFirmMatch) {
          const matchVal = lawFirmMatch[1].trim();
          if (!isBlacklistedLawFirm(matchVal, companyName)) {
            lawFirm = matchVal;
          }
        }

        const attorneyMatch = combinedSnippets.match(/([A-Z][a-z]+ [A-Z][a-z]+),\s*(?:Esq|Attorney|Counsel)/);
        if (attorneyMatch) attorneyName = attorneyMatch[1].trim();
      }
    } catch (secErr) {
      console.warn("[fallen-angels-contact-api] SEC filing fetch failed:", secErr);
    }
  }

  try {

    // Perform web searches to find real email/phone numbers
    let cfoSearchIntel = "";
    let lawSearchIntel = "";

    if (cfoName && companyName) {
      const cfoQuery = `"${cfoName}" "${companyName}" (email OR phone OR contact OR executive)`;
      console.log(`[fallen-angels-contact-api] Searching web for CFO: ${cfoQuery}`);
      cfoSearchIntel = await searchWeb(cfoQuery);
    }

    if (lawFirm || attorneyName) {
      const targetLaw = attorneyName || lawFirm;
      const lawQuery = `"${targetLaw}" "${lawFirm || companyName}" (email OR phone OR contact OR biography)`;
      console.log(`[fallen-angels-contact-api] Searching web for Law Counsel: ${lawQuery}`);
      lawSearchIntel = await searchWeb(lawQuery);
    }

    // Now call Gemini to extract the real, verifiable details from filing + web search results
    const geminiKey = process.env.GEMINI_API_KEY;
    let companyPhone = "";
    let cfoPhone = "";
    let cfoEmail = "";
    let attorneyPhone = "";
    let attorneyEmail = "";
    let accountingFirm = "";

    // Regex fallbacks if Gemini is not available
    const fallbackPhoneMatch = combinedSnippets.match(/(?:telephone|tel|phone)\s*(?:number)?\s*[:\-]?\s*(\(?\d{3}\)?[\s.-]*\d{3}[\s.-]*\d{4})/i);
    if (fallbackPhoneMatch) {
      companyPhone = fallbackPhoneMatch[1].trim();
      cfoPhone = companyPhone;
    }

    if (geminiKey) {
      try {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;
        
        const prompt = `
          You are a forensic investigator. Review the SEC filing snippet and the related web search results to extract actual, real contact details (email and phone number) for the company CFO, their legal counsel, and their independent auditor/accounting firm.

          CRITICAL RULES:
          1. Do NOT generate mock or placeholder email addresses (e.g. do not return "john.doe@company.com" unless you actually found it in the text/search results).
          2. If a specific email or phone number is not found in the snippets, set it to "Not Disclosed".
          3. Look for professional emails, corporate directories, or law firm bios in the search results.
          4. EXCLUDE Exchanges and Regulatory Bodies: Do NOT extract any Stock Exchanges, Regulatory Agencies, or Clearing Corporations as the legal counsel or accounting firm. For example, "The Nasdaq Stock Market LLC", "Nasdaq", "NYSE", "New York Stock Exchange", "SEC", "Securities and Exchange Commission", "FINRA", or "DTC" are NOT legal counsel or auditing firms. If these are the only entities found, return "Not Disclosed" for the lawFirm.
          5. EXCLUDE the Target Company: Do NOT extract the target company itself ("${companyName}") as its own legal counsel or auditor.
          6. EXCLUDE General Stock Transfer Agents (e.g., "Computershare").

          SEC Filing:
          ${combinedSnippets}

          CFO Search Results:
          ${cfoSearchIntel}

          Legal Counsel Search Results:
          ${lawSearchIntel}

          Return a JSON object with the following keys. Values must be string or "Not Disclosed":
          - companyPhone
          - cfoName
          - cfoPhone
          - cfoEmail
          - lawFirm
          - attorneyName
          - attorneyPhone
          - attorneyEmail
          - accountingFirm
        `;

        const geminiResponse = await fetch(geminiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
            },
          }),
        });

        if (geminiResponse.ok) {
          const geminiData = await geminiResponse.json();
          const jsonText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
          const parsed = JSON.parse(jsonText.trim());

          companyPhone = parsed.companyPhone || companyPhone;
          cfoName = parsed.cfoName || cfoName;
          cfoPhone = parsed.cfoPhone || cfoPhone;
          cfoEmail = parsed.cfoEmail || cfoEmail;
          
          const parsedLaw = parsed.lawFirm || "";
          if (parsedLaw && !isBlacklistedLawFirm(parsedLaw, companyName) && parsedLaw !== "Not Disclosed") {
            lawFirm = parsedLaw;
          }
          
          attorneyName = parsed.attorneyName || attorneyName;
          attorneyPhone = parsed.attorneyPhone || attorneyPhone;
          attorneyEmail = parsed.attorneyEmail || attorneyEmail;
          
          const parsedAccounting = parsed.accountingFirm || "";
          if (parsedAccounting && !isBlacklistedLawFirm(parsedAccounting, companyName) && parsedAccounting !== "Not Disclosed") {
            accountingFirm = parsedAccounting;
          }
        }
      } catch (geminiErr) {
        console.error("[fallen-angels-contact-api] Gemini intelligent parsing failed:", geminiErr);
      }
    }

    // Overwrite with 100% verified database values if pre-seeded
    if (dbCounsel) {
      lawFirm = dbCounsel;
    }
    if (dbAccounting) {
      accountingFirm = dbAccounting;
    }

    return NextResponse.json({
      success: true,
      data: {
        companyPhone: companyPhone || "Not Disclosed",
        cfoName: cfoName || "Not Disclosed",
        cfoPhone: cfoPhone || "Not Disclosed",
        cfoEmail: cfoEmail || "Not Disclosed",
        lawFirm: lawFirm || "Not Disclosed",
        attorneyName: attorneyName || "Not Disclosed",
        attorneyPhone: attorneyPhone || "Not Disclosed",
        attorneyEmail: attorneyEmail || "Not Disclosed",
        accountingFirm: accountingFirm || "Not Disclosed"
      }
    });

  } catch (error) {
    console.error("[fallen-angels-contact-api] General error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to extract filing contact information", detail: String(error) },
      { status: 500 }
    );
  }
}
