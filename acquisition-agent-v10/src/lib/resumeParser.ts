/**
 * Resume Parser — Extracts text from PDF/TXT/MD files client-side
 * and matches against a skills dictionary.
 */

import type { SkillCategory } from './types';

// ============================================================
// SKILLS DICTIONARY — Keywords mapped to categories
// ============================================================

export interface ExtractedSkill {
    name: string;
    category: SkillCategory;
    strength: number; // 60-98 based on frequency/context
}

interface SkillEntry {
    display: string;
    keywords: string[];
    category: SkillCategory;
    baseStrength: number;
}

const SKILLS_DICTIONARY: SkillEntry[] = [
    // AI & Emerging Tech
    { display: 'AI Implementation', keywords: ['artificial intelligence', 'ai implementation', 'ai-driven', 'ai platform', 'machine learning', 'ml model', 'deep learning'], category: 'AI_TECH', baseStrength: 90 },
    { display: 'Natural Language Processing', keywords: ['nlp', 'natural language', 'language model', 'llm', 'gpt', 'openai', 'chatgpt', 'prompt engineering'], category: 'AI_TECH', baseStrength: 85 },
    { display: 'Computer Vision', keywords: ['computer vision', 'image recognition', 'object detection', 'opencv'], category: 'AI_TECH', baseStrength: 82 },
    { display: 'Blockchain / Web3', keywords: ['blockchain', 'web3', 'smart contract', 'solidity', 'ethereum', 'defi', 'nft', 'crypto'], category: 'AI_TECH', baseStrength: 80 },
    { display: 'Data Science', keywords: ['data science', 'data analysis', 'analytics', 'data visualization', 'tableau', 'power bi', 'looker', 'bigquery'], category: 'AI_TECH', baseStrength: 82 },

    // Development
    { display: 'React', keywords: ['react', 'react.js', 'reactjs', 'react native'], category: 'DEVELOPMENT', baseStrength: 88 },
    { display: 'Next.js', keywords: ['next.js', 'nextjs', 'next js', 'vercel'], category: 'DEVELOPMENT', baseStrength: 86 },
    { display: 'TypeScript', keywords: ['typescript', 'ts', 'typed javascript'], category: 'DEVELOPMENT', baseStrength: 85 },
    { display: 'JavaScript', keywords: ['javascript', 'js', 'es6', 'ecmascript', 'node.js', 'nodejs', 'express'], category: 'DEVELOPMENT', baseStrength: 88 },
    { display: 'Python', keywords: ['python', 'django', 'flask', 'fastapi', 'pandas', 'numpy', 'pytorch', 'tensorflow'], category: 'DEVELOPMENT', baseStrength: 85 },
    { display: 'Platform Architecture', keywords: ['platform architecture', 'system design', 'microservices', 'api design', 'rest api', 'graphql', 'system architecture', 'scalable'], category: 'DEVELOPMENT', baseStrength: 90 },
    { display: 'Cloud Infrastructure', keywords: ['aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s', 'terraform', 'ci/cd', 'devops'], category: 'DEVELOPMENT', baseStrength: 84 },
    { display: 'Mobile Development', keywords: ['ios', 'android', 'swift', 'kotlin', 'flutter', 'react native', 'mobile app'], category: 'DEVELOPMENT', baseStrength: 82 },
    { display: 'Database Design', keywords: ['sql', 'postgresql', 'mysql', 'mongodb', 'redis', 'dynamodb', 'database', 'data modeling'], category: 'DEVELOPMENT', baseStrength: 83 },
    { display: 'Process Automation', keywords: ['automation', 'process automation', 'workflow automation', 'rpa', 'scripting'], category: 'DEVELOPMENT', baseStrength: 80 },

    // Design & UX
    { display: 'UX/Product Design', keywords: ['ux', 'user experience', 'product design', 'interaction design', 'usability', 'user research', 'wireframe', 'prototype'], category: 'DESIGN', baseStrength: 88 },
    { display: 'UI Design', keywords: ['ui design', 'visual design', 'interface design', 'responsive design', 'mobile design'], category: 'DESIGN', baseStrength: 85 },
    { display: 'Design Systems', keywords: ['design system', 'component library', 'style guide', 'atomic design', 'storybook'], category: 'DESIGN', baseStrength: 84 },
    { display: 'Figma', keywords: ['figma', 'sketch', 'adobe xd', 'invision'], category: 'DESIGN', baseStrength: 82 },
    { display: 'Dashboard & Data Viz', keywords: ['dashboard', 'data visualization', 'charts', 'graphs', 'd3', 'recharts'], category: 'DESIGN', baseStrength: 86 },
    { display: 'Tailwind CSS', keywords: ['tailwind', 'tailwindcss', 'css framework'], category: 'DESIGN', baseStrength: 78 },
    { display: 'CSS / Styling', keywords: ['css', 'scss', 'sass', 'less', 'styled-components', 'emotion', 'css modules'], category: 'DESIGN', baseStrength: 80 },

    // Fintech
    { display: 'Fintech Product Development', keywords: ['fintech', 'financial technology', 'banking', 'neobank', 'insurtech', 'regtech'], category: 'FINTECH', baseStrength: 92 },
    { display: 'Digital Payment Systems', keywords: ['payment', 'payment processing', 'stripe', 'paypal', 'digital payments', 'payment gateway', 'checkout', 'billing'], category: 'FINTECH', baseStrength: 88 },
    { display: 'Trading Systems', keywords: ['trading', 'algo trading', 'algorithmic', 'market making', 'order management', 'execution', 'hedge fund'], category: 'FINTECH', baseStrength: 85 },
    { display: 'Compliance & Regulatory', keywords: ['compliance', 'regulatory', 'kyc', 'aml', 'sox', 'gdpr', 'hipaa', 'sec', 'finra'], category: 'FINTECH', baseStrength: 82 },
    { display: 'Investment Management', keywords: ['investment', 'portfolio', 'wealth management', 'asset management', 'reit', 'real estate investment'], category: 'FINTECH', baseStrength: 86 },

    // Leadership
    { display: 'Executive Leadership', keywords: ['ceo', 'cto', 'coo', 'cpo', 'vp', 'vice president', 'director', 'head of', 'chief', 'c-suite', 'executive'], category: 'LEADERSHIP', baseStrength: 95 },
    { display: 'Team Management', keywords: ['team lead', 'team management', 'managed a team', 'direct reports', 'cross-functional', 'hiring', 'mentoring'], category: 'LEADERSHIP', baseStrength: 88 },
    { display: 'Strategic Partnerships', keywords: ['partnerships', 'strategic partnership', 'business development', 'bd', 'alliance', 'joint venture'], category: 'LEADERSHIP', baseStrength: 86 },
    { display: 'Product Management', keywords: ['product management', 'product manager', 'product owner', 'roadmap', 'backlog', 'agile', 'scrum', 'sprint', 'prd'], category: 'LEADERSHIP', baseStrength: 88 },
    { display: 'Business Strategy', keywords: ['strategy', 'go-to-market', 'gtm', 'market analysis', 'competitive analysis', 'business model', 'revenue', 'growth'], category: 'LEADERSHIP', baseStrength: 90 },
    { display: 'Fundraising', keywords: ['fundraising', 'series a', 'series b', 'series c', 'venture capital', 'vc', 'seed round', 'investor', 'pitch deck', 'raise'], category: 'LEADERSHIP', baseStrength: 84 },
];

