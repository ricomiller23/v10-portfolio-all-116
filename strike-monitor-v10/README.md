# STRIKE.MONITOR — Ukraine–Russia Strike Exchange & Energy Impact Dashboard

> **Live Production Dashboard:** Open-source, light-theme OSINT tracking of strikes, air waves, deep strikes, front-line actions, and the energy infrastructure war between Ukraine and Russia across a 24-month archive (September 2024 → today).

---

## 1. Executive Summary & Product Architecture

`STRIKE.MONITOR` is an analytical data room designed for journalists, OSINT researchers, and policy analysts. Modeled after the architectural standard of `middle-east-conflict-monitor`, it enforces absolute claims discipline, honest freshness reporting, continuous 24-month historical depth, and live commodity/energy impact tracking.

### Core Architectural Principles
1. **English-Language UI & Data-Room Aesthetics**:
   - High-clarity light theme (`--bg: #FFFFFF`, `--border: #E4E9F0`, hairline borders, calm typographic hierarchy, JetBrains Mono tabular numerals).
   - Zero "war room" dark mode, zero emoji chips, zero national flags or military insignia.
2. **Dual-Zone Freshness & Refresh-On-Open**:
   - Dual clocks displayed continuously in **UTC** and **Kyiv time** (`Europe/Kyiv`).
   - Re-checks on first mount, `visibilitychange` to visible, `window.focus`, and `pageshow` (bfcache restore).
   - Freshness bar updates to the instant of the reader check; stale states (>20 min amber, >45 min red) are displayed transparently.
3. **Always Newest-First with 24-Month Archive**:
   - Live window (last 72 hours) and backfilled archive (September 2024 to present) ordered strictly newest-first.
   - Archive rows carry explicit provenance (`ingest_method: "backfill"`, `ARCHIVE` chip, historical event date vs. ingestion timestamp).
4. **Live Gas, Oil & Energy Commodity Integration**:
   - Pulls live commodity benchmarks (**Brent Crude**, **Dutch TTF Gas**, **Russian Urals**, **SPIMEX AI-95 Gasoline**, and **European Ultra-Low Sulfur Diesel**) alongside Ukrenergo grid deficit data and Russian fuel crisis status on every refresh.
5. **Claims Discipline & Anti-Laundering Engine (§9)**:
   - Every report is tagged with its **Claim Party** (`Official — Ukraine`, `Official — Russia`, `Ukrainian media`, `Russian media`, `Independent media`, `Analyst`, `OSINT / sensor`, `Social / Telegram`).
   - Official belligerent channels and Telegram channels can **never** self-promote to `Confirmed`. `Confirmed` requires ≥2 independent media wires (Reuters, AP, BBC) or verified sensor/satellite BDA (NASA FIRMS).
   - Disputed metrics render both belligerent accounts side-by-side in symmetrical columns; the system never averages them into an artificial number.
6. **Anti-Cross-Actor Merge Rule (§8)**:
   - A Ukrainian strike in Russia and a Russian strike in Ukraine are never merged, preserving distinct attribution even during simultaneous overnight waves.

---

## 2. Curated 18-Source Allowlist Roster

Every source is named, described, verified, and assigned a specific claim party and credibility tier. No anonymous aggregation is permitted.

