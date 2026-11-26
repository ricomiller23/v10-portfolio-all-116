export type ReturnBasis = 'PRICE_RETURN' | 'TOTAL_RETURN';
export type FlowType = 'GROSS_FLOW' | 'NET_FLOW';
export type EventStage = 'ANNOUNCED' | 'PRICED' | 'SETTLED';

export interface EquityIndex {
  id: string;
  symbol: string;
  name: string;
  exchange: string;
  closePrice: number;
  returnBasis: ReturnBasis;
  changeYtdPercent: number;
  change24hPercent: number;
  recordsSet2026: number;
  sourceAgency: string;
  sourceUrl: string;
}

export interface FixedIncomeBenchmark {
  id: string;
  symbol: string;
  name: string;
  tenor: string;
  yieldPercent: number;
  change24hBps: number;
  peakYield2026: number;
  sourceAgency: string;
  sourceUrl: string;
}

export interface CapitalMarketsIssuance {
  id: string;
  assetClass: 'US_IG_CORPORATE' | 'US_HIGH_YIELD' | 'CONVERTIBLES' | 'EQUITY_IPO';
  assetClassName: string;
  ytdVolumeBillionUsd: number;
  yoyChangePercent: number;
  eventStage: EventStage;
  sourceAgency: string;
  sourceUrl: string;
  description: string;
}

export interface GlobalTapeMetrics {
  sp500ClosePrice: number;
  sp500RecordCloses2026: number;
  us10YearYieldPercent: number;
  us10YearPeakPercent: number;
  sifmaYtdCorporateBondIssuanceBillionUsd: number;
  sifmaYoyIssuanceGrowthPercent: number;
  lastUpdatedUtc: string;
}
