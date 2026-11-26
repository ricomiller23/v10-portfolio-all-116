import fs from "fs";
import path from "path";
import { fetchLatestFilings, parseEntryDetails } from "./fetchFilings";
import { getOtcData, mapToMarketTier } from "./otc-universe";
import { getReadableFilingUrl } from "./urls";

export interface FallbackFiling {
  id: string;
  accessionNumber: string;
  formType: string;
  filedAt: string | Date;
  score: number;
  hasAgedDebt: boolean;
  hasRestricted: boolean;
  has3a10: boolean;
  primaryDocUrl: string;
  rawHtmlUrl: string;
  Issuer: {
    id: string;
    cik: string;
    name: string;
    ticker: string;
    marketTier: string;
  };
  Insider: {
    id: string;
    cik: string;
    fullName: string;
    city?: string;
    state?: string;
    phone?: string | null;
  };
  Transaction?: any[];
  RestrictedShareLot?: any[];
  AgedDebt?: any[];
}

const CACHE_FILE = path.join("/tmp", "edgar-scout-filings-cache.json");

function getGistConfig() {
  const token = process.env.GITHUB_CRM_TOKEN;
  const gistId = process.env.GITHUB_GIST_ID || "7813e9e3abd1adbead15122bbd73ba5a";
  return { token, gistId };
}

export function readLocalCache(): FallbackFiling[] {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const data = fs.readFileSync(CACHE_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("[liveFallback] Read local cache error:", e);
  }
  return [];
}

export function writeLocalCache(filings: FallbackFiling[]) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(filings, null, 2), "utf-8");
  } catch (e) {
    console.error("[liveFallback] Write local cache error:", e);
  }
}

export async function getCloudStoredFilings(): Promise<FallbackFiling[]> {
  const { token, gistId } = getGistConfig();
  if (token && gistId) {
    try {
      const res = await fetch(`https://api.github.com/gists/${gistId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "Edgar-Insider-Scout",
        },
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        const content = data.files?.["filings.json"]?.content;
        if (content) {
          const list: FallbackFiling[] = JSON.parse(content);
          writeLocalCache(list);
          return list;
        }
      }
    } catch (e) {
      console.error("[liveFallback] Gist fetch error:", e);
    }
  }
  return readLocalCache();
}

export async function saveToCloudStore(filings: FallbackFiling[]): Promise<void> {
  writeLocalCache(filings);
  const { token, gistId } = getGistConfig();
  if (token && gistId) {
    try {
      await fetch(`https://api.github.com/gists/${gistId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "Edgar-Insider-Scout",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          files: {
            "filings.json": {
              content: JSON.stringify(filings.slice(0, 300), null, 2),
            },
          },
        }),
      });
    } catch (e) {
      console.error("[liveFallback] Gist patch error:", e);
    }
  }
}

/**
 * Fetch live filings directly from the SEC EDGAR Atom feeds
 */
