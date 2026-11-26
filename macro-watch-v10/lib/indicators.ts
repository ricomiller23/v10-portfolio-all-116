export interface IndicatorDefinition {
  slug: string;
  label: string;
  category: 'inflation' | 'growth' | 'labour' | 'rates' | 'trade' | 'fiscal';
  country_iso: string;
  unit: string;
  frequency: 'daily' | 'monthly' | 'quarterly' | 'annual';
  default_source_id: string;
  expected_day_rule: string;
  importance: 'high' | 'medium' | 'low';
}

export const INDICATORS: IndicatorDefinition[] = [
  {
    slug: 'us_fed_funds',
    label: 'Federal Funds Target Range (Upper)',
    category: 'rates',
    country_iso: 'USA',
    unit: '%',
    frequency: 'daily',
    default_source_id: 'federalreserve',
    expected_day_rule: 'FOMC Meeting (8x / yr)',
    importance: 'high',
  },
  {
    slug: 'us_10y_yield',
    label: 'US 10-Year Treasury Constant Maturity Yield',
    category: 'rates',
    country_iso: 'USA',
    unit: '%',
    frequency: 'daily',
    default_source_id: 'fred',
    expected_day_rule: 'Market Close Daily',
    importance: 'high',
  },
  {
    slug: 'us_cpi_yoy',
    label: 'US Consumer Price Index (CPI) YoY',
    category: 'inflation',
    country_iso: 'USA',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'bls',
    expected_day_rule: 'Monthly ~10th-14th (08:30 ET)',
    importance: 'high',
  },
  {
    slug: 'us_cpi_mom',
    label: 'US Consumer Price Index (CPI) MoM',
    category: 'inflation',
    country_iso: 'USA',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'bls',
    expected_day_rule: 'Monthly ~10th-14th (08:30 ET)',
    importance: 'high',
  },
  {
    slug: 'us_core_cpi_yoy',
    label: 'US Core CPI (Ex Food & Energy) YoY',
    category: 'inflation',
    country_iso: 'USA',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'bls',
    expected_day_rule: 'Monthly ~10th-14th (08:30 ET)',
    importance: 'high',
  },
  {
    slug: 'us_pce_deflator_yoy',
    label: 'US Core PCE Price Index YoY',
    category: 'inflation',
    country_iso: 'USA',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'bea',
    expected_day_rule: 'Monthly last Friday (08:30 ET)',
    importance: 'high',
  },
  {
    slug: 'us_gdp_qoq_saar',
    label: 'US Real GDP Growth (QoQ SAAR)',
    category: 'growth',
    country_iso: 'USA',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'bea',
    expected_day_rule: 'Advance / 2nd / 3rd prints',
    importance: 'high',
  },
  {
    slug: 'us_payrolls_chg',
    label: 'US Nonfarm Payrolls Monthly Change',
    category: 'labour',
    country_iso: 'USA',
    unit: 'k',
    frequency: 'monthly',
    default_source_id: 'bls',
    expected_day_rule: 'First Friday of Month (08:30 ET)',
    importance: 'high',
  },
  {
    slug: 'ea_deposit_facility_rate',
    label: 'ECB Deposit Facility Rate',
    category: 'rates',
    country_iso: 'EA',
    unit: '%',
    frequency: 'daily',
    default_source_id: 'ecb',
    expected_day_rule: 'Governing Council (6-week cycle)',
    importance: 'high',
  },
  {
    slug: 'ea_hicp_yoy',
    label: 'Euro Area Headline HICP Inflation YoY',
    category: 'inflation',
    country_iso: 'EA',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'eurostat',
    expected_day_rule: 'Flash at month-end; Final +15d',
    importance: 'high',
  },
  {
    slug: 'ea_gdp_yoy',
    label: 'Euro Area Real GDP Growth YoY',
    category: 'growth',
    country_iso: 'EA',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'eurostat',
    expected_day_rule: 'Quarterly flash + revised',
    importance: 'high',
  },
  {
    slug: 'cn_pboc_lpr_1y',
    label: 'China 1-Year Loan Prime Rate (LPR)',
    category: 'rates',
    country_iso: 'CHN',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'pboc_nbs',
    expected_day_rule: 'Monthly 20th (09:15 Beijing)',
    importance: 'high',
  },
  {
    slug: 'cn_gdp_yoy',
    label: 'China Real GDP Growth YoY',
    category: 'growth',
    country_iso: 'CHN',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'pboc_nbs',
    expected_day_rule: 'Quarterly ~15th-18th',
    importance: 'high',
  },
  {
    slug: 'cn_cpi_yoy',
    label: 'China Headline CPI YoY',
    category: 'inflation',
    country_iso: 'CHN',
    unit: '%',
    frequency: 'monthly',
    default_source_id: 'pboc_nbs',
    expected_day_rule: 'Monthly ~9th-11th',
    importance: 'medium',
  },
  {
    slug: 'jp_boj_policy_rate',
    label: 'Bank of Japan Uncollateralized Overnight Rate',
    category: 'rates',
    country_iso: 'JPN',
    unit: '%',
    frequency: 'daily',
    default_source_id: 'boj',
    expected_day_rule: 'MPM Decisions (8x / yr)',
    importance: 'high',
  },
  {
    slug: 'gb_boe_bank_rate',
    label: 'Bank of England Official Bank Rate',
    category: 'rates',
    country_iso: 'GBR',
    unit: '%',
    frequency: 'daily',
    default_source_id: 'ons',
    expected_day_rule: 'MPC Decisions (8x / yr, 12:00 London)',
    importance: 'high',
  },
  {
    slug: 'wld_imf_growth_forecast',
    label: 'IMF World Real GDP Growth Projection',
    category: 'growth',
    country_iso: 'WLD',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'imf',
    expected_day_rule: 'WEO Publications (Jan, Apr, Jul, Oct)',
    importance: 'high',
  },
  {
    slug: 'wld_trade_volume_growth',
    label: 'Global Trade Volume Growth Projection',
    category: 'trade',
    country_iso: 'WLD',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'imf',
    expected_day_rule: 'WEO Publications',
    importance: 'high',
  },
  {
    slug: 'us_statutory_tariff_rate',
    label: 'US Effective Statutory Tariff Rate Assumption',
    category: 'trade',
    country_iso: 'USA',
    unit: '%',
    frequency: 'quarterly',
    default_source_id: 'imf',
    expected_day_rule: 'WEO Baseline Assumption',
    importance: 'high',
  },
];

