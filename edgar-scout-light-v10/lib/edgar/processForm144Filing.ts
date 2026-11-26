import { compute30DayAdv } from "./computeAdv";

export interface Form144Metrics {
  sharesToBeSold: number | null;
  aggregateMarketValue: number | null;
  insiderName: string | null;
  insiderFirstName: string | null;
  insiderLastName: string | null;
  positionToAdvRatio: number | null;
}

/**
 * Parses raw Form 144 filing content, extracts shares to be sold, aggregate market value,
 * and insider name, then computes the position to ADV ratio.
 */
export async function processForm144Filing(
  content: string,
  ticker: string | null
): Promise<Form144Metrics> {
  console.log(`[Form144Parser] Processing Form 144 filing content (ticker: ${ticker || "unknown"})...`);

  // 1. Extract number of shares to be sold
  let sharesToBeSold: number | null = null;
  
  // Try XML tag search
  const sharesXmlMatch = content.match(/<(?:noOfUnitsSold|sharesToBeSold|securitiesToBeSold)[^>]*>([\d,.\s]+)<\//i);
  if (sharesXmlMatch) {
    const rawVal = sharesXmlMatch[1].replace(/[^0-9.]/g, "");
    sharesToBeSold = parseInt(rawVal, 10);
  }
  
  // Try text pattern search if XML failed or returned 0
  if (!sharesToBeSold) {
    const sharesTextMatch = content.match(/(?:number\s+of\s+shares\s+to\s+be\s+sold|no\.\s+of\s+shares\s+to\s+be\s+sold|shares\s+to\s+be\s+sold|securities\s+to\s+be\s+sold)\s*[:=-]?\s*([\d,]+)/i);
    if (sharesTextMatch) {
      const rawVal = sharesTextMatch[1].replace(/[^0-9]/g, "");
      sharesToBeSold = parseInt(rawVal, 10);
    }
  }

  // 2. Extract aggregate market value
  let aggregateMarketValue: number | null = null;
  
  // Try XML tag search
  const valueXmlMatch = content.match(/<aggregateMarketValue[^>]*>([\d,.\s]+)<\//i);
  if (valueXmlMatch) {
    const rawVal = valueXmlMatch[1].replace(/[^0-9.]/g, "");
    aggregateMarketValue = parseFloat(rawVal);
  }
  
  // Try text pattern search if XML failed or returned 0
  if (!aggregateMarketValue) {
    const valueTextMatch = content.match(/(?:aggregate\s+market\s+value|market\s+value|est\.\s+market\s+value)\s*[:=-]?\s*\$?\s*([\d,.]+)/i);
    if (valueTextMatch) {
      const rawVal = valueTextMatch[1].replace(/[^0-9.]/g, "");
      aggregateMarketValue = parseFloat(rawVal);
    }
  }

  // 3. Extract insider name
  let insiderName: string | null = null;
  
  // Try XML tag search (reporting person / account securities to be sold)
  const nameXmlMatch = content.match(/<(?:nameOfPersonForWhoseAccountTheSecuritiesAreToBeSold|filerName|nameOfPerson|reportingPersonName)[^>]*>([^<]+)<\//i);
  if (nameXmlMatch) {
    insiderName = nameXmlMatch[1].trim();
  }
  
  // Try text pattern search if XML failed
  if (!insiderName) {
    const nameTextMatch = content.match(/(?:name\s+of\s+person\s+for\s+whose\s+account\s+the\s+securities\s+are\s+to\s+be\s+sold|name\s+of\s+reporting\s+person|insider\s+name)\s*[:=-]?\s*([A-Za-z0-9\s,.\-\/]+)/i);
    if (nameTextMatch) {
      insiderName = nameTextMatch[1].trim();
    }
  }

  // Split name if found
  let firstName: string | null = null;
  let lastName: string | null = null;
  if (insiderName) {
    const split = splitInsiderName(insiderName);
    firstName = split.firstName;
    lastName = split.lastName;
  }

  // 4. Fetch market daily volume and compute ratio
  let positionToAdvRatio: number | null = null;
  if (ticker && sharesToBeSold && sharesToBeSold > 0) {
    try {
      const adv = await compute30DayAdv(ticker);
      if (adv > 0) {
        positionToAdvRatio = (sharesToBeSold / adv) * 100;
        console.log(`[Form144Parser] ADV calculated: ${adv}. Position/ADV: ${positionToAdvRatio.toFixed(2)}%`);
      } else {
        console.warn(`[Form144Parser] ADV returned 0 or invalid for ticker ${ticker}`);
      }
    } catch (err) {
      console.error(`[Form144Parser] ADV calculation failed for ticker ${ticker}:`, err);
    }
  }

  return {
    sharesToBeSold,
    aggregateMarketValue,
    insiderName,
    insiderFirstName: firstName,
    insiderLastName: lastName,
    positionToAdvRatio,
  };
}

/**
 * Splits a full name string into first and last names.
 */
export function splitInsiderName(fullName: string): { firstName: string; lastName: string } {
  if (!fullName) return { firstName: "", lastName: "" };
  
  // Remove multiple spaces/newlines and cleanup name
  const cleanName = fullName.replace(/\s+/g, " ").trim();
  
  if (cleanName.includes(",")) {
    const parts = cleanName.split(",");
    const lastName = titleCase(parts[0].trim());
    const rest = parts[1].trim().split(/\s+/);
    const firstName = titleCase(rest[0]);
    return { firstName, lastName };
  }
  
  const parts = cleanName.split(/\s+/).filter(p => p.length > 0);
  if (parts.length === 1) {
    return { firstName: titleCase(parts[0]), lastName: "" };
  }
  if (parts.length === 2) {
    return { firstName: titleCase(parts[0]), lastName: titleCase(parts[1]) };
  }
  
  // 3+ parts:
  // In SEC filings, names are typically "Last First [Mid]" or "First Mid Last".
  // If there are 3+ parts and no comma, check if the last token is an initial or suffix like Jr/Sr.
  const lastPart = parts[parts.length - 1];
  const isSECFormat = lastPart.length <= 2 || parts.length >= 3; 
  if (isSECFormat) {
    // SEC format "Last First Middle"
    return { firstName: titleCase(parts[1]), lastName: titleCase(parts[0]) };
  }
  
  return { firstName: titleCase(parts[0]), lastName: titleCase(parts.slice(1).join(" ")) };
}

function titleCase(s: string): string {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}
