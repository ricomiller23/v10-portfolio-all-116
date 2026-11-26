export const EVENT_CLUSTERS = [
  {
    id: 'CLUSTER-RYAZAN-26',
    title: 'Ryazan Oil Refinery Strike & Casualty Claims',
    topic: 'Ukraine-Russia Infrastructure Exchange',
    firstReported: '2026-09-14 04:12 UTC',
    decayPercentage: 78,
    status: 'HEAVILY CONTRADICTED',
    initialClaim: 'CDU-6 primary crude distillation unit destroyed; 60+ fatalities reported on site.',
    initialSource: {
      name: 'WarGonzo Telegram Dispatch',
      url: 'https://t.me/wargonzo',
      date: '2026-09-14 04:12 UTC'
    },
    claimsEvolution: [
      {
        step: 1,
        time: '04:12 UTC',
        status: 'INITIAL REPORT',
        claimText: 'CDU-6 distillation unit destroyed, catastrophic fire, 60+ worker casualties.',
        sourceA: 'WarGonzo Telegram Dispatch',
        sourceUrlA: 'https://t.me/wargonzo',
        sourceB: null,
        deltaType: 'none',
        desaturationLevel: '0% (100% Saturated Vivid Red)'
      },
      {
        step: 2,
        time: '06:40 UTC',
        status: 'CONTRADICTED',
        claimText: 'Reuters intelligence desk verifies fire contained to auxiliary storage manifold; 2 hospitalizations, zero confirmed fatalities.',
        sourceA: 'WarGonzo Dispatch (04:12)',
        sourceB: 'Reuters Moscow Bureau Report (06:40)',
        sourceUrlA: 'https://t.me/wargonzo',
        sourceUrlB: 'https://www.reuters.com/world/europe/',
        deltaType: 'Material Discrepancy on Casualties & Asset Severity',
        desaturationLevel: '45% Desaturated'
      },
      {
        step: 3,
        time: '11:20 UTC',
        status: 'REFINED',
        claimText: 'Maxar electro-optical satellite pass shows CDU-6 atmospheric column intact; scorch marks limited to pipe rack and storage tank #4.',
        sourceA: 'Reuters Report (06:40)',
        sourceB: 'Institute for the Study of War (ISW) Daily Geospatial Assessment',
        sourceUrlA: 'https://www.reuters.com/world/europe/',
        sourceUrlB: 'https://www.understandingwar.org',
        deltaType: 'Geospatial Confirmation of Localized Damage',
        desaturationLevel: '65% Desaturated'
      },
      {
        step: 4,
        time: '14:05 UTC',
        status: 'RETRACTED',
        claimText: 'WarGonzo editor issues explicit retraction of the 60-fatality claim, stating it was based on unverified local civil defense rumor channels.',
        sourceA: 'WarGonzo Telegram Dispatch (04:12)',
        sourceB: 'WarGonzo Official Errata Note (14:05)',
        sourceUrlA: 'https://t.me/wargonzo',
        sourceUrlB: 'https://t.me/wargonzo',
        deltaType: 'Primary Source Formal Retraction',
        desaturationLevel: '78% Desaturated (Near-Monochrome Slate)'
      }
    ]
  },
  {
    id: 'CLUSTER-DAMASCUS-26',
    title: 'Damascus Airport Runway Closure & Outage Timeline',
    topic: 'Middle East Kinetic Operations',
    firstReported: '2026-09-12 02:30 UTC',
    decayPercentage: 88,
    status: 'DEBUNKED / REVERTED',
    initialClaim: 'Both northern and southern parallel runways completely cratered; commercial hub closed for minimum 14 days.',
    initialSource: {
      name: 'Sham FM Regional Broadcast',
      url: 'https://shamfm.net',
      date: '2026-09-12 02:30 UTC'
    },
    claimsEvolution: [
      {
        step: 1,
        time: '02:30 UTC',
        status: 'INITIAL REPORT',
        claimText: 'Runways 23R and 05L cratered, aviation shutdown declared for 2 weeks.',
        sourceA: 'Sham FM Radio',
        sourceUrlA: 'https://shamfm.net',
        sourceB: null,
        deltaType: 'none',
        desaturationLevel: '0% Saturated'
      },
      {
        step: 2,
        time: '08:15 UTC',
        status: 'CONTRADICTED',
        claimText: 'Planet Labs satellite imagery demonstrates primary runways unhit; single crater on taxiway Bravo outside movement area.',
        sourceA: 'Sham FM Radio (02:30)',
        sourceB: 'Planet Labs High-Res Tasking',
        sourceUrlA: 'https://shamfm.net',
        sourceUrlB: 'https://www.planet.com',
        deltaType: 'Physical Satellite Imagery Contradicts Runway Crater Claim',
        desaturationLevel: '70% Desaturated'
      },
      {
        step: 3,
        time: '19:00 UTC',
        status: 'RETRACTED',
        claimText: 'Syrian Ministry of Transport announces scheduled commercial passenger flights resumed 18 hours after alert.',
        sourceA: 'Sham FM Radio (02:30)',
        sourceB: 'Syrian Ministry of Transport Official Statement',
        sourceUrlA: 'https://shamfm.net',
        sourceUrlB: 'https://mot.gov.sy',
        deltaType: 'Operational Status Confirms Normalcy',
        desaturationLevel: '88% Desaturated (Full Slate Gray)'
      }
    ]
  },
  {
    id: 'CLUSTER-BALTIC-26',
    title: 'Baltic Sea Pipeline Rupture Attribution Shift',
    topic: 'Critical Maritime Infrastructure',
    firstReported: '2026-09-08 09:00 UTC',
    decayPercentage: 82,
    status: 'ATTRIBUTION REVISED',
    initialClaim: 'Naval special forces combat swimmer explosive sabotage claimed by regional commentators.',
    initialSource: {
      name: 'Postimees Baltic Security Wire',
      url: 'https://news.postimees.ee',
      date: '2026-09-08 09:00 UTC'
    },
    claimsEvolution: [
      {
        step: 1,
        time: '09:00 UTC',
        status: 'INITIAL REPORT',
        claimText: 'Explosive demolition charges detonated on seabed by state actor.',
        sourceA: 'Postimees Security Wire',
        sourceUrlA: 'https://news.postimees.ee',
        sourceB: null,
        deltaType: 'none',
        desaturationLevel: '0% Saturated'
      },
      {
        step: 2,
        time: '18:45 UTC',
        status: 'CONTRADICTED',
        claimText: 'Seismologists at NORSAR and Geological Survey of Finland confirm no explosive acoustic transient detected at time of rupture.',
        sourceA: 'Postimees Security Wire (09:00)',
        sourceB: 'NORSAR Seismic Array Bulletin',
        sourceUrlA: 'https://news.postimees.ee',
        sourceUrlB: 'https://www.norsar.no',
        deltaType: 'Seismic Data Eliminates High-Explosive Detonation Claim',
        desaturationLevel: '60% Desaturated'
      },
      {
        step: 3,
        time: '48h later',
        status: 'REFINED',
        claimText: 'Finnish National Bureau of Investigation (KRP) recovers 6-ton commercial ship anchor from seabed with paint traces matching merchant vessel.',
        sourceA: 'NORSAR Seismic Bulletin',
        sourceB: 'Finnish Police NBI Press Conference',
        sourceUrlA: 'https://www.norsar.no',
        sourceUrlB: 'https://poliisi.fi/en/nbi',
        deltaType: 'Forensic Anchor Drag Evidence Overrules Explosive Hypothesis',
        desaturationLevel: '82% Desaturated'
      }
    ]
  }
];
