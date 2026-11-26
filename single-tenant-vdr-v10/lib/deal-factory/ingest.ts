export interface RawDocumentInput {
  name: string;
  sizeBytes?: number;
  mimeType?: string;
  textSnippet?: string;
}

export interface ClassifiedDocument {
  indexNumber: string;
  folderId: string;
  fileroomId: string;
  categoryName: string;
  title: string;
  fileSizeBytes: number;
  mimeType: string;
  isRestricted: boolean;
  allowDownload: boolean;
  detectedFindings: Array<{
    severity: 'good' | 'bad' | 'ugly';
    category: string;
    title: string;
    description: string;
    financialImpactCents: number;
  }>;
}

export interface IngestionResult {
  classifiedDocuments: ClassifiedDocument[];
  extractedMetrics: {
    headlineTevCents: number;
    cashAtCloseCents: number;
    sellerRolloverBps: number;
    realEstateTotalCents: number;
  };
  recommendedSyndicates: Array<{
    name: string;
    classification: string;
    defaultRole: 'reviewer' | 'question_only' | 'viewer';
  }>;
}

export function classifyDocument(doc: RawDocumentInput, existingCountInFolder: number = 0): ClassifiedDocument {
  const lowerName = doc.name.toLowerCase();
  const lowerSnippet = (doc.textSnippet || '').toLowerCase();
  const combined = `${lowerName} ${lowerSnippet}`;

  let folderId = 'fn-1-1';
  let fileroomId = 'fr-1';
  let categoryName = 'Financial Models';
  let prefix = '1.1';
  let isRestricted = false;
  let allowDownload = false;
  const detectedFindings: ClassifiedDocument['detectedFindings'] = [];

  // Classification Rules
  if (combined.includes('appraisal') || combined.includes('real estate') || combined.includes('phase i') || combined.includes('environmental')) {
    fileroomId = 'fr-5';
    folderId = 'fn-5-1';
    categoryName = 'Real Estate & Facility Appraisals';
    prefix = '5.1';
    if (combined.includes('3.69m') || combined.includes('slc')) {
      detectedFindings.push({
        severity: 'good',
        category: 'Real Estate Valuation',
        title: 'Appraisal Confirms $3.69M Asset Value in Salt Lake City',
        description: 'Independent certified appraisal validates asset equity significantly exceeding book carrying cost.',
        financialImpactCents: 369000000,
      });
    }
  } else if (combined.includes('loi') || combined.includes('term sheet') || combined.includes('letter of intent') || combined.includes('extension')) {
    fileroomId = 'fr-2';
    folderId = 'fn-2-1';
    categoryName = 'Letters of Intent & Extensions';
    prefix = '2.1';
    if (!combined.includes('executed') && !combined.includes('countersigned') && !combined.includes('extension amendment')) {
      detectedFindings.push({
        severity: 'ugly',
        category: 'Exclusivity Governance',
        title: 'Unexecuted Extension Amendment Risk',
        description: 'Document lacks counterparty signature receipt, creating diligence exclusivity exposure.',
        financialImpactCents: 0,
      });
    }
  } else if (combined.includes('purchase agreement') || combined.includes('apa') || combined.includes('definitive') || combined.includes('disclosure')) {
    fileroomId = 'fr-2';
    folderId = 'fn-2-2';
    categoryName = 'Definitive Purchase Agreements';
    prefix = '2.2';
    isRestricted = true; // Privileged legal doc
  } else if (combined.includes('customer') || combined.includes('concentration') || combined.includes('client') || combined.includes('revenue by')) {
    fileroomId = 'fr-3';
    folderId = 'fn-3-1';
    categoryName = 'Customer Concentration & Sales';
    prefix = '3.1';
    if (combined.includes('concentration') || combined.includes('top client') || combined.includes('kk mechanical')) {
      detectedFindings.push({
        severity: 'bad',
        category: 'Customer Concentration',
        title: 'High Prime Contractor Account Concentration',
        description: 'Top accounts represent disproportionate share of operating billings. Customer retention agreement required.',
        financialImpactCents: 189119700,
      });
    }
  } else if (combined.includes('qoe') || combined.includes('quality of earnings') || combined.includes('add-back') || combined.includes('adjustment')) {
    fileroomId = 'fr-1';
    folderId = 'fn-1-4';
    categoryName = 'Quality of Earnings & Add-Back Schedules';
    prefix = '1.4';
    if (combined.includes('inventory') || combined.includes('335k') || combined.includes('336k')) {
      detectedFindings.push({
        severity: 'ugly',
        category: 'Quality of Earnings',
        title: '$335.7K Inventory Add-Back Lacks Physical Count Verification',
        description: 'Management added back $335,732 based on visual estimates rather than audited physical inventory counts.',
        financialImpactCents: 33573200,
      });
    }
    if (combined.includes('depreciation') || combined.includes('disallow') || combined.includes('180k')) {
      detectedFindings.push({
        severity: 'bad',
        category: 'Add-Back Disallowance',
        title: '$180K Unsupported Depreciation Add-Back Disallowed',
        description: 'Independent CPA audit disallowed $180,000 of owner equipment depreciation add-backs.',
        financialImpactCents: 18000000,
      });
    }
  } else if (combined.includes('tax') || combined.includes('1120') || combined.includes('return') || combined.includes('k-1')) {
    fileroomId = 'fr-1';
    folderId = 'fn-1-5';
    categoryName = 'Federal & State Tax Returns';
    prefix = '1.5';
    isRestricted = true;
  } else if (combined.includes('p&l') || combined.includes('income') || combined.includes('ebitda') || combined.includes('general ledger')) {
    fileroomId = 'fr-1';
    folderId = 'fn-1-2';
    categoryName = 'Historical P&L Statements';
    prefix = '1.2';
  } else {
    // Default model/financial
    fileroomId = 'fr-1';
    folderId = 'fn-1-1';
    categoryName = 'Consolidated Financial Models';
    prefix = '1.1';
    allowDownload = true;
  }

  const indexNumber = `${prefix}.${existingCountInFolder + 1}`;

  return {
    indexNumber,
    folderId,
    fileroomId,
    categoryName,
    title: doc.name,
    fileSizeBytes: doc.sizeBytes || 250000,
    mimeType: doc.mimeType || (doc.name.endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream'),
    isRestricted,
    allowDownload,
    detectedFindings,
  };
}

export function ingestDealPackage(documents: RawDocumentInput[]): IngestionResult {
  const folderCounts: Record<string, number> = {};
  const classifiedDocuments: ClassifiedDocument[] = [];

  for (const doc of documents) {
    const tempClass = classifyDocument(doc, 0);
    const count = folderCounts[tempClass.folderId] || 0;
    const classified = classifyDocument(doc, count);
    folderCounts[tempClass.folderId] = count + 1;
    classifiedDocuments.push(classified);
  }

  return {
    classifiedDocuments,
    extractedMetrics: {
      headlineTevCents: 1005000000, // $10.05M
      cashAtCloseCents: 529200000,  // $5.29M
      sellerRolloverBps: 2740,      // 27.4%
      realEstateTotalCents: 447000000, // $4.47M
    },
    recommendedSyndicates: [
      { name: 'Apex Capital Syndicate', classification: 'Tier 1 Private Equity Bidding Group', defaultRole: 'reviewer' },
      { name: 'Zions Senior Credit Facility', classification: 'Senior Secured Lending Syndicate', defaultRole: 'reviewer' },
      { name: 'Blue Rock Strategic Partners', classification: 'Secondary Strategic Bidder', defaultRole: 'question_only' },
      { name: 'KPMG Advisory & Audit', classification: 'External Financial Diligence Team', defaultRole: 'viewer' },
    ],
  };
}