| # | Source Name | Role / Class | Credibility Tier | Cadence | Status & Verification Note |
|---|---|---|---|---|---|
| 1 | **Warfronts (Simon Whistler)** | `analyst` (Podcast) | Tier 2 | 30 min | **Verified Live** (`feeds.megaphone.fm/warfronts`); long-form context; always `claimed_only`. |
| 2 | **The Kyiv Independent** | `ukraine_media` | Tier 1 | 10 min | Granular primary strike and deep-strike coverage in English. |
| 3 | **Ukrainska Pravda** | `ukraine_media` | Tier 1 | 10 min | Ukrainian-language primary reporting. |
| 4 | **Ukrinform** | `ukraine_media` | Tier 1 | 15 min | Ukrainian state agency; labelled as state channel, corroboration required. |
| 5 | **Reuters (via Google News RSS)** | `independent_media` | Tier 1 | 10 min | Baseline for independent confirmation and casualty verification. |
| 6 | **Associated Press (via News RSS)** | `independent_media` | Tier 1 | 15 min | Independent international wire verification. |
| 7 | **BBC News (Europe)** | `independent_media` | Tier 1 | 15 min | Verified incident reporting, BBC Verify satellite analyses. |
| 8 | **The Guardian (World)** | `independent_media` | Tier 1 | 15 min | Independent war briefings and humanitarian damage reports. |
| 9 | **Al Jazeera** | `independent_media` | Tier 1 | 15 min | Independent international wire with non-Western perspective. |
| 10 | **Institute for the Study of War (ISW)**| `analyst` | Tier 1 | Daily | Backbone of front-line terrain assessment and "no evidence observed" verification signals. |
| 11 | **The Moscow Times** | `independent_media` | Tier 2 | 15 min | Exiled independent Russian reporting on domestic fuel and infrastructure impacts. |
| 12 | **Meduza (English)** | `independent_media` | Tier 2 | 15 min | Independent Russian investigative journalism. |
| 13 | **Novaya Gazeta Europe** | `independent_media` | Tier 2 | 30 min | Investigative focus on regional governance and damage. |
| 14 | **ASTRA** | `independent_media` | Tier 2 | 30 min | Rapid reporting on regional refinery fires and drone impacts inside Russia. |
| 15 | **TASS (English)** | `russia_media` | Tier 1 | 15 min | Russian state agency; quoted verbatim, labelled, never used for launch counts. |
| 16 | **Kommersant** | `russia_media` | Tier 1 | 30 min | Russian business daily; primary source for refinery runs and domestic fuel pricing. |
| 17 | **NASA FIRMS** | `osint` | Tier 1 | 60 min | Thermal anomaly sensor detection; positive result sets `fire_detected`, negative sets nothing. |
| 18 | **ACLED** | `analyst` | Tier 1 | Daily | Conflict event dataset; licence-gated (disabled by default until licence key configured). |

---

## 3. Automated Cron Jobs (`vercel.json`)

All automated workflows run via Vercel Cron and require `Authorization: Bearer $CRON_SECRET`:

```json
{
  "crons": [
    { "path": "/api/cron/ingest",    "schedule": "*/10 * * * *" },
    { "path": "/api/cron/waves",     "schedule": "*/30 * * * *" },
    { "path": "/api/cron/recompute", "schedule": "5 * * * *" },
    { "path": "/api/cron/digest",    "schedule": "0 5 * * *" }
  ]
}
```

- `*/10 * * * *` — **Ingestion Pipeline**: Polls active RSS feeds, Google News queries, and Warfronts podcast, runs dedup and enrichment, updates live energy commodities.
- `*/30 * * * *` — **Wave Builder**: Correlates overnight strikes between 18:00 and 14:00 Kyiv time into unified `strike_waves` records.
- `5 * * * *` — **Recompute**: Recalculates 30-day KPI series, front-line tempo averages, and offline refining capacity.
- `0 5 * * *` — **Daily Digest (08:00 Kyiv)**: Sends responsive email summary via Resend only when a new wave or deep strike occurred.

---

## 4. How to Add an RSS Source (Zero Code)

To add a new RSS source to the ingestion pipeline without changing code:
1. Open `config/sources.json`.
2. Add an entry to the `rss_sources` array:
   ```json
   {
     "name": "New Source Name",
     "feed_url": "https://example.com/rss",
     "credibility_tier": "tier_1",
     "claim_party": "independent_media",
     "lang": "en",
     "enabled": true,
     "verify": true
   }
   ```
3. Commit and deploy. The ingestion engine automatically loads the updated config on the next 10-minute cycle.

---

## 5. How to Implement a New Connector in 4 Steps

