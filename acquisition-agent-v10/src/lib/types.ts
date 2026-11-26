// 🐺 ACQUISITION AGENT — Type Definitions

export type Priority = 'HIGH_VALUE' | 'RECONNAISSANCE' | 'AUTOMATED';
export type ApplicationStatus = 'SUBMITTED' | 'IN_REVIEW' | 'INTERVIEW' | 'REJECTED' | 'PENDING' | 'DIRECT_EMAIL';
export type ApplicationMethod = 'AUTO' | 'MANUAL' | 'DIRECT_EMAIL';
export type SkillCategory = 'AI_TECH' | 'FINTECH' | 'LEADERSHIP' | 'DEVELOPMENT' | 'DESIGN';

export interface ScoreMetrics {
    strikeScore: number;       // 0-100: probability of interview
    marketVelocity: number;    // 0-100: days open vs applicants
    culturalFit: number;       // 0-100: directness / enforcer-style alignment
    radiusCheck: number;       // distance in miles
    stackAlignment: number;    // 0-100: tech stack match
    equityPotential: number;   // 0-100: equity/upside potential
    projectComplexity: number; // 0-100: C-suite dashboard / operational intelligence
}

export interface Target {
    id: string;
    company: string;
    role: string;
    location: string;
    distanceMiles: number;
    isRemote: boolean;
    priority: Priority;
    scores: ScoreMetrics;
    techStack: string[];
    salary?: string;
    companyStage: string;       // e.g. "Series B", "Enterprise"
    daysOpen: number;
    applicantCount: number;
    description: string;
    strategy: string;
    hiringManager?: string;
    hiringManagerEmail?: string;
    companyUrl?: string;
    source: string;             // where it was found
    dateIdentified: string;
    actions: TargetAction[];
}

export interface TargetAction {
    type: 'SCANNED' | 'RESUME_CUSTOMIZED' | 'APPLIED' | 'DIRECT_EMAIL' | 'RECON';
    completed: boolean;
    detail?: string;
    timestamp?: string;
}

export interface Application {
    id: string;
    targetId: string;
    company: string;
    role: string;
    method: ApplicationMethod;
    status: ApplicationStatus;
    dateApplied: string;
    contactName?: string;
    contactEmail?: string;
    notes?: string;
    strikeScore: number;
}

export interface ResumeSkill {
    name: string;
    category: 'AI_TECH' | 'FINTECH' | 'LEADERSHIP' | 'DEVELOPMENT' | 'DESIGN';
    strength: number; // 0-100
}

export interface ResumeExperience {
    role: string;
    company: string;
    period: string;
    highlights: string[];
}

export interface ResumeProfile {
    name: string;
    location: string;
    email: string;
    phone: string;
    summary: string;
    skills: ResumeSkill[];
    experience: ResumeExperience[];
    education: string[];
    keyAchievements: string[];
}

export interface MarketSnapshot {
    activeRoles30mi: number;
    primeTargets: number;
    appsSubmitted: number;
    strikeRate: number;          // % of apps leading to interviews
    remoteOpportunities: number;
    avgSalaryRange: string;
    hotStacks: string[];
    topCompanyStages: string[];
}

export interface DailyBrief {
    date: string;
    marketSnapshot: MarketSnapshot;
    topTargets: Target[];
    recentApplications: Application[];
    reconTargets: Target[];
}
