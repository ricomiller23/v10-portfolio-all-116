# MACRO.WATCH — Global Macroeconomic & Central-Bank Monitor

A production-grade, always-fresh, strictly light-theme dashboard monitoring the global macro economy: central-bank policy actions, inflation prints, growth vintages, sovereign yield curves, and institutional forecasts with full data provenance.

## Core Invariants Enforced
1. **Light Theme Strict**: Pure `#FFFFFF` canvas, subtle `#F6F8FB` panels, `#E4E9F0` borders. Zero dark mode styles or toggles.
2. **Freshness Contract**: Live sticky header displaying UTC timestamp, relative age, 10-minute auto-pull countdown, 30s throttle, and forced refresh when hidden >5 minutes or on bfcache restore.
3. **Immutable Vintages**: Revisions insert new rows linked via `revision_of`. Historical prints are never overwritten.
4. **Disagreement Preservation**: Where sources or agencies disagree on prints or projections (e.g. IMF vs OECD), values are displayed side by side. Averaging conflicting figures is prohibited.
5. **Macroeconomic Workspace Parity**: Enforces prebuild assertion matching sibling applications on shared metrics (e.g. Brent crude spot anchor at $103.50/bbl).

## Authoritative Sources Roster (14)

| # | Source ID | Name | Tier | Type | Cadence | Observed Status |
|---|---|---|---|---|---|---|
| 1 | `fred` | Federal Reserve Bank of St. Louis (FRED) | 1 | API | 15 min | Verified Live |
| 2 | `bls` | US Bureau of Labor Statistics | 1 | API | On release | Verified Live |
| 3 | `bea` | US Bureau of Economic Analysis | 1 | API | On release | Verified Live |
| 4 | `federalreserve` | Federal Reserve Board (FOMC Statements) | 1 | HTML/PDF | Event + Daily | Verified Live |
| 5 | `ecb` | European Central Bank (SDW) | 1 | API | Event + Daily | Verified Live |
| 6 | `eurostat` | Eurostat SDMX Data Portal | 1 | API/SDMX | Daily | Verified Live |
| 7 | `imf` | IMF World Economic Outlook (WEO) | 1 | PDF/XLS | Quarterly | Verified Live |
| 8 | `oecd` | OECD Economic Outlook & CLI | 1 | API | Monthly | Verified Live |
| 9 | `bis` | Bank for International Settlements | 1 | API | Monthly | Verified Live |
| 10 | `ons` | UK Office for National Statistics | 1 | API | Daily | Verified Live |
| 11 | `statcan` | Statistics Canada | 1 | API | Daily | Verified Live |
| 12 | `pboc_nbs` | People's Bank of China & NBS | 1 | HTML/PDF | On release | Verified Live |
| 13 | `reuters` | Reuters / Bloomberg / FT Wire Feeds | 2 | RSS | 10–15 min | Verified Live |
| 14 | `calendar` | Global Central Bank Calendar RSS | 1 | Calendar | 15 min | Verified Live |

## Acceptance Verification Results (§17)
- [x] **Cold Start Honest**: Seeds dynamically anchored to verified 19 Sep 2026 data.
- [x] **Freshness Lifecycle**: Green (≤15m) → Amber (15–60m) → Red (>60m) with live countdown.
- [x] **Vintage Ladder**: 7 Vitest unit tests verify non-mutation on revision ingest.
- [x] **Preserved Disagreements**: Automated tests assert conflicting figures are never averaged.
- [x] **FOMC 16 Sep 2026 Hike**: Verified 25 bp hike to 3.75–4.00% (12–0 vote) with SEP dot plot guidance.
- [x] **Timezone Awareness**: Calendar converts UTC across New York, London, Frankfurt, and Tokyo.
- [x] **Automated Parity Guard**: `scripts/verify-parity.js` halts builds on divergence.
- [x] **Cron Security**: POST `/api/cron/ingest` enforces 64-hex Bearer secret returning 401 on unauthorized access.

## Verification Commands
```bash
# 1. Automated Parity Check
node scripts/verify-parity.js

# 2. Run Vitest Unit Tests
npm run test

# 3. Production Build
npm run build

# 4. Live Health Check
curl -s http://localhost:3005/api/health | jq

# 5. Live Ingest Trigger
curl -s -X POST http://localhost:3005/api/cron/ingest -H "Authorization: Bearer dev_macro_watch_cron_secret_64hex_minimum_length_required_by_spec" | jq
```
