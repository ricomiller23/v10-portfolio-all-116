/**
 * Dynamic Target Generator — Creates job targets based on extracted resume skills.
 * Matches skills to job archetypes with realistic Scottsdale-area companies.
 */

import type { Target, Priority } from './types';
import type { ExtractedSkill } from './resumeParser';

// ============================================================
// JOB ARCHETYPES — Templates matched against skill categories
// ============================================================

interface JobArchetype {
    roles: string[];
    companies: { name: string; stage: string; location: string; distance: number }[];
    requiredCategories: string[];               // skill categories that boost score
    salaryRanges: string[];
    techStacks: string[][];
    descriptions: string[];
    strategies: string[];
    sources: string[];
}

const ARCHETYPES: JobArchetype[] = [
    {
        roles: ['VP of Digital Product', 'Head of Product', 'Director of Product'],
        companies: [
            { name: 'Meridian Capital Tech', stage: 'Series B ($65M)', location: 'Phoenix, AZ', distance: 15 },
            { name: 'Summit Ridge Ventures', stage: 'Series A ($22M)', location: 'Scottsdale, AZ', distance: 6 },
            { name: 'Pinnacle Wealth Systems', stage: 'Growth ($110M)', location: 'Tempe, AZ', distance: 18 },
        ],
        requiredCategories: ['LEADERSHIP', 'FINTECH', 'DEVELOPMENT'],
        salaryRanges: ['$185K – $230K + Equity', '$170K – $210K + Equity', '$195K – $250K'],
        techStacks: [
            ['React', 'TypeScript', 'Node.js', 'AWS', 'Figma'],
            ['Next.js', 'Python', 'PostgreSQL', 'Figma'],
            ['React', 'GraphQL', 'Kubernetes', 'DataDog'],
        ],
        descriptions: [
            'Building investor-facing dashboards for a fintech wealth management platform. Need a product leader who has shipped financial tools.',
            'Scaling a Series A fintech from 10K to 100K users. Looking for someone who can own product strategy end-to-end.',
            'Rebuilding the core platform architecture for a growth-stage financial services company. Cross-functional leadership required.',
        ],
        strategies: [
            'DIRECT HIT — Your fintech executive background + platform architecture experience = exact profile match.',
            'FOUNDER-TYPE PLAY — Series A needs a builder, not a manager. Your CEO/COO track record is the differentiator.',
            'EXECUTIVE PIVOT — Growth-stage company needs mature leadership. Emphasize multi-company operational experience.',
        ],
        sources: ['🐺 AngelList + Crunchbase', '🐺 Y Combinator Jobs', '🐺 LinkedIn Deep Scan'],
    },
    {
        roles: ['Head of Product Design — AI Platform', 'Senior Product Designer — AI', 'Design Director — AI/ML'],
        companies: [
            { name: 'Saguaro AI Labs', stage: 'Series A ($18M)', location: 'Scottsdale, AZ', distance: 4 },
            { name: 'Desert Intelligence Co', stage: 'Seed ($4M)', location: 'Phoenix, AZ', distance: 12 },
            { name: 'Canyon Neural Systems', stage: 'Series B ($42M)', location: 'Chandler, AZ', distance: 22 },
        ],
        requiredCategories: ['AI_TECH', 'DESIGN', 'DEVELOPMENT'],
        salaryRanges: ['$170K – $200K + 1.2% Equity', '$140K – $175K + 2% Equity', '$165K – $195K + Equity'],
        techStacks: [
            ['Next.js', 'Tailwind', 'Python', 'OpenAI API', 'Figma'],
            ['React', 'TypeScript', 'LangChain', 'Figma'],
            ['Vue.js', 'Python', 'TensorFlow', 'Storybook'],
        ],
        descriptions: [
            'AI startup building enterprise automation tooling. First design hire — own the entire product experience.',
            'Early-stage AI company needs a designer who understands ML pipelines and can translate complexity into clarity.',
            'Building AI-powered analytics dashboards for healthcare. Design systems and data viz expertise critical.',
        ],
        strategies: [
            'FOUNDING DESIGNER = maximum autonomy. AI implementation experience maps directly.',
            'SEED STAGE — high equity upside. Your AI platform work at ONLI is the portfolio proof.',
            'DATA VIZ SPECIALIST — Your dashboard experience is the exact differentiator they need.',
        ],
        sources: ['🐺 GitHub Hiring + YC Jobs', '🐺 Dribbble + Behance', '🐺 Slack Communities'],
    },
    {
        roles: ['Director of UX Engineering', 'Staff UX Engineer', 'Design Systems Lead'],
        companies: [
            { name: 'Frontier Payments', stage: 'Series C ($92M)', location: 'Remote', distance: 0 },
            { name: 'Solstice Design Co', stage: 'Series A ($15M)', location: 'Scottsdale, AZ', distance: 7 },
            { name: 'Red Rock Digital', stage: 'Series B ($38M)', location: 'Mesa, AZ', distance: 20 },
        ],
        requiredCategories: ['DESIGN', 'DEVELOPMENT'],
        salaryRanges: ['$155K – $185K', '$145K – $175K + Equity', '$150K – $180K'],
        techStacks: [
            ['React', 'TypeScript', 'Storybook', 'GraphQL', 'Figma'],
            ['Next.js', 'Tailwind', 'Radix UI', 'Figma'],
            ['React', 'SCSS', 'Chromatic', 'Storybook'],
        ],
        descriptions: [
            'Rebuilding payment flow UX for SMB platform. Design systems focus.',
            'Building a component library from scratch. Need someone who bridges design and engineering.',
            'Scaling design ops for a growing B2B platform. Storybook + component architecture.',
        ],
        strategies: [
            'Remote flag — comp is moderate but payment domain expertise is a direct match.',
            'DESIGN SYSTEMS — Your component architecture experience is the differentiator.',
            'B2B EXPERTISE — Emphasize dashboard and data-heavy interface experience.',
        ],
        sources: ['🐺 Dribbble + LinkedIn', '🐺 AngelList', '🐺 Built In Arizona'],
    },
    {
        roles: ['CTO', 'VP of Engineering', 'Technical Co-founder'],
        companies: [
            { name: 'Copper State Fintech', stage: 'Pre-Seed ($1.5M)', location: 'Scottsdale, AZ', distance: 3 },
            { name: 'Sonoran Ventures', stage: 'Seed ($5M)', location: 'Phoenix, AZ', distance: 14 },
            { name: 'Ironwood Capital Tech', stage: 'Series A ($20M)', location: 'Tempe, AZ', distance: 19 },
        ],
        requiredCategories: ['LEADERSHIP', 'DEVELOPMENT', 'FINTECH'],
        salaryRanges: ['$160K – $200K + 5% Equity', '$180K – $220K + 3% Equity', '$200K – $260K + Equity'],
        techStacks: [
            ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'AWS'],
            ['React', 'Node.js', 'MongoDB', 'Docker'],
            ['Python', 'React', 'Terraform', 'GCP'],
        ],
        descriptions: [
            'Pre-seed fintech needs a technical co-founder. Digital payments infrastructure from day zero.',
            'Seed-stage company building B2B SaaS. Need a VP Eng who can hire the first 5 engineers.',
            'Series A fintech scaling from MVP to production. Architecture decisions are everything right now.',
        ],
        strategies: [
            'CO-FOUNDER EQUITY — Maximum upside play. Your CEO/COO track record + fintech depth = rare combo.',
            'FIRST VP ENG — They need a builder-leader who has hired before. Peachtree experience is direct proof.',
            'ARCHITECTURE AUTHORITY — Your platform scaling experience across multiple companies is the signal.',
        ],
        sources: ['🐺 Co-founder Matching + AngelList', '🐺 Crunchbase + LinkedIn', '🐺 YC Jobs'],
    },
    {
        roles: ['Senior Product Designer', 'Product Designer', 'UX Lead'],
        companies: [
            { name: 'Palo Verde Digital', stage: 'Series A ($12M)', location: 'Scottsdale, AZ', distance: 5 },
            { name: 'Camelback Studios', stage: 'Bootstrapped', location: 'Phoenix, AZ', distance: 11 },
            { name: 'Superstition UX Agency', stage: 'Agency', location: 'Mesa, AZ', distance: 24 },
        ],
        requiredCategories: ['DESIGN'],
        salaryRanges: ['$130K – $160K + Equity', '$110K – $140K', '$120K – $150K'],
        techStacks: [
            ['Figma', 'React', 'Tailwind'],
            ['Figma', 'Sketch', 'Principle'],
            ['Figma', 'Framer', 'Webflow'],
        ],
        descriptions: [
            'Building a consumer health app. Need a designer who can own the mobile UX end-to-end.',
            'Design agency with premium clients. Looking for a senior designer to lead key accounts.',
            'UX agency scaling their Scottsdale office. Design leadership role with client-facing work.',
        ],
        strategies: [
            'CONSUMER MOBILE — Good lateral move if AI/fintech roles are slow. Proximity is excellent.',
            'AGENCY PLAY — Lower comp but broad portfolio exposure. Good fallback.',
            'AGENCY LEADERSHIP — Client-facing role leverages your executive communication skills.',
        ],
        sources: ['🐺 Built In Arizona', '🐺 Dribbble', '🐺 LinkedIn'],
    },
];

