// 🐺 ACQUISITION AGENT — Data Layer
// Mock data seeded from Eric Miller's resume + Scottsdale AZ 30-mile radius

import type {
    Target,
    Application,
    ResumeProfile,
    MarketSnapshot,
} from './types';

// ============================================
// RESUME PROFILE (parsed from Eric's resume)
// ============================================

export const resumeProfile: ResumeProfile = {
    name: 'Eric Miller',
    location: 'Scottsdale, AZ 85253',
    email: 'ricomiller@icloud.com',
    phone: '480-287-2227',
    summary:
        'Innovative C-suite executive and technology strategist with extensive experience bridging financial technology innovation, artificial intelligence implementation, and digital transformation. Pioneering expertise in actual-possession technology, ledger-free digital ownership systems, and AI-driven financial platforms.',
    skills: [
        { name: 'AI-Driven Financial Platforms', category: 'AI_TECH', strength: 95 },
        { name: 'Actual-Possession Technology', category: 'AI_TECH', strength: 98 },
        { name: 'Smart Contract & Escrow Systems', category: 'AI_TECH', strength: 90 },
        { name: 'Platform Architecture & Scaling', category: 'DEVELOPMENT', strength: 92 },
        { name: 'API Integration & System Design', category: 'DEVELOPMENT', strength: 88 },
        { name: 'Next.js / React', category: 'DEVELOPMENT', strength: 85 },
        { name: 'TypeScript', category: 'DEVELOPMENT', strength: 82 },
        { name: 'Tailwind CSS', category: 'DESIGN', strength: 80 },
        { name: 'UX/Product Design', category: 'DESIGN', strength: 88 },
        { name: 'Dashboard & Data Visualization', category: 'DESIGN', strength: 92 },
        { name: 'Fintech Product Development', category: 'FINTECH', strength: 96 },
        { name: 'Digital Payment Systems', category: 'FINTECH', strength: 94 },
        { name: 'Blockchain Alternatives', category: 'FINTECH', strength: 90 },
        { name: 'Instant Settlement Architecture', category: 'FINTECH', strength: 88 },
        { name: 'Executive Leadership', category: 'LEADERSHIP', strength: 97 },
        { name: 'Strategic Partnerships', category: 'LEADERSHIP', strength: 95 },
        { name: 'Business Development & Scaling', category: 'LEADERSHIP', strength: 93 },
        { name: 'Process Automation', category: 'DEVELOPMENT', strength: 86 },
    ],
    experience: [
        {
            role: 'AI Technology Implementation Lead',
            company: 'ONLI Corporation (ONLI.AI)',
            period: '2024 – Present',
            highlights: [
                'Architected possession-based digital economy infrastructure',
                'Led ledger-free digital asset transfer systems — millisecond settlement',
                'Deployed across 47+ countries, $12.4B+ assets managed',
                '$23M+ annual cost savings through automated verification',
            ],
        },
        {
            role: 'Chief Operating Officer',
            company: 'Just AZC',
            period: '2024 – Present',
            highlights: [
                'Built proprietary CHIT system for secure cash-free B2B transactions',
                'Strategic partnerships with Brinks for regulatory compliance',
                'Dollar-for-dollar digital currency with zero settlement delays',
            ],
        },
        {
            role: 'Head Trader',
            company: 'Peachtree Partners',
            period: '2016 – 2024',
            highlights: [
                'Nation\'s largest non-traded REIT buyer — multi-million dollar operations',
                'Clearing for 70+ public companies',
                'Proprietary trading systems improving efficiency by 40%',
            ],
        },
        {
            role: 'CEO',
            company: 'Ovation Research / City Media',
            period: '2014 – 2016',
            highlights: [
                'Dual public company operations',
                'International hemp cultivation in Inner Mongolia',
                'Acquired and implemented Ebola.com during global health crisis',
            ],
        },
        {
            role: 'CEO',
            company: 'Investment Property Funding',
            period: '2006 – 2010',
            highlights: [
                'Built 45-person mortgage origination operation',
                'Conducted 300+ investment financing seminars',
                'Relationships with 20+ national mortgage lenders',
            ],
        },
    ],
    education: [
        'BA, Colorado College (1988-1990)',
        'AA, The Franklin College, Lugano, Switzerland (1986-1988)',
    ],
    keyAchievements: [
        'Deployed actual-possession tech eliminating blockchain dependencies',
        '$870M+ combined annual savings through intermediary elimination',
        'Systems supporting 47-country networks and $12.4B+ family offices',
        'Pioneered possession-based economy infrastructure',
    ],
};

