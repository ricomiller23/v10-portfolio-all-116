# ORBITS.WATCH
Global Space-Weather, Launch & Orbital-Traffic Monitor (Volume II, Part 17)

## Core Invariant Principles
1. **A Watch Is Not an Alert**: Watch indicates forecast conditions; Alert indicates observed disturbance.
2. **Ordinal Scales Take No Arithmetic**: NOAA scales (G1-G5, S1-S5, R1-R5) are qualitative discrete categories.
3. **Launch Schedule Confidence**: NET, target, and confirmed qualifiers are strictly preserved.
4. **Server-Side Proxy Architecture**: Upstream NOAA feeds are proxied through `/api/weather` to guarantee edge caching and prevent CORS failures.
