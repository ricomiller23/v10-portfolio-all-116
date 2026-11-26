import { dealConfig, DealTargetConfig } from '../../deal.config';
import { getDbStore } from '../../db';

export type AlertLevel = 'normal' | 'notice' | 'warning' | 'critical' | 'expired';

export interface TargetCountdownStatus {
  targetId: string;
  targetName: string;
  loiDate: string;
  loiSignedStatus: string;
  exclusivityEndDate: string;
  closingDeadline: string;
  financingDeadline?: string;
  diligenceDeadline: string;
  daysRemainingExclusivity: number;
  hoursRemainingExclusivity: number;
  exclusivityAlertLevel: AlertLevel;
  daysRemainingClosing: number;
  closingAlertLevel: AlertLevel;
  isExtensionMissing: boolean;
  realEstateAppraisalCents: number;
  realEstatePurchaseTerms?: string;
}

export interface DealCockpitMetrics {
  dealName: string;
  dealCodename: string;
  state: string;
  headlineTevFormatted: string;
  cashAtCloseFormatted: string;
  sellerRolloverFormatted: string;
  sellerRolloverPercentage: string;
  sellerNoteFormatted: string;
  realEstatePortfolioTotalFormatted: string;
  targets: TargetCountdownStatus[];
  criticalAlerts: Array<{
    target: string;
    message: string;
    severity: 'critical' | 'warning' | 'info';
  }>;
  findingsSummary: {
    goodCount: number;
    badCount: number;
    uglyCount: number;
    totalFinancialRiskFormatted: string;
  };
}

export function computeAlertLevel(daysRemaining: number): AlertLevel {
  if (daysRemaining <= 0) return 'expired';
  if (daysRemaining <= 3) return 'critical';
  if (daysRemaining <= 7) return 'critical';
  if (daysRemaining <= 14) return 'warning';
  if (daysRemaining <= 30) return 'notice';
  return 'normal';
}

export function formatCurrencyCents(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function getDealCockpitMetrics(): DealCockpitMetrics {
  const store = getDbStore();
  const now = new Date().getTime();

  let totalReCents = 0;
  const targets: TargetCountdownStatus[] = (store.dealTargets || []).map((target: any) => {
    const exclusivityTime = new Date(target.exclusivityEndDate).getTime();
    const closingTime = new Date(target.closingDeadline).getTime();

    const diffExclusivityMs = exclusivityTime - now;
    const daysExclusivity = Math.ceil(diffExclusivityMs / (1000 * 60 * 60 * 24));
    const hoursExclusivity = Math.max(0, Math.ceil(diffExclusivityMs / (1000 * 60 * 60)));

    const diffClosingMs = closingTime - now;
    const daysClosing = Math.ceil(diffClosingMs / (1000 * 60 * 60 * 24));

    totalReCents += target.realEstateAppraisalCents || 0;

    return {
      targetId: target.id,
      targetName: target.targetName,
      loiDate: target.loiDate,
      loiSignedStatus: target.loiSignedStatus,
      exclusivityEndDate: target.exclusivityEndDate,
      closingDeadline: target.closingDeadline,
      financingDeadline: target.financingContingencyDeadline,
      diligenceDeadline: target.diligenceDeadline,
      daysRemainingExclusivity: daysExclusivity,
      hoursRemainingExclusivity: hoursExclusivity,
      exclusivityAlertLevel: computeAlertLevel(daysExclusivity),
      daysRemainingClosing: daysClosing,
      closingAlertLevel: computeAlertLevel(daysClosing),
      isExtensionMissing: !target.executedExtensionUploaded,
      realEstateAppraisalCents: target.realEstateAppraisalCents || 0,
      realEstatePurchaseTerms: target.realEstatePurchaseTerms,
    };
  });

  const criticalAlerts: Array<{ target: string; message: string; severity: 'critical' | 'warning' | 'info' }> = [];

  for (const t of targets) {
    if (t.isExtensionMissing) {
      criticalAlerts.push({
        target: t.targetName,
        message: `Exclusivity extension not uploaded to data room! Agreement expires in ${t.daysRemainingExclusivity} days.`,
        severity: t.daysRemainingExclusivity <= 14 ? 'critical' : 'warning',
      });
    }
    if (t.exclusivityAlertLevel === 'critical' || t.exclusivityAlertLevel === 'expired') {
      criticalAlerts.push({
        target: t.targetName,
        message: `Exclusivity deadline imminent: only ${t.daysRemainingExclusivity} day(s) remaining (${t.hoursRemainingExclusivity} hrs).`,
        severity: 'critical',
      });
    }
    if (t.loiSignedStatus !== 'fully_executed') {
      criticalAlerts.push({
        target: t.targetName,
        message: `LOI status is '${t.loiSignedStatus}'. Missing counterparty countersignature receipt.`,
        severity: 'warning',
      });
    }
  }

  // Findings summary
  const findings = store.dealFindings || [];
  let goodCount = 0;
  let badCount = 0;
  let uglyCount = 0;
  let totalFinancialRiskCents = 0;

  for (const f of findings) {
    if (f.severity === 'good') goodCount++;
    if (f.severity === 'bad') {
      badCount++;
      totalFinancialRiskCents += f.financialImpactCents || 0;
    }
    if (f.severity === 'ugly') {
      uglyCount++;
      totalFinancialRiskCents += f.financialImpactCents || 0;
    }
  }

  return {
    dealName: store.dealTerms.dealName,
    dealCodename: store.dealTerms.dealCodename,
    state: store.dealTerms.state,
    headlineTevFormatted: formatCurrencyCents(store.dealTerms.headlineTevCents),
    cashAtCloseFormatted: formatCurrencyCents(store.dealTerms.cashAtCloseCents),
    sellerRolloverFormatted: formatCurrencyCents(
      Math.round((store.dealTerms.headlineTevCents * store.dealTerms.sellerRolloverBasisPoints) / 10000)
    ),
    sellerRolloverPercentage: `${(store.dealTerms.sellerRolloverBasisPoints / 100).toFixed(1)}%`,
    sellerNoteFormatted: formatCurrencyCents(store.dealTerms.sellerNoteTerms?.principalCents || 0),
    realEstatePortfolioTotalFormatted: formatCurrencyCents(totalReCents),
    targets,
    criticalAlerts,
    findingsSummary: {
      goodCount,
      badCount,
      uglyCount,
      totalFinancialRiskFormatted: formatCurrencyCents(totalFinancialRiskCents),
    },
  };
}