export function findIndicatorBySlug(slug: string): IndicatorDefinition | undefined {
  return INDICATORS.find((i) => i.slug.toLowerCase() === slug.toLowerCase());
}

export function parseHeadlineIndicator(headline: string): string | null {
  const h = headline.toLowerCase();

  if (h.includes('core cpi') || h.includes('cpi (core)') || (h.includes('core') && h.includes('cpi'))) {
    if (h.includes('mom') || h.includes('month-over-month')) return 'us_core_cpi_mom';
    return 'us_core_cpi_yoy';
  }

  if (h.includes('cpi') && (h.includes('mom') || h.includes('month-over-month'))) {
    return 'us_cpi_mom';
  }

  if (h.includes('cpi') && (h.includes('yoy') || h.includes('headline') || h.includes('inflation') || h.includes('year-over-year'))) {
    return 'us_cpi_yoy';
  }

  if (h.includes('hicp')) {
    return 'ea_hicp_yoy';
  }

  if (h.includes('nonfarm payrolls') || h.includes('payrolls')) {
    return 'us_payrolls_chg';
  }

  if (h.includes('gdp') && (h.includes('eurozone') || h.includes('euro area') || h.includes('ea'))) {
    return 'ea_gdp_yoy';
  }

  if (h.includes('gdp') && h.includes('china')) {
    return 'cn_gdp_yoy';
  }

  if (h.includes('fed funds') || h.includes('federal funds')) {
    return 'us_fed_funds';
  }

  return null;
}

export function computeSurprise(
  actual: number | null,
  consensus: number | null
): { surprise: number | null; direction: 'above' | 'in_line' | 'below' | null } {
  if (actual === null || consensus === null) {
    return { surprise: null, direction: null };
  }

  const diff = parseFloat((actual - consensus).toFixed(2));
  if (Math.abs(diff) < 0.001) {
    return { surprise: 0.0, direction: 'in_line' };
  }

  return {
    surprise: diff,
    direction: diff > 0 ? 'above' : 'below',
  };
}