// ============================================
// MARKET SNAPSHOT
// ============================================

export const marketSnapshot: MarketSnapshot = {
    activeRoles30mi: 47,
    primeTargets: 8,
    appsSubmitted: 3,
    strikeRate: 67,
    remoteOpportunities: 23,
    avgSalaryRange: '$145K – $210K',
    hotStacks: ['Next.js', 'React', 'TypeScript', 'Figma', 'Tailwind', 'Node.js'],
    topCompanyStages: ['Series A', 'Series B', 'Enterprise Digital Transformation'],
};

// ============================================
// TARGETS
// ============================================

export const targets: Target[] = [
    {
        id: 'TGT-001',
        company: 'FinVault Technologies',
        role: 'VP of Product Design',
        location: 'Tempe, AZ',
        distanceMiles: 12,
        isRemote: false,
        priority: 'HIGH_VALUE',
        scores: {
            strikeScore: 94,
            marketVelocity: 78,
            culturalFit: 92,
            radiusCheck: 12,
            stackAlignment: 91,
            equityPotential: 88,
            projectComplexity: 95,
        },
        techStack: ['Next.js', 'TypeScript', 'Tailwind', 'Figma', 'D3.js'],
        salary: '$185K – $225K + Equity',
        companyStage: 'Series B ($42M raised)',
        daysOpen: 4,
        applicantCount: 12,
        description:
            'Leading product design for a fintech platform rebuilding institutional trading dashboards. C-suite visibility. Founding design leadership role.',
        strategy:
            'Direct pedigree match — ONLI.AI platform architecture + Peachtree trading ops = perfect alignment. The Good Dogg Recovery Command dashboard demonstrates exactly the operational intelligence UX they need.',
        hiringManager: 'Sarah Chen',
        hiringManagerEmail: 's.chen@finvault.io',
        companyUrl: 'https://finvault.io',
        source: 'GitHub "Help Wanted" + LinkedIn Deep Scan',
        dateIdentified: '2026-02-20',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Company culture verified — engineer-led, direct communication valued', timestamp: '2026-02-20T08:15:00' },
            { type: 'RESUME_CUSTOMIZED', completed: true, detail: 'Emphasized ONLI.AI dashboard architecture and trading systems', timestamp: '2026-02-20T08:45:00' },
            { type: 'DIRECT_EMAIL', completed: false, detail: 'Pending: Direct email to Sarah Chen with portfolio link' },
        ],
    },
    {
        id: 'TGT-002',
        company: 'Arcadia Health Systems',
        role: 'Senior Product Designer — AI Platforms',
        location: 'Scottsdale, AZ',
        distanceMiles: 3,
        isRemote: false,
        priority: 'HIGH_VALUE',
        scores: {
            strikeScore: 89,
            marketVelocity: 65,
            culturalFit: 85,
            radiusCheck: 3,
            stackAlignment: 82,
            equityPotential: 72,
            projectComplexity: 88,
        },
        techStack: ['React', 'TypeScript', 'Figma', 'Python', 'AWS'],
        salary: '$165K – $195K',
        companyStage: 'Series C ($120M raised)',
        daysOpen: 8,
        applicantCount: 34,
        description:
            'Building AI-powered clinical decision dashboards for hospital systems. Data-heavy UX with real-time patient monitoring interfaces.',
        strategy:
            'The medical portal project (myeloma tracker) is a direct portfolio piece. AI implementation experience at ONLI.AI demonstrates platform-level thinking they need.',
        hiringManager: 'Dr. Michael Torres',
        companyUrl: 'https://arcadiahealth.com',
        source: 'Dribbble Agency Lead + Company Careers',
        dateIdentified: '2026-02-19',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Healthcare AI focus confirmed — building clinical dashboards', timestamp: '2026-02-19T14:00:00' },
            { type: 'RESUME_CUSTOMIZED', completed: true, detail: 'Added medical portal project to portfolio highlights', timestamp: '2026-02-19T15:30:00' },
            { type: 'APPLIED', completed: true, detail: 'Application submitted via company portal', timestamp: '2026-02-19T16:00:00' },
        ],
    },
    {
        id: 'TGT-003',
        company: 'Copper Canyon Ventures',
        role: 'Founding Designer — Investment Platform',
        location: 'Phoenix, AZ',
        distanceMiles: 18,
        isRemote: false,
        priority: 'HIGH_VALUE',
        scores: {
            strikeScore: 91,
            marketVelocity: 92,
            culturalFit: 96,
            radiusCheck: 18,
            stackAlignment: 94,
            equityPotential: 97,
            projectComplexity: 90,
        },
        techStack: ['Next.js', 'Tailwind', 'TypeScript', 'Framer Motion', 'Supabase'],
        salary: '$155K – $180K + 0.8% Equity',
        companyStage: 'Series A ($14M raised)',
        daysOpen: 2,
        applicantCount: 6,
        description:
            'First design hire for a fintech startup building investor relations dashboards and LP portals. Need someone who can own the entire design system from scratch.',
        strategy:
            'PERFECT "Enforcer-style" fit. Founding designer = total autonomy. Investment Property Funding + Peachtree + Good Dogg Investor Relations UI = unique positioning no other candidate has.',
        hiringManager: 'James Whitfield',
        hiringManagerEmail: 'james@coppercanyonvc.com',
        companyUrl: 'https://coppercanyonvc.com',
        source: 'AngelList + YC Startup Jobs',
        dateIdentified: '2026-02-20',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Founding team: 2 ex-Goldman engineers. Direct culture.', timestamp: '2026-02-20T07:00:00' },
            { type: 'RESUME_CUSTOMIZED', completed: false, detail: 'Need to emphasize investment platform & LP dashboard work' },
            { type: 'DIRECT_EMAIL', completed: false, detail: 'Pending: Hand-crafted infiltration email to James Whitfield' },
        ],
    },
    {
        id: 'TGT-004',
        company: 'Sonoran Digital Agency',
        role: 'Technical Design Lead',
        location: 'Mesa, AZ',
        distanceMiles: 22,
        isRemote: false,
        priority: 'RECONNAISSANCE',
        scores: {
            strikeScore: 72,
            marketVelocity: 55,
            culturalFit: 68,
            radiusCheck: 22,
            stackAlignment: 78,
            equityPotential: 45,
            projectComplexity: 65,
        },
        techStack: ['React', 'Tailwind', 'WordPress', 'Figma', 'GSAP'],
        salary: '$120K – $150K',
        companyStage: 'Established (15 years)',
        daysOpen: 14,
        applicantCount: 48,
        description:
            'Agency undergoing digital transformation — moving from WordPress to modern React stack. Need a lead who can architect the transition.',
        strategy:
            'GSAP skill gap flagged — suggest immediate portfolio tweak. Agency model means less autonomy but strong project variety. Backup target.',
        source: 'Behance Job Board',
        dateIdentified: '2026-02-18',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Agency portfolio reviewed — enterprise clients, B2B focus', timestamp: '2026-02-18T10:00:00' },
            { type: 'RECON', completed: true, detail: 'Monitoring — waiting for GSAP skill assessment', timestamp: '2026-02-18T11:00:00' },
        ],
    },
    {
        id: 'TGT-005',
        company: 'NexGen Payment Solutions',
        role: 'Head of Product',
        location: 'Remote (HQ: Austin, TX)',
        distanceMiles: 0,
        isRemote: true,
        priority: 'HIGH_VALUE',
        scores: {
            strikeScore: 87,
            marketVelocity: 70,
            culturalFit: 90,
            radiusCheck: 0,
            stackAlignment: 85,
            equityPotential: 82,
            projectComplexity: 92,
        },
        techStack: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS'],
        salary: '$195K – $240K + Equity',
        companyStage: 'Series B ($58M raised)',
        daysOpen: 6,
        applicantCount: 22,
        description:
            'Building next-gen payment infrastructure for SMBs. Need a Head of Product with fintech operations experience and ability to ship.',
        strategy:
            'Remote exception — comp ($240K+equity) exceeds local benchmarks significantly. AZC CHIT system + ONLI payment architecture = direct domain expertise. Flag: compensation justifies remote consideration.',
        hiringManager: 'Lisa Park',
        hiringManagerEmail: 'lisa@nexgenpay.com',
        companyUrl: 'https://nexgenpay.com',
        source: 'Slack Community (Fintech Founders)',
        dateIdentified: '2026-02-19',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Remote-first culture, async-heavy. Direct communication valued.', timestamp: '2026-02-19T09:00:00' },
            { type: 'RESUME_CUSTOMIZED', completed: true, detail: 'Highlighted AZC CHIT system and ONLI payment architecture', timestamp: '2026-02-19T10:00:00' },
            { type: 'APPLIED', completed: true, detail: 'Application submitted + direct LinkedIn message to Lisa Park', timestamp: '2026-02-19T11:00:00' },
        ],
    },
    {
        id: 'TGT-006',
        company: 'DesertTech Innovations',
        role: 'UX Architect',
        location: 'Chandler, AZ',
        distanceMiles: 25,
        isRemote: false,
        priority: 'RECONNAISSANCE',
        scores: {
            strikeScore: 65,
            marketVelocity: 42,
            culturalFit: 70,
            radiusCheck: 25,
            stackAlignment: 72,
            equityPotential: 55,
            projectComplexity: 68,
        },
        techStack: ['Angular', 'Figma', 'Storybook', 'Sass'],
        salary: '$130K – $160K',
        companyStage: 'Enterprise (IoT Division)',
        daysOpen: 21,
        applicantCount: 67,
        description:
            'Enterprise IoT dashboard redesign. Large team, structured process. Angular-based stack.',
        strategy:
            'Angular skill gap — would need pivot. Enterprise = less autonomy. Keep in reconnaissance for potential pivot if they modernize stack.',
        source: 'Indeed Deep Search',
        dateIdentified: '2026-02-17',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Enterprise IoT - large team environment', timestamp: '2026-02-17T12:00:00' },
            { type: 'RECON', completed: true, detail: 'Monitoring — Angular requirement is a friction point', timestamp: '2026-02-17T12:30:00' },
        ],
    },
    {
        id: 'TGT-007',
        company: 'Cactus Fintech',
        role: 'Senior Product Designer',
        location: 'Scottsdale, AZ',
        distanceMiles: 5,
        isRemote: false,
        priority: 'AUTOMATED',
        scores: {
            strikeScore: 58,
            marketVelocity: 35,
            culturalFit: 62,
            radiusCheck: 5,
            stackAlignment: 65,
            equityPotential: 40,
            projectComplexity: 55,
        },
        techStack: ['Figma', 'React', 'Material UI'],
        salary: '$110K – $140K',
        companyStage: 'Seed',
        daysOpen: 30,
        applicantCount: 89,
        description:
            'Early-stage fintech building budgeting tools. Junior team, limited resources.',
        strategy:
            'Mass apply — proximity is good but comp and complexity are below target. Automated submission only.',
        source: 'LinkedIn Easy Apply',
        dateIdentified: '2026-02-15',
        actions: [
            { type: 'APPLIED', completed: true, detail: 'Automated submission via LinkedIn', timestamp: '2026-02-15T14:00:00' },
        ],
    },
    {
        id: 'TGT-008',
        company: 'Presidio Digital',
        role: 'Design Systems Lead',
        location: 'Remote (HQ: San Francisco, CA)',
        distanceMiles: 0,
        isRemote: true,
        priority: 'RECONNAISSANCE',
        scores: {
            strikeScore: 76,
            marketVelocity: 60,
            culturalFit: 82,
            radiusCheck: 0,
            stackAlignment: 88,
            equityPotential: 70,
            projectComplexity: 78,
        },
        techStack: ['Next.js', 'Tailwind', 'Storybook', 'Figma', 'Framer'],
        salary: '$160K – $190K',
        companyStage: 'Series A ($22M raised)',
        daysOpen: 10,
        applicantCount: 41,
        description:
            'Building design system for B2B SaaS product. Remote-first, highly collaborative team.',
        strategy:
            'Good stack alignment. Framer skill gap flagged — suggest building one project in Framer this week. Good backup if local targets don\'t convert.',
        source: 'Dribbble Jobs',
        dateIdentified: '2026-02-18',
        actions: [
            { type: 'SCANNED', completed: true, detail: 'Remote-first, design-led culture', timestamp: '2026-02-18T09:00:00' },
            { type: 'RECON', completed: true, detail: 'Monitoring — need Framer portfolio piece first', timestamp: '2026-02-18T10:00:00' },
        ],
    },
];

