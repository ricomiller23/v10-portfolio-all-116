export type UnitType = 'money' | 'tiv' | 'authorised_value' | 'quantity';

export interface MilitaryExpenditure {
  country: string;
  iso: string;
  rank: number;
  spendingCurrentBillionUsd: number;
  spendingConstantBillionUsd: number;
  gdpSharePercent: number;
  realChangePercentYoY: number;
  globalSharePercent: number;
  source: string;
  sourceUrl: string;
}

export type NotificationStatus = 'NOTIFIED' | 'CONCLUDED_SALE' | 'DELIVERING' | 'COMPLETED';

export interface ArmsTransfer {
  id: string;
  supplierCountry: string;
  recipientCountry: string;
  weaponSystem: string;
  category: 'AIRCRAFT' | 'AIR_DEFENSE' | 'ARMORED_VEHICLES' | 'MISSILES_ARTILLERY' | 'NAVAL_VESSELS';
  unitType: UnitType;
  unitValue: number;
  unitDisplay: string;
  notificationStatus: NotificationStatus;
  dscaMandatoryLabel?: string;
  announcementDate: string;
  sourceAgency: string;
  sourceUrl: string;
  description: string;
}

export interface GlobalArsenalMetrics {
  worldMilitaryExpenditureBillionUsd: number;
  realGrowthPercent: number;
  consecutiveGrowthYears: number;
  topSpenderCountry: string;
  topSpenderSharePercent: number;
  natoTargetComplianceCountries: number;
  sipriReleaseDate: string;
}
