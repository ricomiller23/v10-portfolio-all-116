export const REGIONS = [
  { id: 'baltic', name: 'Baltic Sea & Gulf of Finland', code: 'BALTIC', coords: [59.4, 24.5], zoom: 6, status: 'ELEVATED' },
  { id: 'redsea', name: 'Red Sea & Bab al-Mandab', code: 'RED-SEA', coords: [14.0, 42.5], zoom: 5, status: 'CRITICAL' },
  { id: 'blacksea', name: 'Black Sea & Danube Estuary', code: 'BLACK-SEA', coords: [44.0, 34.0], zoom: 6, status: 'ACTIVE' },
  { id: 'taiwan', name: 'Taiwan Strait & Bashi Channel', code: 'TAIWAN-STR', coords: [24.0, 120.5], zoom: 6, status: 'WATCH' }
];

export const SIGNALS = [
  // RED SEA CONVERGENCE
  {
    id: 'SIG-RS-001',
    regionId: 'redsea',
    type: 'cable',
    title: 'AAE-1 & Seacom Subsea Cable Severance in Southern Red Sea',
    date: '2026-09-14',
    source: 'Submarine Cable Networks / HGC Global Communications',
    sourceUrl: 'https://www.submarinecablenetworks.com/news',
    details: 'Physical cut confirmed across 4 major subsea telecom lines traversing the Bab al-Mandab strait (Asia-Africa-Europe 1, Seacom, Europe India Gateway). Estimated 25% traffic rerouted around Cape of Good Hope.',
    verified: true,
    severity: 'HIGH'
  },
  {
    id: 'SIG-RS-002',
    regionId: 'redsea',
    type: 'navarea',
    title: 'NAVAREA IX Bulletin 312/26: Unexploded Ordnance & Drifting Mines',
    date: '2026-09-12',
    source: 'Pakistan Hydrographic Dept / UKMTO',
    sourceUrl: 'https://www.ukmto.org',
    details: 'NAVAREA IX 312/26. SOUTHERN RED SEA. VICINITY OF HANISH ISLANDS (13-45N 042-45E). REPORTS OF MULTIPLE DRIFTING HAZARDS AND MISSILE DEBRIS FOLLOWING HOSTILE STRIKE. VESSELS ADVISED TO MAINTAIN VIGILANT RADAR WATCH.',
    verified: true,
    severity: 'CRITICAL'
  },
  {
    id: 'SIG-RS-003',
    regionId: 'redsea',
    type: 'gps',
    title: 'Widespread AIS & GPS Position Spoofing Near Yemeni Coastline',
    date: '2026-09-11',
    source: 'Maritime Executive & Commercial Shipping Advisory',
    sourceUrl: 'https://maritime-executive.com',
    details: 'Reported: Multiple commercial tankers and bulkers report GPS circular displacement and phantom speed jumps (>90 knots) within 50nm of Mokha port. Note: Reported, not sensor-verified.',
    verified: false,
    severity: 'MEDIUM'
  },

  // BALTIC CONVERGENCE
  {
    id: 'SIG-BALTIC-001',
    regionId: 'baltic',
    type: 'cable',
    title: 'Estlink-2 Power Cable & Communications Duct Unscheduled Tripping',
    date: '2026-09-08',
    source: 'Elering & Fingrid Operational Notice',
    sourceUrl: 'https://elering.ee',
    details: 'Subsea high-voltage DC link and adjacent fiber pairs experienced sudden loss of pressure and insulation resistance in Gulf of Finland fairway. Maritime patrol dispatched.',
    verified: true,
    severity: 'HIGH'
  },
  {
    id: 'SIG-BALTIC-002',
    regionId: 'baltic',
    type: 'gps',
    title: 'Persistent High-Intensity GNSS Jamming Across Gulf of Finland',
    date: '2026-09-06',
    source: 'Traficom (Finnish Transport Agency) Aviation Advisory',
    sourceUrl: 'https://traficom.fi',
    details: 'Civil aviation notices report widespread L1/L2 GPS degradation between Helsinki, Tallinn, and eastern Gulf of Finland. Suspected electronic warfare broadcasts originating from Kaliningrad/St. Petersburg axis. Note: Reported, not sensor-verified.',
    verified: false,
    severity: 'HIGH'
  },
  {
    id: 'SIG-BALTIC-003',
    regionId: 'baltic',
    type: 'navarea',
    title: 'NAVAREA I 184/26: Live-Fire Exercise Without Prior Notice',
    date: '2026-09-04',
    source: 'United Kingdom Hydrographic Office (UKHO)',
    sourceUrl: 'https://www.admiralty.co.uk',
    details: 'NAVAREA I 184/26. BALTIC SEA. EAST OF GOTLAND. TEMPORARY DANGER AREA ESTABLISHED 040600 UTC TO 082000 UTC SEP 26. UNANNOUNCED SURFACE-TO-AIR FIRINGS. MARINERS CAUTIONED.',
    verified: true,
    severity: 'MEDIUM'
  },

  // BLACK SEA CONVERGENCE
  {
    id: 'SIG-BS-001',
    regionId: 'blacksea',
    type: 'navarea',
    title: 'NAVAREA III 0288/26: Drifting Naval Mine Warning (Danube Delta)',
    date: '2026-09-15',
    source: 'Spanish Navy Hydrographic Institute (IHM)',
    sourceUrl: 'https://armada.defensa.gob.es',
    details: 'NAVAREA III 0288/26. NORTH-WESTERN BLACK SEA. SULINA ARM APPROACH. DRIFTING SEA MINE REPORTED AT 45-08.4N 029-45.2E. NAVIGATION DANGEROUS WITHIN 5 NAUTICAL MILES.',
    verified: true,
    severity: 'CRITICAL'
  },
  {
    id: 'SIG-BS-002',
    regionId: 'blacksea',
    type: 'gps',
    title: 'Severe AIS Circle-Drift Spoofing in Novorossiysk Oil Terminal Sector',
    date: '2026-09-13',
    source: 'Black Sea Shipping Intelligence Digest',
    sourceUrl: 'https://blackseanews.net',
    details: 'Multiple oil tankers anchored at CPC terminal show false GPS positions placing them 30km inland at Gelendzhik airport. Note: Reported, not sensor-verified.',
    verified: false,
    severity: 'HIGH'
  },

  // TAIWAN STRAIT WATCH
  {
    id: 'SIG-TW-001',
    regionId: 'taiwan',
    type: 'cable',
    title: 'Matsu Subsea Cable Line #2 Anchor-Drag Rupture Event',
    date: '2026-09-10',
    source: 'Chunghwa Telecom Infrastructure Status',
    sourceUrl: 'https://www.cht.com.tw',
    details: 'Fiber communications between Taiwan main island and Dongyin/Matsu severed by suspected sand dredger dragging anchors across restricted seabed corridor.',
    verified: true,
    severity: 'HIGH'
  },
  {
    id: 'SIG-TW-002',
    regionId: 'taiwan',
    type: 'navarea',
    title: 'NAVAREA XI 0642/26: Air-Sea Joint Exclusion Zone',
    date: '2026-09-09',
    source: 'Japan Coast Guard Hydrographic & Oceanographic Dept',
    sourceUrl: 'https://www1.kaiho.mlit.go.jp',
    details: 'NAVAREA XI 0642/26. TAIWAN STRAIT NORTHERN APPROACH. TEMPORARY RESERVED AIRSPACE AND NAVIGATION BAN 090000 UTC TO 121800 UTC SEP. ROCKET BOOSTER DEBRIS DROP ZONE.',
    verified: true,
    severity: 'HIGH'
  }
];

