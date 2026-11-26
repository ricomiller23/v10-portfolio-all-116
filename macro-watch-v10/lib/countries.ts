export interface CountryMeta {
  iso: string;
  name: string;
  currency: string;
  centralBank: string;
  central_bank: string;
  central_bank_code: string;
  flag_code: string;
  weight: number;
  region: string;
}

export const COUNTRIES: CountryMeta[] = [
  {
    iso: 'USA',
    name: 'United States',
    currency: 'USD',
    centralBank: 'Federal Reserve',
    central_bank: 'Federal Reserve',
    central_bank_code: 'FED',
    flag_code: 'US',
    weight: 0.35,
    region: 'North America',
  },
  {
    iso: 'EA',
    name: 'Euro Area',
    currency: 'EUR',
    centralBank: 'European Central Bank',
    central_bank: 'European Central Bank',
    central_bank_code: 'ECB',
    flag_code: 'EU',
    weight: 0.25,
    region: 'Europe',
  },
  {
    iso: 'CHN',
    name: 'China',
    currency: 'CNY',
    centralBank: "People's Bank of China",
    central_bank: "People's Bank of China",
    central_bank_code: 'PBOC',
    flag_code: 'CN',
    weight: 0.18,
    region: 'Asia-Pacific',
  },
  {
    iso: 'JPN',
    name: 'Japan',
    currency: 'JPY',
    centralBank: 'Bank of Japan',
    central_bank: 'Bank of Japan',
    central_bank_code: 'BOJ',
    flag_code: 'JP',
    weight: 0.08,
    region: 'Asia-Pacific',
  },
  {
    iso: 'GBR',
    name: 'United Kingdom',
    currency: 'GBP',
    centralBank: 'Bank of England',
    central_bank: 'Bank of England',
    central_bank_code: 'BOE',
    flag_code: 'GB',
    weight: 0.05,
    region: 'Europe',
  },
  {
    iso: 'IND',
    name: 'India',
    currency: 'INR',
    centralBank: 'Reserve Bank of India',
    central_bank: 'Reserve Bank of India',
    central_bank_code: 'RBI',
    flag_code: 'IN',
    weight: 0.05,
    region: 'South Asia',
  },
  {
    iso: 'BRA',
    name: 'Brazil',
    currency: 'BRL',
    centralBank: 'Banco Central do Brasil',
    central_bank: 'Banco Central do Brasil',
    central_bank_code: 'BCB',
    flag_code: 'BR',
    weight: 0.04,
    region: 'Latin America',
  },
];

export const COUNTRIES_DICT: Record<string, CountryMeta> = COUNTRIES.reduce((acc, c) => {
  acc[c.iso] = c;
  return acc;
}, {} as Record<string, CountryMeta>);