export async function fetchLiveFilingsFromSec(formCategory?: string | null): Promise<FallbackFiling[]> {
  let feedsToFetch = ["", "3", "4", "SC 13D", "S-1", "8-K", "144"];
  if (formCategory === "FORM_3" || formCategory === "3") feedsToFetch = ["3", ""];
  else if (formCategory === "FORM_4" || formCategory === "4") feedsToFetch = ["4", ""];
  else if (formCategory === "S1") feedsToFetch = ["S-1", ""];
  else if (formCategory === "13D") feedsToFetch = ["SC 13D", "SC 13G", ""];

  console.log(`[liveFallback] Fetching live feeds from SEC EDGAR: ${feedsToFetch.join(", ")}`);
  const results = await Promise.all(feedsToFetch.map((f) => fetchLatestFilings(f)));
  const allEntries = results.flat();

  const currentStored = await getCloudStoredFilings();
  const existingMap = new Map<string, FallbackFiling>();
  currentStored.forEach((f) => existingMap.set(f.accessionNumber, f));

  for (const entry of allEntries) {
    const parsed = parseEntryDetails(entry);
    if (!parsed || !parsed.accNo) continue;
    if (existingMap.has(parsed.accNo)) continue;

    const formType = parsed.type;
    const otc = getOtcData(parsed.cik, parsed.companyName);

    let score = 55;
    if (formType.startsWith("4")) score = 88;
    else if (formType.startsWith("3")) score = 72;
    else if (formType.startsWith("S-1") || formType === "S1") score = 94;
    else if (formType.includes("13D")) score = 82;
    else if (formType.includes("144")) score = 85;
    else if (formType.includes("8-K")) score = 65;

    const summaryText = typeof entry.summary === "string" ? entry.summary : (entry.summary?.["#text"] || "");
    const summaryLower = summaryText.toLowerCase();

    const is3a10 =
      formType.includes("8-K") ||
      parsed.companyName.toLowerCase().includes("settlement") ||
      summaryLower.includes("3(a)(10)") ||
      false;

    const isDebt =
      formType.includes("10-Q") ||
      formType.includes("8-K") ||
      summaryLower.includes("debt") ||
      false;

    const isRestricted =
      formType.includes("144") ||
      formType.includes("S-1") ||
      summaryLower.includes("restricted") ||
      false;

    const newFiling: FallbackFiling = {
      id: parsed.accNo,
      accessionNumber: parsed.accNo,
      formType: formType,
      filedAt: parsed.filedAt instanceof Date ? parsed.filedAt.toISOString() : String(parsed.filedAt),
      score,
      hasAgedDebt: isDebt,
      hasRestricted: isRestricted,
      has3a10: is3a10,
      primaryDocUrl: getReadableFilingUrl({ accessionNumber: parsed.accNo, cik: parsed.cik, formType }),
      rawHtmlUrl: getReadableFilingUrl({ accessionNumber: parsed.accNo, cik: parsed.cik, formType: "INDEX" }),
      Issuer: {
        id: `iss_${parsed.cik}`,
        cik: parsed.cik,
        name: parsed.companyName,
        ticker: otc?.ticker || "OTC",
        marketTier: otc ? mapToMarketTier(otc.tier) : "PINK_CURRENT",
      },
      Insider: {
        id: `ins_${parsed.cik}`,
        cik: parsed.cik,
        fullName: parsed.companyName,
        city: "",
        state: "",
      },
      Transaction: [],
      RestrictedShareLot: [],
      AgedDebt: [],
    };

    existingMap.set(parsed.accNo, newFiling);
  }

  const merged = Array.from(existingMap.values());
  merged.sort(
    (a, b) => new Date(b.filedAt).getTime() - new Date(a.filedAt).getTime()
  );

  // Async save to cloud store
  saveToCloudStore(merged).catch((e) => console.error("[liveFallback] Background save error:", e));

  return merged;
}

/**
 * Filter and paginate fallback filings
 */
export function filterFallbackFilings(
  filings: FallbackFiling[],
  options: {
    form?: string | null;
    filter?: string | null;
    cik?: string | null;
    query?: string | null;
    limit?: number;
    cursor?: string | null;
  }
) {
  const { form, filter, cik, query, limit = 20, cursor } = options;
  let result = [...filings];

  // 1. Form Filter
  if (form) {
    if (form === "FORM_3" || form === "F3" || form === "3") {
      result = result.filter((f) => f.formType === "3" || f.formType === "FORM_3" || f.formType.startsWith("3/"));
    } else if (form === "FORM_4" || form === "F4" || form === "4") {
      result = result.filter((f) => f.formType === "4" || f.formType === "FORM_4" || f.formType.startsWith("4/"));
    } else if (form === "S1") {
      result = result.filter((f) => f.formType === "S-1" || f.formType === "S1" || f.formType.startsWith("S-1/"));
    } else if (form === "13D") {
      result = result.filter((f) => f.formType.includes("13D") || f.formType.includes("13G"));
    } else {
      result = result.filter((f) => f.formType === form);
    }
  }

  // 2. Trait Filter
  if (filter === "debt") {
    result = result.filter((f) => f.hasAgedDebt);
  } else if (filter === "restricted") {
    result = result.filter((f) => f.hasRestricted);
  } else if (filter === "3a10") {
    result = result.filter((f) => f.has3a10);
  } else if (filter === "today") {
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    result = result.filter((f) => new Date(f.filedAt).getTime() >= cutoff);
  }

  // 3. CIK Filter
  if (cik) {
    const cleanCik = cik.trim().replace(/^0+/, "");
    result = result.filter((f) => {
      const iCik = (f.Insider?.cik || "").replace(/^0+/, "");
      const issCik = (f.Issuer?.cik || "").replace(/^0+/, "");
      return iCik === cleanCik || issCik === cleanCik;
    });
  }

  // 4. Search Query
  if (query && query.trim()) {
    const q = query.toLowerCase();
    result = result.filter(
      (f) =>
        f.Issuer?.name?.toLowerCase().includes(q) ||
        f.Issuer?.ticker?.toLowerCase().includes(q) ||
        f.Insider?.fullName?.toLowerCase().includes(q) ||
        f.formType?.toLowerCase().includes(q)
    );
  }

  // 5. Cursor Pagination
  let startIndex = 0;
  if (cursor) {
    const cursorIdx = result.findIndex((f) => f.id === cursor);
    if (cursorIdx >= 0) {
      startIndex = cursorIdx + 1;
    }
  }

  const paged = result.slice(startIndex, startIndex + limit);
  const nextItem = result[startIndex + limit];
  const nextCursor = nextItem ? nextItem.id : null;

  return { data: paged, nextCursor, total: result.length };
}
