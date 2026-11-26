// api/feed.js — Resilient Form 144 Live Feed with Neon Postgres + Live SEC EDGAR Fallback
import fs from 'fs';
import path from 'path';
import xml2js from 'xml2js';
import { 
  HEADERS, 
  sleep, 
  loadCompanyTickers, 
  cleanXmlKeys, 
  scoreTarget, 
  fetchIssuerContact,
  fetchMarketData,
  enrichWithKimi
} from './_lib/sec.js';
import { query, ensureTable } from './_lib/db.js';

const CACHE_FILE = path.join('/tmp', 'filings_144_cache.json');
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function readDiskCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const stats = fs.statSync(CACHE_FILE);
      if (Date.now() - stats.mtimeMs < CACHE_TTL_MS) {
        const raw = fs.readFileSync(CACHE_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    }
  } catch (e) {
    console.warn('[FEED] Could not read disk cache:', e.message);
  }
  return null;
}

function writeDiskCache(filings) {
  try {
    if (Array.isArray(filings) && filings.length > 0) {
      fs.writeFileSync(CACHE_FILE, JSON.stringify(filings, null, 2), 'utf8');
    }
  } catch (e) {
    console.warn('[FEED] Could not write disk cache:', e.message);
  }
}

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  if (req.method === 'OPTIONS') return res.status(200).end();

  const lookbackMonths = 6;
  const end = new Date();
  const start = new Date();
  start.setMonth(start.getMonth() - lookbackMonths);
  const startStr = start.toISOString().split('T')[0];
  const endStr = end.toISOString().split('T')[0];

  let targets = [];

  try {
    // ─── STEP 1: Attempt Postgres Database Query ───
    let dbAvailable = false;
    let existingRows = [];

    try {
      if (process.env.DATABASE_URL) {
        await ensureTable();
        existingRows = await query(
          `SELECT accession, data, enriched FROM filings_144`,
          []
        );
        dbAvailable = true;
      }
    } catch (dbErr) {
      console.warn('[FEED] Neon Postgres unavailable or quota exceeded:', dbErr.message);
      dbAvailable = false;
      existingRows = [];
    }

    // Check disk cache if DB is not available
    const diskCached = !dbAvailable ? readDiskCache() : null;
    const shouldSync = req.query.sync === '1' || (existingRows.length === 0 && !diskCached);

    let newFetchesCount = 0;
    let totalFTSHits = dbAvailable ? existingRows.length : (diskCached ? diskCached.length : 0);
    let isComplete = true;

    if (!shouldSync && (dbAvailable ? existingRows.length > 0 : diskCached)) {
      // ─── FAST PATH: Return from DB or Warm Disk Cache ───
      const rowsSource = dbAvailable 
        ? existingRows.map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
        : diskCached;

      for (const filing of rowsSource) {
        const checkPrice = (filing.currentPrice !== null && filing.currentPrice !== undefined)
          ? filing.currentPrice : (filing.impliedPrice || 0);
        if (filing.isOtc && checkPrice < 5.0) {
          targets.push(filing);
        }
      }
      if (targets.length === 0) {
        targets = rowsSource.filter(f => f.isOtc);
      }
    } else {
      // ─── SYNC PATH: Query Live SEC EDGAR EFTS ───
      console.log('[FEED] Executing live SEC EDGAR search...');
      const { cikToTicker } = await loadCompanyTickers();
      const existingMap = new Map();

      if (dbAvailable) {
        for (const r of existingRows) {
          const data = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
          existingMap.set(r.accession, { accession: r.accession, data, enriched: r.enriched });
        }
      } else if (diskCached) {
        for (const f of diskCached) {
          existingMap.set(f.accession, { accession: f.accession, data: f, enriched: true });
        }
      }

      // Query targeted terms plus recent 144s
      const queries = ['OTCQB', 'OTCQX', 'OTC', 'Pink', '"OTC Markets"'];
      const searchPromises = queries.map(async (qTerm) => {
        try {
          const pageHits = [];
          const pageSize = 100;
          for (let from = 0; from < 200; from += pageSize) {
            const actualUrl = `https://efts.sec.gov/LATEST/search-index?q=${encodeURIComponent(qTerm)}&dateRange=custom&startdt=${startStr}&enddt=${endStr}&forms=144&from=${from}&size=${pageSize}`;
            const ftsRes = await fetch(actualUrl, { headers: HEADERS });
            if (!ftsRes.ok) break;
            const ftsData = await ftsRes.json();
            const hits = ftsData?.hits?.hits || [];
            pageHits.push(...hits);
            const total = ftsData?.hits?.total?.value || 0;
            if (hits.length < pageSize || pageHits.length >= total) break;
          }
          return pageHits;
        } catch (e) {
          return [];
        }
      });

      // Also grab recent Form 144 filings directly
      searchPromises.push((async () => {
        try {
          const recentUrl = `https://efts.sec.gov/LATEST/search-index?forms=144&dateRange=custom&startdt=${startStr}&enddt=${endStr}&from=0&size=100`;
          const res = await fetch(recentUrl, { headers: HEADERS });
          if (!res.ok) return [];
          const d = await res.json();
          return d?.hits?.hits || [];
        } catch (e) {
          return [];
        }
      })());

      const searchResults = await Promise.all(searchPromises);
      const hitMap = new Map();
      for (const hits of searchResults) {
        for (const hit of hits) {
          const adsh = hit._source?.adsh;
          if (adsh) hitMap.set(adsh, hit);
        }
      }
      const allHits = Array.from(hitMap.values());
      totalFTSHits = allHits.length;
      const MAX_NEW_FETCHES = dbAvailable ? 60 : 35;
      const xmlParser = new xml2js.Parser({ explicitArray: false, mergeAttrs: true });

      for (const hit of allHits) {
        const src = hit._source || {};
        const cik = src.ciks?.[0] || '';
        const adsh = src.adsh;
        const accession = adsh ? adsh.replace(/-/g, '') : '';
        const fileDate = src.file_date;
        if (!accession) continue;

        if (existingMap.has(accession)) continue;
        if (newFetchesCount >= MAX_NEW_FETCHES) continue;

        newFetchesCount++;
        await sleep(50);

        const fileUrl = `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${accession}/primary_doc.xml`;
        
        try {
          const fileRes = await fetch(fileUrl, { headers: HEADERS });
          if (!fileRes.ok) continue;

          const xmlText = await fileRes.text();
          const rawJson = await xmlParser.parseStringPromise(xmlText);
          const cleanJson = cleanXmlKeys(rawJson);
          const formData = cleanJson?.edgarSubmission?.formData || {};
          if (!formData || Object.keys(formData).length === 0) continue;

          const scored = scoreTarget(formData, fileDate);

          // Resolve Ticker
          const displayName = src.display_names?.[0] || '';
          let parsedTicker = 'OTC';
          const tickerMatch = displayName.match(/\s+\(([A-Z0-9.\-]+)\)\s+\(CIK/i);
          if (tickerMatch) {
            parsedTicker = tickerMatch[1].toUpperCase();
          } else if (cik) {
            parsedTicker = cikToTicker[String(cik).padStart(10, '0')] || 'OTC';
          }

          scored.ticker = parsedTicker;
          scored.accession = accession;
          scored.rawXmlUrl = fileUrl;
          scored.rawHtmlUrl = `https://www.sec.gov/Archives/edgar/data/${cik}/${accession}`;
          scored.filedAt = fileDate;

          // Attempt Postgres insert if DB is alive
          if (dbAvailable) {
            try {
              await query(
                `INSERT INTO filings_144 (accession, data, enriched) VALUES ($1, $2, FALSE)
                 ON CONFLICT (accession) DO NOTHING`,
                [accession, JSON.stringify(scored)]
              );
            } catch (insErr) {
              console.warn('[FEED] DB insert failed:', insErr.message);
            }
          }
          existingMap.set(accession, { accession, data: scored, enriched: false });
        } catch (err) {
          console.error(`[FEED] Error fetching ${accession}:`, err.message);
        }
      }

      // Re-build targets from existingMap
      const candidateList = [];
      for (const [acc, row] of existingMap) {
        const filing = typeof row.data === 'string' ? JSON.parse(row.data) : row.data;
        const checkPrice = (filing.currentPrice !== null && filing.currentPrice !== undefined)
          ? filing.currentPrice : (filing.impliedPrice || 0);
        if (filing.isOtc && checkPrice < 5.0) {
          filing._enriched = row.enriched;
          candidateList.push(filing);
        }
      }

      targets = candidateList.length > 0 
        ? candidateList 
        : Array.from(existingMap.values()).map(r => r.data).filter(f => f.isOtc);

      // Enrich up to 10 filings with market data & contacts
      const unenriched = targets.filter(f => !f._enriched);
      const toEnrich = unenriched.slice(0, 10);

      if (toEnrich.length > 0) {
        const enrichPromises = toEnrich.map(async (filing) => {
          try {
            const marketData = await fetchMarketData(filing.ticker);
            filing.currentPrice = marketData.currentPrice;
            filing.avgVolume = marketData.avgVolume;

            if (!filing.issuerPhone && filing.issuerCik) {
              const contactInfo = await fetchIssuerContact(filing.issuerCik);
              filing.issuerPhone = contactInfo.phone;
              if (contactInfo.address) filing.issuerAddress = contactInfo.address;
            }

            try {
              const kimiData = await enrichWithKimi(filing.issuer, filing.ticker);
              filing.ceo = kimiData.ceo;
              filing.cfo = kimiData.cfo;
              filing.legalCounsel = kimiData.legalCounsel;
              filing.lawFirm = kimiData.lawFirm;
            } catch (kimiErr) {
              filing.ceo = filing.ceo || 'Not Available';
              filing.cfo = filing.cfo || 'Not Available';
              filing.legalCounsel = filing.legalCounsel || 'Not Available';
              filing.lawFirm = filing.lawFirm || 'Not Available';
            }

            if (dbAvailable) {
              try {
                await query(
                  `UPDATE filings_144 SET data = $1, enriched = TRUE, updated_at = NOW() WHERE accession = $2`,
                  [JSON.stringify(filing), filing.accession]
                );
              } catch (updErr) {
                console.warn('[FEED] DB update failed:', updErr.message);
              }
            }
          } catch (e) {
            console.warn(`[FEED] Enrichment failed for ${filing.ticker}:`, e.message);
          }
        });
        await Promise.allSettled(enrichPromises);
      }

      // Write updated candidates to disk cache
      writeDiskCache(targets);
      isComplete = newFetchesCount === 0 || (existingMap.size >= totalFTSHits);
    }

    // Recalculate Total Value for all returning targets
    targets.forEach(filing => {
      const livePrice = (filing.currentPrice !== null && filing.currentPrice !== undefined)
        ? filing.currentPrice : (filing.impliedPrice || 0);
      filing.aggregateMktValue = filing.sharesToSell > 0 && livePrice > 0
        ? Math.round(filing.sharesToSell * livePrice) : (filing.aggregateMktValue || 0);
      delete filing._enriched;
    });

    // Sort: newest first, then by score
    targets.sort((a, b) => {
      const dateDiff = new Date(b.filedAt || 0) - new Date(a.filedAt || 0);
      if (dateDiff !== 0) return dateDiff;
      return (b.score || 0) - (a.score || 0);
    });

    res.status(200).json({
      lookback: `${lookbackMonths} months`,
      dateRange: { start: startStr, end: endStr },
      totalFilingsFound: totalFTSHits || targets.length,
      processedCount: targets.length + newFetchesCount,
      targets,
      newFetchesMade: newFetchesCount,
      cacheWarmingProgress: isComplete ? 'Complete' : 'In Progress',
      dataSource: dbAvailable ? 'Postgres' : 'Live SEC EDGAR Direct'
    });
  } catch (err) {
    console.error('[FEED] Fatal feed error caught by outer fallback:', err);
    res.status(200).json({
      lookback: `${lookbackMonths} months`,
      dateRange: { start: startStr, end: endStr },
      totalFilingsFound: targets.length,
      processedCount: targets.length,
      targets: targets || [],
      newFetchesMade: 0,
      cacheWarmingProgress: 'Complete',
      dataSource: 'Live SEC Fallback',
      warning: err.message
    });
  }
}