// ============================================================
// TEXT EXTRACTION
// ============================================================

/**
 * Extract text from a File object.
 * - PDFs: uses pdf.js
 * - TXT/MD/DOC: uses FileReader
 */
export async function extractTextFromFile(file: File): Promise<string> {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (ext === 'pdf') {
        return extractFromPDF(file);
    }

    // Plain text files (txt, md, doc treated as text)
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}

async function extractFromPDF(file: File): Promise<string> {
    // Dynamic import of pdf.js to avoid SSR issues
    const pdfjsLib = await import('pdfjs-dist');

    // Set the worker source
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    const textParts: string[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pageText = (textContent.items as any[])
            .filter((item) => 'str' in item)
            .map((item) => item.str)
            .join(' ');
        textParts.push(pageText);
    }

    return textParts.join('\n');
}

// ============================================================
// SKILL MATCHING
// ============================================================

/**
 * Match extracted resume text against the skills dictionary.
 * Returns skills sorted by strength (highest first).
 */
export function extractSkillsFromText(text: string): ExtractedSkill[] {
    const lowerText = text.toLowerCase();
    const matched: ExtractedSkill[] = [];

    for (const entry of SKILLS_DICTIONARY) {
        const hits = entry.keywords.filter((kw) => lowerText.includes(kw));
        if (hits.length > 0) {
            // More keyword hits = higher strength (capped at 98)
            const bonus = Math.min((hits.length - 1) * 3, 8);
            matched.push({
                name: entry.display,
                category: entry.category,
                strength: Math.min(entry.baseStrength + bonus, 98),
            });
        }
    }

    // Sort by strength descending
    return matched.sort((a, b) => b.strength - a.strength);
}

/**
 * Detect a professional title from resume text.
 */
export function detectTitle(text: string): string {
    const lowerText = text.toLowerCase();

    const titlePatterns: [string, string][] = [
        ['chief executive officer', 'Chief Executive Officer'],
        ['chief technology officer', 'Chief Technology Officer'],
        ['chief operating officer', 'Chief Operating Officer'],
        ['chief product officer', 'Chief Product Officer'],
        ['ceo', 'Chief Executive Officer'],
        ['cto', 'Chief Technology Officer'],
        ['coo', 'Chief Operating Officer'],
        ['cpo', 'Chief Product Officer'],
        ['vp of product', 'VP of Product'],
        ['vp of engineering', 'VP of Engineering'],
        ['vice president', 'Vice President'],
        ['head of product', 'Head of Product'],
        ['head of design', 'Head of Design'],
        ['head of engineering', 'Head of Engineering'],
        ['director of product', 'Director of Product'],
        ['director of engineering', 'Director of Engineering'],
        ['director of ux', 'Director of UX'],
        ['senior product designer', 'Senior Product Designer'],
        ['staff engineer', 'Staff Engineer'],
        ['senior software engineer', 'Senior Software Engineer'],
        ['product manager', 'Product Manager'],
        ['software engineer', 'Software Engineer'],
        ['full stack developer', 'Full Stack Developer'],
        ['frontend developer', 'Frontend Developer'],
        ['backend developer', 'Backend Developer'],
        ['data scientist', 'Data Scientist'],
        ['ux designer', 'UX Designer'],
        ['product designer', 'Product Designer'],
    ];

    // Check for C-suite + technology keywords combo
    const hasCsuite = ['ceo', 'cto', 'coo', 'cpo', 'chief', 'c-suite'].some((k) => lowerText.includes(k));
    const hasTech = ['technology', 'platform', 'ai', 'fintech', 'digital'].some((k) => lowerText.includes(k));
    if (hasCsuite && hasTech) {
        return 'C-Suite Executive & Technology Strategist';
    }

    for (const [pattern, title] of titlePatterns) {
        if (lowerText.includes(pattern)) {
            return title;
        }
    }

    return 'Technology Professional';
}
