import { EquityIndex, FixedIncomeBenchmark, CapitalMarketsIssuance, GlobalTapeMetrics } from './types';

export const GLOBAL_TAPE_METRICS: GlobalTapeMetrics = {
  sp500ClosePrice: 7747.71,
  sp500RecordCloses2026: 27,
  us10YearYieldPercent: 4.92,
  us10YearPeakPercent: 5.00,
  sifmaYtdCorporateBondIssuanceBillionUsd: 1899.8,
  sifmaYoyIssuanceGrowthPercent: 29.8,
  lastUpdatedUtc: "2026-09-19T09:30:00Z"
};

export const EQUITIES: EquityIndex[] = [
  {
    id: "sp500",
    symbol: "SPX",
    name: "S&P 500 Index",
    exchange: "Cboe / NYSE",
    closePrice: 7747.71,
    returnBasis: "PRICE_RETURN",
    changeYtdPercent: 13.2,
    change24hPercent: 0.42,
    recordsSet2026: 27,
    sourceAgency: "S&P Dow Jones Indices",
    sourceUrl: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/"
  },
  {
    id: "nasdaq100",
    symbol: "NDX",
    name: "Nasdaq-100 Index",
    exchange: "Nasdaq",
    closePrice: 24680.15,
    returnBasis: "PRICE_RETURN",
    changeYtdPercent: 15.8,
    change24hPercent: 0.65,
    recordsSet2026: 22,
    sourceAgency: "Nasdaq Global Indexes",
    sourceUrl: "https://www.nasdaq.com/market-activity/indexes/ndx"
  },
  {
    id: "eurostoxx50",
    symbol: "SX5E",
    name: "Euro Stoxx 50",
    exchange: "Stoxx / Deutsche Börse",
    closePrice: 5120.40,
    returnBasis: "PRICE_RETURN",
    changeYtdPercent: 9.4,
    change24hPercent: -0.15,
    recordsSet2026: 8,
    sourceAgency: "Qontigo / STOXX",
    sourceUrl: "https://www.stoxx.com/index-details?symbol=SX5E"
  },
  {
    id: "nikkei225",
    symbol: "NKY",
    name: "Nikkei 225 Stock Average",
    exchange: "Tokyo Stock Exchange",
    closePrice: 40180.20,
    returnBasis: "PRICE_RETURN",
    changeYtdPercent: 17.5,
    change24hPercent: 1.20,
    recordsSet2026: 19,
    sourceAgency: "Nikkei Inc.",
    sourceUrl: "https://indexes.nikkei.co.jp/en/nkave/"
  },
  {
    id: "ftse100",
    symbol: "UKX",
    name: "FTSE 100 Index",
    exchange: "London Stock Exchange",
    closePrice: 8325.60,
    returnBasis: "PRICE_RETURN",
    changeYtdPercent: 7.6,
    change24hPercent: 0.18,
    recordsSet2026: 5,
    sourceAgency: "FTSE Russell",
    sourceUrl: "https://www.lseg.com/en/ftse-russell/indices"
  }
];

export const FIXED_INCOME: FixedIncomeBenchmark[] = [
  {
    id: "us-treasury-2y",
    symbol: "US2Y",
    name: "US Treasury 2-Year Yield",
    tenor: "2 Year",
    yieldPercent: 4.85,
    change24hBps: 2.1,
    peakYield2026: 4.98,
    sourceAgency: "US Department of the Treasury / Federal Reserve H.15",
    sourceUrl: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates"
  },
  {
    id: "us-treasury-10y",
    symbol: "US10Y",
    name: "US Treasury 10-Year Benchmark Yield",
    tenor: "10 Year",
    yieldPercent: 4.92,
    change24hBps: -1.4,
    peakYield2026: 5.00,
    sourceAgency: "US Department of the Treasury / Cboe TNX",
    sourceUrl: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates"
  },
  {
    id: "us-treasury-30y",
    symbol: "US30Y",
    name: "US Treasury 30-Year Bond Yield",
    tenor: "30 Year",
    yieldPercent: 5.08,
    change24hBps: 0.5,
    peakYield2026: 5.15,
    sourceAgency: "US Department of the Treasury",
    sourceUrl: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates"
  },
  {
    id: "german-bund-10y",
    symbol: "DE10Y",
    name: "German Federal 10-Year Bund",
    tenor: "10 Year",
    yieldPercent: 2.65,
    change24hBps: 1.8,
    peakYield2026: 2.78,
    sourceAgency: "Deutsche Bundesbank / Eurex",
    sourceUrl: "https://www.bundesbank.de"
  },
  {
    id: "uk-gilt-10y",
    symbol: "UK10Y",
    name: "UK 10-Year Gilt Benchmark",
    tenor: "10 Year",
    yieldPercent: 4.18,
    change24hBps: -2.0,
    peakYield2026: 4.45,
    sourceAgency: "UK Debt Management Office (DMO)",
    sourceUrl: "https://www.dmo.gov.uk"
  }
];

export const CAPITAL_ISSUANCE: CapitalMarketsIssuance[] = [
  {
    id: "issuance-us-ig-corp",
    assetClass: "US_IG_CORPORATE",
    assetClassName: "US Investment Grade Corporate Bonds",
    ytdVolumeBillionUsd: 1420.5,
    yoyChangePercent: 31.4,
    eventStage: "PRICED",
    sourceAgency: "SIFMA Research / Dealogic",
    sourceUrl: "https://www.sifma.org/resources/research/us-corporate-bonds-statistics/",
    description: "Investment-grade primary debt issuance driven by refinancing of 2020-2021 low-coupon debt and strategic AI infrastructure capex."
  },
  {
    id: "issuance-us-high-yield",
    assetClass: "US_HIGH_YIELD",
    assetClassName: "US High Yield Corporate Debt",
    ytdVolumeBillionUsd: 288.4,
    yoyChangePercent: 42.1,
    eventStage: "PRICED",
    sourceAgency: "SIFMA Research / Dealogic",
    sourceUrl: "https://www.sifma.org/resources/research/us-corporate-bonds-statistics/",
    description: "Speculative-grade primary debt volume recovering sharply amid compressed credit spreads and institutional loan refinancing."
  },
  {
    id: "issuance-convertibles",
    assetClass: "CONVERTIBLES",
    assetClassName: "Convertible Debt Securities",
    ytdVolumeBillionUsd: 78.2,
    yoyChangePercent: 18.5,
    eventStage: "PRICED",
    sourceAgency: "SIFMA / Bloomberg Capital Markets",
    sourceUrl: "https://www.sifma.org",
    description: "Hybrid equity-linked instruments offering corporate issuers lower coupon burdens in a persistent 5% interest rate environment."
  },
  {
    id: "issuance-equity-ipo",
    assetClass: "EQUITY_IPO",
    assetClassName: "US Equity Initial Public Offerings",
    ytdVolumeBillionUsd: 112.7,
    yoyChangePercent: 24.6,
    eventStage: "SETTLED",
    sourceAgency: "SIFMA / NYSE & Nasdaq Regulatory Filings",
    sourceUrl: "https://www.sifma.org/resources/research/us-equity-issuance/",
    description: "Completed and settled primary proceeds from new equity listings on US national securities exchanges."
  }
];
