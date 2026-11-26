import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

interface ProvisionOptions {
  dealCodename: string;
  dealName: string;
  headlineTevCents: number;
}

function parseArgs(): ProvisionOptions {
  const args = process.argv.slice(2);
  let dealCodename = 'project-new';
  let dealName = 'Project New Deal Room';
  let headlineTevCents = 1000000000; // $10M

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--codename' && args[i + 1]) dealCodename = args[i + 1];
    if (args[i] === '--name' && args[i + 1]) dealName = args[i + 1];
    if (args[i] === '--tev' && args[i + 1]) headlineTevCents = parseInt(args[i + 1], 10) * 100;
  }

  return { dealCodename, dealName, headlineTevCents };
}

async function provisionDeal() {
  const opts = parseArgs();
  console.log(`=======================================================`);
  console.log(`SINGLE-TENANT VDR PROVISIONER • DATASITE SPEC`);
  console.log(`=======================================================`);
  console.log(`Codename:     ${opts.dealCodename}`);
  console.log(`Deal Name:    ${opts.dealName}`);
  console.log(`Headline TEV: $${(opts.headlineTevCents / 100).toLocaleString()}`);
  console.log(`Tenant Model: STRICT ISOLATED (1 DB, 1 S3 BUCKET, 1 VERCEL PROJECT)`);
  console.log(`-------------------------------------------------------`);

  const dataDir = path.join(process.cwd(), '.data');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const genesisHash = crypto.createHash('sha256').update(`GENESIS|${opts.dealCodename}|${Date.now()}`).digest('hex');

  const newStore = {
    dealTerms: {
      id: crypto.randomUUID(),
      dealName: opts.dealName,
      dealCodename: opts.dealCodename,
      state: 'setup',
      headlineTevCents: opts.headlineTevCents,
      cashAtCloseCents: Math.round(opts.headlineTevCents * 0.55),
      sellerRolloverBasisPoints: 2500, // 25%
      sellerNoteTerms: {
        principalCents: Math.round(opts.headlineTevCents * 0.15),
        interestRateBps: 800,
        termMonths: 36,
        balloon: true,
      },
      realEstateTerms: 'Subject to independent appraisals and closing conditions.',
      ndaText: 'CONFIDENTIALITY & NON-DISCLOSURE AGREEMENT...',
      disclaimerText: 'Strictly confidential and proprietary.',
      watermarkTemplate: 'CONFIDENTIAL • {email} • {timestamp} • {ip}',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    dealTargets: [],
    teams: [
      { id: 't-admin', name: 'Deal Sponsor & Counsel', classification: 'Admin', canSeeOtherTeamsQuestions: true },
      { id: 't-buyer-1', name: 'Primary Bidding Syndicate', classification: 'Buyer', canSeeOtherTeamsQuestions: false },
    ],
    users: [
      {
        id: 'u-lead-admin',
        email: 'admin@deal-sponsor.com',
        fullName: 'Lead Deal Administrator',
        organization: 'Deal Sponsor',
        role: 'admin',
        teamId: 't-admin',
        mfaSecret: 'JBSWY3DPEHPK3PXP',
        mfaEnabled: true,
        ndaAcceptedAt: new Date().toISOString(),
        isActive: true,
      }
    ],
    filerooms: [
      { id: 'fr-1', name: '1. Financial & Tax Records', indexPrefix: '1', orderIndex: 1 },
      { id: 'fr-2', name: '2. Corporate & Transaction Legal Papers', indexPrefix: '2', orderIndex: 2 },
      { id: 'fr-3', name: '3. Commercial & Customer Diligence', indexPrefix: '3', orderIndex: 3 },
      { id: 'fr-4', name: '4. Operations & Assets', indexPrefix: '4', orderIndex: 4 },
    ],
    folderNodes: [
      { id: 'fn-1-1', fileroomId: 'fr-1', parentId: null, indexNumber: '1.1', name: 'Consolidated Models', orderIndex: 1 },
      { id: 'fn-1-2', fileroomId: 'fr-1', parentId: null, indexNumber: '1.2', name: 'Historical Financials', orderIndex: 2 },
      { id: 'fn-2-1', fileroomId: 'fr-2', parentId: null, indexNumber: '2.1', name: 'Letters of Intent & Extensions', orderIndex: 1 },
    ],
    documents: [],
    accessGrants: [],
    qnaCategories: [
      { id: 'qc-1', name: 'Financial & Accounting' },
      { id: 'qc-2', name: 'Legal & Contracts' },
      { id: 'qc-3', name: 'Commercial & Customers' },
    ],
    qnaQuestions: [],
    qnaAnswers: [],
    trackerItems: [],
    dealFindings: [],
    auditLogs: [
      {
        id: 'aud-0',
        sequenceNumber: 1,
        previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
        eventHash: genesisHash,
        userId: 'u-lead-admin',
        userEmail: 'admin@deal-sponsor.com',
        action: 'PROJECT_PROVISIONED',
        resourceType: 'project',
        resourceId: opts.dealCodename,
        ipAddress: '127.0.0.1',
        userAgent: 'CLI Provisioner',
        metadataJson: opts,
        timestamp: new Date().toISOString(),
      }
    ],
  };

  const storeFile = path.join(dataDir, 'vdr-store.json');
  fs.writeFileSync(storeFile, JSON.stringify(newStore, null, 2), 'utf-8');

  console.log(`[SUCCESS] New deal room store generated at: ${storeFile}`);
  console.log(`[SECURITY] Genesis Block Hash: ${genesisHash}`);
  console.log(`[NEXT STEP] Run 'npm run dev' to begin staging filerooms in 'setup' mode.`);
}

provisionDeal();