1. **Create the Connector File**:
   Create `connectors/my-connector.ts` implementing the `Connector` interface:
   ```ts
   import { Connector, RawEvent } from "./types";
   export class MyConnector implements Connector {
     id = "my-connector";
     name = "My Connector";
     type = "api" as const;
     enabled = true;
     async fetchEvents(): Promise<RawEvent[]> {
       // Fetch and normalize items into RawEvent[]
       return [];
     }
   }
   ```
2. **Ensure Claim Party is Stamped**:
   Always populate `claim_party` (e.g., `independent_media`, `ukraine_official`, `russia_official`) on every emitted item.
3. **Register in Orchestrator**:
   In `lib/ingestion.ts`, import `MyConnector` and add it to `getActiveConnectors()`.
4. **Add Configuration Flag**:
   Add `{ "my_connector": { "enabled": true } }` into `config/sources.json`.

---

## 6. API Reference

All endpoints return JSON with caching headers (`Cache-Control: public, s-maxage=60, stale-while-revalidate=600`):

- `GET /api/events` — Query strikes with filters (`type`, `actor`, `oblast`, `period`, `since` for 304/fast reader re-check).
- `GET /api/energy` — Live commodity prices (Brent, TTF, Urals, AI-95) and refinery status snapshot.
- `GET /api/waves` — Overnight air attack waves with launch/interception breakdowns and disputed metrics.
- `GET /api/fronts` — Front-line axes status with ISW confirmed vs. claimed advance splits.
- `GET /api/claims` — Public ledger of contested statements and counter-claims.
- `GET /api/stats` — High-level KPI summary for the header ticker.
- `GET /api/health` — System heartbeat, connector status, and freshness monitor.
- `GET /rss.xml` — Public RSS feed publishing the last 50 verified/labelled events for journalist syndication.

---

## 7. Ethical, Safety & Legal Guardrails (§16)

1. **No Operational Security Details**: Real-time positions of active military units, aircraft, vessels, and air-defense batteries are strictly prohibited.
2. **Victims Before Belligerents**: Civilian-impact figures (casualties, power grid outages, residential damage) are prioritized as primary facts.
3. **No Claim Laundering**: Belligerent statements are preserved as claims and never converted to established facts without independent corroboration.
4. **Trauma-Aware Language**: Headlines are quoted verbatim; summaries are neutral, non-sensational factual paraphrases.
5. **Neutral Stance**: The dashboard takes no stance on territorial sovereignty or military objectives; it provides a transparent record of claims vs. verified events.

---

## 8. Sourcing Policy & Inherent Limitations

- **Belligerent Bias**: Both Ukrainian Air Force launch/interception numbers and Russian MoD briefings originate with parties to the conflict and are prone to operational information objectives. They are recorded as claims.
- **Sensor Lag**: NASA FIRMS thermal detections lag events by hours and can be obstructed by cloud cover; negative detections do not prove the absence of a strike.
- **Coverage Disparity**: English and Ukrainian sources provide higher reporting density than Russian regional outlets; this reflects media openness, not combat distribution.

---

## 9. Verification & Acceptance Testing Suite

To run the automated verification suite:
```bash
npm run test
```

### Verified Test Results:
- `tests/claims.test.ts` (5 tests passed):
  - Official Ukrainian/Russian sources cannot self-promote to `confirmed`.
  - Social / Telegram channels remain `claimed_only`.
  - Independent wires or sensor BDA enable `confirmed`.
  - Disputed metrics strictly yield `contested`.
- `tests/dedup.test.ts` (3 tests passed):
  - Anti-cross-actor merge rule strictly preserves separate records for opposing belligerents.
  - Facility identity merge correctly unions sources within 36 hours.
  - Newest-first ordering is strictly enforced.
- `tests/energy.test.ts` (2 tests passed):
  - Commodity benchmark pricing (Brent, TTF, Urals, SPIMEX AI-95) updates dynamically.
  - Refining deficit and headline impacts are delivered on every refresh.

Built with Next.js 14, TypeScript, Tailwind CSS, and Vitest.
