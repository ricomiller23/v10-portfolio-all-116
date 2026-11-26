# OUTBREAK.WATCH
## Global Public-Health & Outbreak Surveillance Monitor

A light-theme, always-fresh public-data dashboard tracking active infectious disease events with strict case definition isolation.

### Correctness Invariants
1. **Light theme only:** White `#FFFFFF` canvas, subtle `#F6F8FB` panels. Zero dark mode or `prefers-color-scheme`.
2. **Case definitions isolated:** `confirmed`, `probable`, and `suspected` are separate columns and are never collapsed.
3. **Disagreement displayed visibly:** Different authorities reporting differing counts are shown side-by-side with citations; never averaged.
4. **Species precision:** Pathogen taxonomy tracks species (*Bundibugyo virus* ≠ *Zaire ebolavirus*).
5. **Freshness contract:** Live refresh on mount, visibilitychange, focus, pageshow, with 30s throttle.

### Verified Sources
| # | Source | Tier | Kind | URL | Cadence | Status |
|---|---|---|---|---|---|---|
| 1 | WHO Disease Outbreak News | A | html | https://www.who.int/emergencies/disease-outbreak-news | daily-ish | Enabled |
| 2 | WHO Global Cholera Dashboard | A | dashboard | https://who-global-cholera-and-awd-dashboard-1-who.hub.arcgis.com/ | weekly | Enabled |
| 3 | WHO Mpox Hub | A | html | https://www.who.int/emergencies/situations/mpox-outbreak | weekly | Enabled |
| 4 | CDC Outbreak List | A | html | https://www.cdc.gov/outbreaks/index.html | daily | Enabled |
| 5 | CDC Measles | A | html | https://www.cdc.gov/measles/data-research/index.html | weekly | Enabled |
| 6 | ECDC Cholera Monthly | A | html | https://www.ecdc.europa.eu/en/all-topics-z/cholera/surveillance-and-disease-data/cholera-monthly | monthly | Enabled |
| 7 | PAHO Alerts | A | html | https://www.paho.org/en/topics/epidemic-alert-and-response | weekly | Enabled |
| 8 | Africa CDC | A | html | https://africacdc.org/ | weekly | Enabled |
| 9 | UKHSA Monitoring | A | html | https://www.gov.uk/government/collections/outbreaks-under-monitoring-in-2026 | weekly | Enabled |
| 10 | ProMED-mail | B | rss | https://promedmail.org/ | realtime | Enabled |
| 11 | ReliefWeb API | B | api | https://api.reliefweb.int/v1/reports | realtime | Enabled |
| 12 | ESCMID Epi Alert | B | html | https://www.escmid.org/science-research/emerging-infections/epi-alert/ | weekly | Enabled |
| 13 | Iowa CEID Outbreaks | B | html | https://ceid.public-health.uiowa.edu/recent-outbreaks-of-infectious-diseases-around-the-world/ | weekly | Enabled |
| 14 | WHO FluNet | A | api | https://www.who.int/tools/flunet | weekly | Enabled |
| 15 | MSF Outbreak News | B | rss | https://www.msf.org/ | realtime | Enabled |
| 16 | WHO EWARS | A | html | https://www.who.int/emergencies/surveillance | weekly | Disabled (§7 protocol) |
| 17 | ECDC CDTR | A | html | https://www.ecdc.europa.eu/en/publications-data | weekly | Enabled |
