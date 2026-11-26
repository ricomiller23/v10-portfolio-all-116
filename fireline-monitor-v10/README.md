# FIRELINE
## Global Wildfire, Smoke & Extreme-Heat Monitor

A light-theme, always-fresh public data monitor tracking active fires, burned acreage/hectares, smoke, and air quality in the agencies' own units.

### Core Invariants
1. **Hotspots ≠ Fires:** Hotspot detections (satellite 375m thermal pixels) and named active fire incidents are kept strictly separate.
2. **Unit Invariant:** Acres are never added to hectares without conversion (1 ha = 2.47105 acres). Enforced via branded types and runtime guards.
3. **Provisional Active Estimates:** Active fires display the Provisional chip until post-incident final mapping.
4. **Air Quality Scales:** Scale name is explicitly rendered on every reading (US EPA AQI, EU EAQI, PM2.5 µg/m³).
5. **Light theme only:** Zero dark mode or `prefers-color-scheme`.
