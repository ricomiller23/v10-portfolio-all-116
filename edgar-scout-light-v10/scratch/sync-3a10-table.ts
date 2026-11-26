import { db } from '../lib/db';
import { fetchFilingContent } from '../lib/edgar/fetchFilings';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';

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

async function main() {
  const filings = await db.filing.findMany({
    where: { has3a10: true },
    include: { Issuer: true, Insider: true }
  });

  console.log(`Checking ${filings.length} filings with has3a10: true in database...`);

  for (const f of filings) {
    const existing3a10 = await db.filings_3a10.findFirst({
      where: { filing_id: f.accessionNumber }
    });

    if (existing3a10) {
      console.log(`Filing ${f.accessionNumber} already exists in filings_3a10.`);
      continue;
    }

    console.log(`Syncing filing ${f.accessionNumber} for ${f.Issuer.name}...`);
    try {
      const content = await fetchFilingContent(f.Issuer.cik, f.accessionNumber);
      if (!content) {
        console.error(`Could not fetch content for ${f.accessionNumber}`);
        continue;
      }

      const s3a10 = await detect3a10(content);
      const extracted = extractInsiderData(content);
      const phone = extracted?.phone || null;
      const details = extract3a10Details(content);

      const contactsList: any[] = [];
      if (extracted?.name) {
        contactsList.push({
          name: extracted.name,
          title: extracted.isDirector ? "Director" : extracted.isOfficer ? "Officer" : "Insider",
          email: extracted.email || "",
          phone: phone || "",
          source: "filing"
        });
      }

      const accNoClean = f.accessionNumber.replace(/-/g, "");
      const landingPageUrl = `https://www.sec.gov/Archives/edgar/data/${f.Issuer.cik}/${accNoClean}/${f.accessionNumber}-index.html`;

      const new3a10 = await db.filings_3a10.create({
        data: {
          id: crypto.randomUUID() as any,
          filing_id: f.accessionNumber,
          cik: f.Issuer.cik,
          company_name: f.Issuer.name,
          ticker: f.Issuer.ticker || "",
          filing_date: f.filedAt,
          filing_type: f.formType === "8-K" || f.formType === ("8KNotice" as any) ? "8k_notice" : "3a10_exemption",
          transaction_type: details.transactionType,
          securities_being_exchanged: details.securityType === "Common_Stock" ? "Common Stock" : details.securityType,
          value_of_securities: details.valueOfSecurities,
          number_of_shares: details.numberOfShares,
          court_approval: details.courtApproval,
          court_approval_date: details.courtApproval ? f.filedAt : null,
          security_type: details.securityType,
          source_url: landingPageUrl,
          extracted_text: s3a10.hits.join("; ") || "Detected 3(a)(10)",
          extracted_by: "automated",
          confidence_score: 95,
          is_new: true,
          is_reviewed: false,
          is_relevant: true,
          relevance_score: f.score,
          identified_contacts: contactsList,
          outreach_status: "not_contacted"
        }
      });

      console.log(`Successfully created filings_3a10 record with ID: ${new3a10.id}`);
    } catch (err) {
      console.error(`Error syncing filing ${f.accessionNumber}:`, err);
    }
  }

  console.log("Done!");
}

main().catch(console.error).finally(() => db.$disconnect());