export const CONVERGENCE_EVENTS = [
  {
    id: 'CONV-001',
    regionId: 'redsea',
    name: 'Bab al-Mandab Asymmetric Chokepoint Spike',
    dateWindow: '2026-09-10 to 2026-09-15',
    signalCount: 3,
    signalTypes: ['cable', 'navarea', 'gps'],
    riskLevel: 'CRITICAL CONVERGENCE',
    summary: 'Tri-signal overlap: Subsea cable severance (AAE-1/Seacom) co-located with NAVAREA drifting mine notices and electronic spoofing of commercial tanker AIS within 14 days.',
    confidence: 'HIGH'
  },
  {
    id: 'CONV-002',
    regionId: 'baltic',
    name: 'Gulf of Finland Infrastructure Pressure Event',
    dateWindow: '2026-09-04 to 2026-09-10',
    signalCount: 3,
    signalTypes: ['cable', 'navarea', 'gps'],
    riskLevel: 'HIGH CONVERGENCE',
    summary: 'Subsea power line electrical trip coincides with severe civil aviation GNSS jamming corridor and unannounced foreign naval live-fire danger zones.',
    confidence: 'HIGH'
  },
  {
    id: 'CONV-003',
    regionId: 'blacksea',
    name: 'Danube–Novorossiysk Dual Threat Axis',
    dateWindow: '2026-09-11 to 2026-09-16',
    signalCount: 2,
    signalTypes: ['navarea', 'gps'],
    riskLevel: 'ACTIVE CONVERGENCE',
    summary: 'Drifting mine navigation hazards off Sulina grain approach synchronized with severe GNSS inland spoofing around CPC crude terminals.',
    confidence: 'MEDIUM'
  }
];
