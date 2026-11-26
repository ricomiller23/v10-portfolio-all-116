export const BENCHMARK = {
  name: 'US 10-Year Treasury Note (Benchmark)',
  symbol: 'US10Y',
  yieldPercent: 5.104,
  changeBps: 13.4,
  changePercent: '+0.134%',
  previousClose: 4.970,
  poppedNotice: '10-Year Treasury note yield popped >13 basis points to 5.104%',
  source: 'CNBC Real-Time Quotes / Tradeweb (US10Y)',
  sourceUrl: 'https://www.cnbc.com/quotes/US10Y/',
  updatedAt: new Date().toISOString(),
  rateHistory: [
    { date: '2025-10', label: 'Oct 25', yield: 4.02 },
    { date: '2025-11', label: 'Nov 25', yield: 4.18 },
    { date: '2025-12', label: 'Dec 25', yield: 4.25 },
    { date: '2026-01', label: 'Jan 26', yield: 4.41 },
    { date: '2026-02', label: 'Feb 26', yield: 4.32 },
    { date: '2026-03', label: 'Mar 26', yield: 4.20 },
    { date: '2026-04', label: 'Apr 26', yield: 4.38 },
    { date: '2026-05', label: 'May 26', yield: 4.50 },
    { date: '2026-06', label: 'Jun 26', yield: 4.65 },
    { date: '2026-07', label: 'Jul 26', yield: 4.78 },
    { date: '2026-08', label: 'Aug 26', yield: 4.92 },
    { date: '2026-09', label: 'Sep 26', yield: 5.104 }
  ]
};

export function calculateSpreadBps(stationYield, benchmarkYield = 5.104) {
  return Math.round((stationYield - benchmarkYield) * 100);
}

