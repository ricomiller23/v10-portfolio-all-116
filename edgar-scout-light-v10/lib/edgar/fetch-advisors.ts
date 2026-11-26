/**
 * lib/edgar/fetch-advisors.ts
 * 
 * Fetches legal counsel and accounting firm for a company using:
 * 1. EDGAR EFTS full-text search (finds 10-K/20-F/proxy filings)
 * 2. Gemini to extract the auditor and counsel from the filing text
 * 
 * Used as fallback when pre-seeded DB data is not available.
 */

const SEC_USER_AGENT = process.env.SEC_USER_AGENT || "EDGAR Insider Scout (eric@ricomiller.com)";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

interface AdvisorResult {
  legalCounsel: string;
  accountingFirm: string;
  source: string;
}

const EXCHANGE_BLACKLIST = [
  "nasdaq", "the nasdaq stock market", "new york stock exchange", "nyse",
  "securities and exchange commission", "finra", "dtc", "depository trust",
  "computershare", "federal reserve", "united states", "court"
];

function isBlacklisted(name: string, companyName: string): boolean {
  const n = name.toLowerCase().trim();
  const c = companyName.toLowerCase().trim();
  return (
    EXCHANGE_BLACKLIST.some(b => n.includes(b) || b.includes(n)) ||
    n === c ||
    n.includes(c) 
  );
}

async function fetchSecFiling(cik: string, formTypes: string[]): Promise<string | null> {
  const cleanCik = cik.replace(/^0+/, "");
  const formParam = formTypes.join(",");
  
  try {
    const url = `https://data.sec.gov/submissions/CIK${cik.padStart(10, "0")}.json`;
    const res = await fetch(url, {
      headers: { "User-Agent": SEC_USER_AGENT }
    });
    
    if (!res.ok) return null;
    const data = await res.json();
    
    const filings = data.filings?.recent;
    if (!filings) return null;
    
    // Find most recent 10-K, 20-F, or DEF 14A
    const forms: string[] = filings.form || [];
    const accNums: string[] = filings.accessionNumber || [];
    const primaryDocs: string[] = filings.primaryDocument || [];
    
    let targetIdx = -1;
    for (let i = 0; i < forms.length; i++) {
      if (formTypes.includes(forms[i])) {
        targetIdx = i;
        break;
      }
    }
    
    if (targetIdx === -1) return null;
    
    const accNum = accNums[targetIdx].replace(/-/g, "");
    const doc = primaryDocs[targetIdx];
    const fileUrl = `https://www.sec.gov/Archives/edgar/data/${cleanCik}/${accNum}/${doc}`;
    
    const fileRes = await fetch(fileUrl, {
      headers: { "User-Agent": SEC_USER_AGENT }
    });
    
    if (!fileRes.ok) return null;
    const text = await fileRes.text();
    
    // Strip HTML, grab key sections (first 3000 + last 3000 chars where signatures live)
    const stripped = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const head = stripped.slice(0, 4000);
    const tail = stripped.length > 4000 ? stripped.slice(stripped.length - 4000) : "";
    
    return `${head}\n\n${tail}`;
  } catch {
    return null;
  }
}

async function extractWithGemini(
  filingText: string,
  companyName: string
): Promise<{ lawFirm: string; auditFirm: string }> {
  if (!GEMINI_API_KEY) return { lawFirm: "Not Disclosed", auditFirm: "Not Disclosed" };
  
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    const prompt = `
      You are analyzing a SEC filing for "${companyName}".
      
      Extract ONLY the following from the filing text:
      1. The NAME of the independent registered public accounting firm / auditor (e.g., "Deloitte & Touche LLP", "PricewaterhouseCoopers LLP", "KPMG LLP", "Ernst & Young LLP", "Grant Thornton LLP", "BDO USA LLP", etc.)
      2. The NAME of the law firm serving as securities counsel / legal counsel to the company (NOT underwriters' counsel)
      
      STRICT RULES:
      - Do NOT return stock exchanges (Nasdaq, NYSE), regulators (SEC, FINRA), clearing corps (DTC), or transfer agents (Computershare) as law firms or auditors
      - Do NOT return the company itself ("${companyName}") as its own counsel
      - If genuinely not found, return "Not Disclosed"
      - Return ONLY the firm name, no addresses or descriptions
      
      Filing Text:
      ${filingText.slice(0, 6000)}
      
      Return a JSON object: { "lawFirm": "...", "auditFirm": "..." }
    `;
    
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });
    
    if (!res.ok) return { lawFirm: "Not Disclosed", auditFirm: "Not Disclosed" };
    const data = await res.json();
    const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(jsonText.trim());
    
    const lawFirm = (parsed.lawFirm || "").trim();
    const auditFirm = (parsed.auditFirm || "").trim();
    
    return {
      lawFirm: lawFirm && !isBlacklisted(lawFirm, companyName) && lawFirm !== "Not Disclosed" 
        ? lawFirm : "Not Disclosed",
      auditFirm: auditFirm && !isBlacklisted(auditFirm, companyName) && auditFirm !== "Not Disclosed"
        ? auditFirm : "Not Disclosed"
    };
  } catch {
    return { lawFirm: "Not Disclosed", auditFirm: "Not Disclosed" };
  }
}

export async function fetchAdvisorsFromEDGAR(
  cik: string,
  companyName: string
): Promise<AdvisorResult> {
  // Try 10-K first, then 20-F (foreign private issuers), then proxy DEF 14A
  const formPriority = [
    ["10-K", "10-K/A"],
    ["20-F", "20-F/A"],
    ["DEF 14A", "DEFA14A"]
  ];
  
  for (const forms of formPriority) {
    const text = await fetchSecFiling(cik, forms);
    if (text) {
      const { lawFirm, auditFirm } = await extractWithGemini(text, companyName);
      if (lawFirm !== "Not Disclosed" || auditFirm !== "Not Disclosed") {
        return {
          legalCounsel: lawFirm,
          accountingFirm: auditFirm,
          source: `EDGAR ${forms[0]}`
        };
      }
    }
  }
  
  return {
    legalCounsel: "Not Disclosed",
    accountingFirm: "Not Disclosed",
    source: "Not found in EDGAR filings"
  };
}