// ============================================
// APPLICATIONS
// ============================================

export const applications: Application[] = [
    {
        id: 'APP-001',
        targetId: 'TGT-002',
        company: 'Arcadia Health Systems',
        role: 'Senior Product Designer — AI Platforms',
        method: 'MANUAL',
        status: 'SUBMITTED',
        dateApplied: '2026-02-19',
        contactName: 'Dr. Michael Torres',
        strikeScore: 89,
        notes: 'Application via company portal. Portfolio link included.',
    },
    {
        id: 'APP-002',
        targetId: 'TGT-005',
        company: 'NexGen Payment Solutions',
        role: 'Head of Product',
        method: 'DIRECT_EMAIL',
        status: 'IN_REVIEW',
        dateApplied: '2026-02-19',
        contactName: 'Lisa Park',
        contactEmail: 'lisa@nexgenpay.com',
        strikeScore: 87,
        notes: 'Direct LinkedIn message + application. Lisa viewed profile.',
    },
    {
        id: 'APP-003',
        targetId: 'TGT-007',
        company: 'Cactus Fintech',
        role: 'Senior Product Designer',
        method: 'AUTO',
        status: 'PENDING',
        dateApplied: '2026-02-15',
        strikeScore: 58,
        notes: 'Automated LinkedIn Easy Apply. Low priority.',
    },
];

// ============================================
// SKILL GAPS
// ============================================

export const skillGaps = [
    {
        skill: 'GSAP Animation',
        relevantTarget: 'TGT-004 (Sonoran Digital Agency)',
        urgency: 'LOW',
        suggestion: 'Build one micro-animation project this weekend. 4-hour investment.',
    },
    {
        skill: 'Framer',
        relevantTarget: 'TGT-008 (Presidio Digital)',
        urgency: 'MEDIUM',
        suggestion: 'Recreate one Good Dogg component in Framer. Publish to portfolio. 6-hour investment.',
    },
    {
        skill: 'Angular',
        relevantTarget: 'TGT-006 (DesertTech Innovations)',
        urgency: 'LOW',
        suggestion: 'Skip — Angular pivot not worth the investment unless comp exceeds $180K.',
    },
];
