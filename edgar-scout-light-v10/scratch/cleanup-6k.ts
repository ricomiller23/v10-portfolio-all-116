import { db } from '../lib/db';

async function fetchIssuerSubmissions(cik: string): Promise<Record<string, string>> {
  const paddedCik = cik.padStart(10, '0');
  const url = `https://data.sec.gov/submissions/CIK${paddedCik}.json`;
  const accToForm: Record<string, string> = {};
  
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
      return accToForm;
    }
    const data = await res.json();
    const recent = data.filings?.recent;
    if (!recent) return accToForm;
    
    for (let i = 0; i < recent.accessionNumber.length; i++) {
      accToForm[recent.accessionNumber[i]] = recent.form[i];
    }
    return accToForm;
  } catch (e) {
    console.error(`Error fetching submissions for CIK ${paddedCik}:`, e);
    return accToForm;
  }
}

async function main() {
  console.log("🚀 Starting 6-K database cleanup...");
  
  // 1. Get all filings in the database with formType F4 or OTHER
  const filings = await db.filing.findMany({
    where: {
      formType: {
        in: ["F4", "OTHER"]
      }
    },
    select: {
      id: true,
      accessionNumber: true,
      Issuer: {
        select: {
          cik: true,
          name: true
        }
      }
    }
  });

  console.log(`Found ${filings.length} filings in db with formType F4 or OTHER. Checking actual form types...`);

  // Group filings by CIK to minimize SEC network calls
  const filingsByCik: Record<string, typeof filings> = {};
  for (const f of filings) {
    const cik = f.Issuer.cik;
    if (!filingsByCik[cik]) {
      filingsByCik[cik] = [];
    }
    filingsByCik[cik].push(f);
  }

  const ciks = Object.keys(filingsByCik);
  console.log(`Checking filings across ${ciks.length} unique issuers...`);

  let totalDeleted = 0;

  for (const cik of ciks) {
    const issuerFilings = filingsByCik[cik];
    const companyName = issuerFilings[0].Issuer.name;
    
    // Fetch mapping from SEC
    const accToForm = await fetchIssuerSubmissions(cik);
    
    const filingsToDelete: string[] = [];
    
    for (const f of issuerFilings) {
      const actualForm = accToForm[f.accessionNumber];
      if (actualForm && (actualForm === "6-K" || actualForm === "6-K/A")) {
        console.log(`Filing ${f.accessionNumber} for ${companyName} is actually a 6-K. Flagging for deletion.`);
        filingsToDelete.push(f.id);
      }
    }

    if (filingsToDelete.length > 0) {
      console.log(`Deleting ${filingsToDelete.length} 6-K filings for ${companyName}...`);
      
      // Delete child records first to satisfy foreign key constraints
      await db.transaction.deleteMany({
        where: { filingId: { in: filingsToDelete } }
      });
      await db.restrictedShareLot.deleteMany({
        where: { filingId: { in: filingsToDelete } }
      });
      await db.agedDebt.deleteMany({
        where: { filingId: { in: filingsToDelete } }
      });
      
      // Delete the filings themselves
      const deleteResult = await db.filing.deleteMany({
        where: { id: { in: filingsToDelete } }
      });
      
      totalDeleted += deleteResult.count;
    }
    
    // Sleep briefly to respect SEC rate limits
    await new Promise(resolve => setTimeout(resolve, 150));
  }

  console.log(`\n✅ 6-K Database cleanup complete. Deleted ${totalDeleted} 6-K filings.`);
}

main().catch(console.error).finally(() => db.$disconnect());