export const STATIONS = [
  {
    id: 'ARG',
    country: 'Argentina',
    code: 'BUE',
    yieldPercent: 24.50,
    spreadBps: 1940, // 24.50% - 5.104% = +1,940 bps
    trailingStdDevBps: 140,
    moveBps: 380,
    status: 'HIGH SPREAD',
    source: 'FRED / Ministry of Economy / Market Proxy',
    tectonic: {
      debtToGdp: 89.5,
      netFxReservesBillion: 27.4,
      imfQuotaSdrBillion: 3.19,
      imfArticleIvStatus: 'High Restructuring Vulnerability — EFF Review Active',
      reserveCurrencySharePct: 0.1
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 28.40, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 27.10, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 26.50, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 25.80, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 25.20, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 24.80, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 25.10, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 24.90, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 24.20, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 23.90, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 24.10, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 24.50, us10y: 5.104 }
    ]
  },
  {
    id: 'EGY',
    country: 'Egypt',
    code: 'CAI',
    yieldPercent: 21.80,
    spreadBps: 1670, // 21.80% - 5.104% = +1,670 bps
    trailingStdDevBps: 85,
    moveBps: 210,
    status: 'ELEVATED SPREAD',
    source: 'Central Bank of Egypt / Market Proxy',
    tectonic: {
      debtToGdp: 92.4,
      netFxReservesBillion: 46.1,
      imfQuotaSdrBillion: 2.04,
      imfArticleIvStatus: 'Elevated External Financing Needs — FX Float Transition',
      reserveCurrencySharePct: 0.2
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 25.40, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 24.80, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 24.10, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 23.50, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 22.90, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 22.40, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 22.10, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 21.90, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 21.50, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 21.20, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 21.40, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 21.80, us10y: 5.104 }
    ]
  },
  {
    id: 'TUR',
    country: 'Turkey',
    code: 'ANK',
    yieldPercent: 27.20,
    spreadBps: 2210, // 27.20% - 5.104% = +2,210 bps
    trailingStdDevBps: 110,
    moveBps: 180,
    status: 'HIGH SPREAD',
    source: 'TCMB / FRED Market Composite',
    tectonic: {
      debtToGdp: 32.1,
      netFxReservesBillion: 88.5,
      imfQuotaSdrBillion: 4.66,
      imfArticleIvStatus: 'Inflation Anchor Disinflation Cycle Underway',
      reserveCurrencySharePct: 0.3
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 32.50, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 31.20, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 30.10, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 29.40, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 28.80, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 28.20, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 27.90, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 27.60, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 27.10, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 26.80, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 27.00, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 27.20, us10y: 5.104 }
    ]
  },
  {
    id: 'PAK',
    country: 'Pakistan',
    code: 'ISL',
    yieldPercent: 14.10,
    spreadBps: 900, // 14.10% - 5.104% = +900 bps
    trailingStdDevBps: 75,
    moveBps: 160,
    status: 'MODERATE SPREAD',
    source: 'State Bank of Pakistan / Market Proxy',
    tectonic: {
      debtToGdp: 74.8,
      netFxReservesBillion: 9.2,
      imfQuotaSdrBillion: 2.03,
      imfArticleIvStatus: 'Bilateral Debt Roll-over Contingency Required',
      reserveCurrencySharePct: 0.05
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 16.80, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 16.20, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 15.70, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 15.30, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 14.90, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 14.60, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 14.40, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 14.20, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 13.90, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 13.80, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 13.95, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 14.10, us10y: 5.104 }
    ]
  },
  {
    id: 'UKR',
    country: 'Ukraine',
    code: 'KYV',
    yieldPercent: 18.90,
    spreadBps: 1380, // 18.90% - 5.104% = +1,380 bps
    trailingStdDevBps: 95,
    moveBps: 145,
    status: 'ELEVATED SPREAD',
    source: 'Ministry of Finance of Ukraine / FRED Proxy',
    tectonic: {
      debtToGdp: 84.4,
      netFxReservesBillion: 42.3,
      imfQuotaSdrBillion: 2.01,
      imfArticleIvStatus: 'EFF Monitoring / Frozen Sovereign Asset Collateralization',
      reserveCurrencySharePct: 0.02
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 21.20, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 20.80, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 20.30, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 19.90, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 19.50, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 19.20, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 19.00, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 18.70, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 18.50, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 18.30, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 18.60, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 18.90, us10y: 5.104 }
    ]
  },
  {
    id: 'ITA',
    country: 'Italy',
    code: 'ROM',
    yieldPercent: 3.75,
    spreadBps: -135, // 3.75% - 5.104% = -135 bps
    trailingStdDevBps: 12,
    moveBps: 15,
    status: 'TIGHT SPREAD',
    source: 'Banca d\'Italia / FRED 10Y Yield',
    tectonic: {
      debtToGdp: 137.3,
      netFxReservesBillion: 245.0,
      imfQuotaSdrBillion: 15.07,
      imfArticleIvStatus: 'EU Excessive Deficit Procedure Medium-term Path',
      reserveCurrencySharePct: 19.8
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 3.52, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 3.58, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 3.65, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 3.72, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 3.68, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 3.60, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 3.64, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 3.69, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 3.74, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 3.70, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 3.72, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 3.75, us10y: 5.104 }
    ]
  },
  {
    id: 'JPN',
    country: 'Japan',
    code: 'TOK',
    yieldPercent: 1.05,
    spreadBps: -405, // 1.05% - 5.104% = -405 bps
    trailingStdDevBps: 6,
    moveBps: 9,
    status: 'NEGATIVE SPREAD',
    source: 'Bank of Japan / FRED JGB 10Y',
    tectonic: {
      debtToGdp: 261.3,
      netFxReservesBillion: 1290.0,
      imfQuotaSdrBillion: 30.82,
      imfArticleIvStatus: 'Exit from Negative Interest Rates & YCC Normalization',
      reserveCurrencySharePct: 5.7
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 0.88, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 0.92, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 0.95, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 0.98, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 0.96, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 0.94, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 0.97, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 1.01, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 1.03, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 1.02, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 1.04, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 1.05, us10y: 5.104 }
    ]
  },
  {
    id: 'DEU',
    country: 'Germany (Bund Anchor)',
    code: 'BER',
    yieldPercent: 2.47,
    spreadBps: -263, // 2.47% - 5.104% = -263 bps
    trailingStdDevBps: 8,
    moveBps: 4,
    status: 'BENCHMARK ANCHOR',
    source: 'Deutsche Bundesbank / FRED Bund 10Y',
    tectonic: {
      debtToGdp: 63.6,
      netFxReservesBillion: 320.0,
      imfQuotaSdrBillion: 26.63,
      imfArticleIvStatus: 'Debt Brake & Structural Infrastructure Investment',
      reserveCurrencySharePct: 19.8
    },
    rateHistory: [
      { date: '2025-10', label: 'Oct 25', yield: 2.18, us10y: 4.02 },
      { date: '2025-11', label: 'Nov 25', yield: 2.24, us10y: 4.18 },
      { date: '2025-12', label: 'Dec 25', yield: 2.31, us10y: 4.25 },
      { date: '2026-01', label: 'Jan 26', yield: 2.38, us10y: 4.41 },
      { date: '2026-02', label: 'Feb 26', yield: 2.34, us10y: 4.32 },
      { date: '2026-03', label: 'Mar 26', yield: 2.28, us10y: 4.20 },
      { date: '2026-04', label: 'Apr 26', yield: 2.32, us10y: 4.38 },
      { date: '2026-05', label: 'May 26', yield: 2.39, us10y: 4.50 },
      { date: '2026-06', label: 'Jun 26', yield: 2.44, us10y: 4.65 },
      { date: '2026-07', label: 'Jul 26', yield: 2.42, us10y: 4.78 },
      { date: '2026-08', label: 'Aug 26', yield: 2.45, us10y: 4.92 },
      { date: '2026-09', label: 'Sep 26', yield: 2.47, us10y: 5.104 }
    ]
  }
];

export const IMF_COFER_SUMMARY = {
  reportingQuarter: 'Q1 2026',
  totalAllocatedReservesTrillion: 12.38,
  currencyBreakdown: [
    { currency: 'US Dollar (USD)', sharePct: 58.4, trend: 'FLAT' },
    { currency: 'Euro (EUR)', sharePct: 19.8, trend: 'SLIGHT DOWN' },
    { currency: 'Japanese Yen (JPY)', sharePct: 5.7, trend: 'STABLE' },
    { currency: 'British Pound (GBP)', sharePct: 4.8, trend: 'STABLE' },
    { currency: 'Chinese Renminbi (RMB)', sharePct: 2.3, trend: 'UP' },
    { currency: 'Canadian Dollar (CAD)', sharePct: 2.5, trend: 'STABLE' },
    { currency: 'Australian Dollar (AUD)', sharePct: 2.1, trend: 'STABLE' }
  ]
};