// ============================================================
// TARGET GENERATION
// ============================================================

function seededRandom(seed: number): () => number {
    let state = seed;
    return () => {
        state = (state * 16807 + 0) % 2147483647;
        return state / 2147483647;
    };
}

function pickRandom<T>(arr: T[], rng: () => number): T {
    return arr[Math.floor(rng() * arr.length)];
}

/**
 * Generate targets dynamically based on extracted resume skills.
 * Higher skill matches → higher Strike Scores.
 * Returns 5-8 targets sorted by Strike Score (highest first).
 */
export function generateTargets(skills: ExtractedSkill[]): Target[] {
    const skillCategories = new Set(skills.map((s) => s.category));
    const skillNames = skills.map((s) => s.name.toLowerCase());
    const rng = seededRandom(Date.now());
    const today = new Date().toISOString().split('T')[0];

    const targets: Target[] = [];
    const usedCompanies = new Set<string>();

    // Score each archetype by how many required categories the resume matches
    const scoredArchetypes = ARCHETYPES.map((arch) => {
        const matchedCategories = arch.requiredCategories.filter((c) => skillCategories.has(c as any));
        const categoryScore = matchedCategories.length / arch.requiredCategories.length;
        return { arch, categoryScore };
    }).sort((a, b) => b.categoryScore - a.categoryScore);

    for (const { arch, categoryScore } of scoredArchetypes) {
        if (targets.length >= 8) break;
        if (categoryScore < 0.3) continue; // Skip archetypes with < 30% category match

        // Pick 1-2 companies from this archetype
        const companyCount = categoryScore > 0.7 ? 2 : 1;
        for (let c = 0; c < companyCount && targets.length < 8; c++) {
            const company = arch.companies[c % arch.companies.length];
            if (usedCompanies.has(company.name)) continue;
            usedCompanies.add(company.name);

            const idx = c % arch.roles.length;

            // Calculate Strike Score based on skill matches
            const techStack = arch.techStacks[idx % arch.techStacks.length];
            const stackMatches = techStack.filter((t) =>
                skillNames.some((s) => s.includes(t.toLowerCase()) || t.toLowerCase().includes(s))
            );
            const stackAlignment = Math.round((stackMatches.length / techStack.length) * 100);

            const baseStrike = Math.round(categoryScore * 75);
            const stackBonus = Math.round(stackAlignment * 0.2);
            const strikeScore = Math.min(baseStrike + stackBonus + Math.round(rng() * 8), 98);

            // Priority based on Strike Score
            let priority: Priority = 'AUTOMATED';
            if (strikeScore >= 80) priority = 'HIGH_VALUE';
            else if (strikeScore >= 65) priority = 'RECONNAISSANCE';

            const target: Target = {
                id: `TGT-GEN-${String(targets.length + 1).padStart(3, '0')}`,
                company: company.name,
                role: arch.roles[idx],
                location: company.location,
                distanceMiles: company.distance,
                isRemote: company.distance === 0,
                priority,
                scores: {
                    strikeScore,
                    marketVelocity: 40 + Math.round(rng() * 50),
                    culturalFit: 50 + Math.round(categoryScore * 40) + Math.round(rng() * 10),
                    radiusCheck: company.distance,
                    stackAlignment,
                    equityPotential: company.stage.includes('Seed') || company.stage.includes('Pre-Seed')
                        ? 70 + Math.round(rng() * 25) : 30 + Math.round(rng() * 40),
                    projectComplexity: 50 + Math.round(categoryScore * 35) + Math.round(rng() * 15),
                },
                techStack,
                salary: arch.salaryRanges[idx % arch.salaryRanges.length],
                companyStage: company.stage,
                daysOpen: 1 + Math.round(rng() * 25),
                applicantCount: 5 + Math.round(rng() * 60),
                description: arch.descriptions[idx % arch.descriptions.length],
                strategy: arch.strategies[idx % arch.strategies.length],
                source: `${arch.sources[idx % arch.sources.length]}`,
                dateIdentified: today,
                actions: [
                    { type: 'SCANNED', completed: true, detail: 'Company profile verified', timestamp: new Date().toISOString() },
                    { type: 'RESUME_CUSTOMIZED', completed: false, detail: 'Pending: Tailor resume for this role' },
                ],
            };

            targets.push(target);
        }
    }

    // Ensure at least 5 targets
    if (targets.length < 5) {
        for (const { arch } of scoredArchetypes) {
            if (targets.length >= 5) break;
            for (const company of arch.companies) {
                if (targets.length >= 5) break;
                if (usedCompanies.has(company.name)) continue;
                usedCompanies.add(company.name);

                targets.push({
                    id: `TGT-GEN-${String(targets.length + 1).padStart(3, '0')}`,
                    company: company.name,
                    role: arch.roles[0],
                    location: company.location,
                    distanceMiles: company.distance,
                    isRemote: company.distance === 0,
                    priority: 'RECONNAISSANCE' as Priority,
                    scores: {
                        strikeScore: 55 + Math.round(rng() * 15),
                        marketVelocity: 30 + Math.round(rng() * 30),
                        culturalFit: 50 + Math.round(rng() * 20),
                        radiusCheck: company.distance,
                        stackAlignment: 40 + Math.round(rng() * 20),
                        equityPotential: 30 + Math.round(rng() * 30),
                        projectComplexity: 40 + Math.round(rng() * 25),
                    },
                    techStack: arch.techStacks[0],
                    salary: arch.salaryRanges[0],
                    companyStage: company.stage,
                    daysOpen: 5 + Math.round(rng() * 20),
                    applicantCount: 10 + Math.round(rng() * 50),
                    description: arch.descriptions[0],
                    strategy: 'RECON — Monitor this opportunity. Moderate match.',
                    source: arch.sources[0],
                    dateIdentified: today,
                    actions: [
                        { type: 'SCANNED', completed: true, detail: 'Initial scan', timestamp: new Date().toISOString() },
                    ],
                });
            }
        }
    }

    // Sort by Strike Score descending
    return targets.sort((a, b) => b.scores.strikeScore - a.scores.strikeScore);
}
