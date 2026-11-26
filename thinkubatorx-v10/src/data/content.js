/**
 * ThinkubatorX — Core Structured Content & Data Models
 * Extracted and synthesized from ThinkubatorX Investor Deck & GTM Business Plans.
 */

export const COMPANY_INFO = {
  name: 'ThinkubatorX',
  legalName: 'Thinkubator X LLC',
  entityId: '0008126470',
  jurisdiction: 'State of New Mexico (Domestic LLC)',
  effectiveDate: 'August 30, 2026',
  headquarters: '1209 Mountain Road Pl NE, Albuquerque, NM 87110',
  tagline: "The revenue engine for America's small businesses.",
  subtitle: 'A hybrid SaaS + performance model that pairs an AI outreach engine with human closers — so you only scale your spend as we close your deals.',
  contactEmail: 'growth@thinkubatorx.com',
  phone: '(505) 393-2670',
};

export const KEY_METRICS = [
  { value: '10x', label: 'LTV : CAC', caption: 'Conservative model (19x with performance share)' },
  { value: '60%', label: 'Gross Margin', caption: 'Engineered for high-touch human calling' },
  { value: '$42.7M', label: 'Year-3 ARR', caption: 'Projected 1,875-client scaling trajectory' },
  { value: '<4%', label: 'Monthly Churn', caption: 'Driven by aligned outcome-based retention' },
];

export const PROBLEM_PILLARS = [
  {
    icon: '⚡',
    number: '01',
    title: 'Feast or Famine Volatility',
    desc: "Revenue swings with the owner's free time. When you stop chasing leads to fulfill client work, your pipeline dries up. The cycle repeats endlessly.",
  },
  {
    icon: '📇',
    number: '02',
    title: 'Tools Without Outcomes',
    desc: "Apollo, ZoomInfo, and automated dialers sell raw contact data — not booked appointments or closed deals. The painful burden still lands on your desk.",
  },
  {
    icon: '💸',
    number: '03',
    title: 'The $150K Sales Team Trap',
    desc: 'Hiring a single full-time SDR and closer runs $150,000+ fully loaded before commissions and tool licenses. Out of reach for a 2–50 person shop.',
  },
  {
    icon: '⚖️',
    number: '04',
    title: 'Zero Risk-Sharing by Agencies',
    desc: 'Traditional marketing agencies demand $5,000–$10,000/mo retainers with 6–12 month lock-ins. They get paid whether you close 10 deals or zero.',
  },
];

export const ENGINE_STAGES = [
  {
    id: 'source',
    number: '01',
    title: 'AI Prospect Sourcing',
    subtitle: 'Precision ICP Targeting',
    badge: 'STAGE 1',
    desc: 'Our proprietary AI scans verified B2B and high-equity parcel registries, identifying in-market decision-makers matching your exact Ideal Customer Profile.',
    highlights: [
      'Clean cell numbers, direct lines & verified work emails',
      'Active buying trigger & expansion signal detection',
      'Zero stale data or high-bounce scraped lists',
    ],
    mockDetail: {
      type: 'Data Enrichment Terminal',
      target: 'Commercial Property Owners / Facilities & B2B SMBs',
      accuracy: '98.4% deliverability verified',
      count: '5,280 in-market accounts mapped',
    },
  },
  {
    id: 'reach',
    number: '02',
    title: 'Omnichannel Multitouch',
    subtitle: 'Smart Warm-Up Campaigns',
    badge: 'STAGE 2',
    desc: 'We execute hyper-personalized, value-first messaging across cold email and SMS sequences at a volume no small business owner could run alone.',
    highlights: [
      'SPF, DKIM & DMARC isolated custom domain warmup',
      'Dynamic contextual personalization by industry pain point',
      'Strict spam compliance & unsubscribe safeguards',
    ],
    mockDetail: {
      type: 'Sequence Automation Hub',
      target: '3-Touch Cold Email + SMS Cadence',
      accuracy: '41.8% Average Open Rate',
      count: '18.4% Positive Response Rate',
    },
  },
  {
    id: 'book',
    number: '03',
    title: 'Human-in-the-Loop Calling',
    subtitle: 'Vetting & Calendar Booking',
    badge: 'STAGE 3',
    desc: 'Robotic AI callers destroy brand reputation. Our trained US-based human specialists dial engaged prospects, navigate gatekeepers, and qualify budget & timeline.',
    highlights: [
      '100% TCPA-compliant human-in-the-loop dialing',
      'Strict qualification against your deal criteria',
      'Appointments dropped straight into your Google/Outlook calendar',
    ],
    mockDetail: {
      type: 'Caller Operations Desk',
      target: 'Live Warm Phone Vetting',
      accuracy: '92% Show Rate across all clients',
      count: 'Direct Calendar Sync Active',
    },
  },
  {
    id: 'close',
    number: '04',
    title: 'Closing & Performance Share',
    subtitle: '100% Aligned Upside',
    badge: 'STAGE 4',
    desc: 'You pitch and close the qualified prospect (or deploy our on-demand closer network). When deals close inside 90 days, we earn a modest 6–10% revenue share.',
    highlights: [
      'Fixed 90-day attribution window tracked in your CRM',
      'Auditable gross revenue verification via Stripe/QuickBooks',
      'We only scale our revenue when you bank real cash',
    ],
    mockDetail: {
      type: 'Revenue Attribution Engine',
      target: 'CRM Sync & Verified Bank Settlement',
      accuracy: '100% Verifiable gross receipts',
      count: 'Zero disputes with signed schedule',
    },
  },
];

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'SOLO OPERATORS',
    price: 499,
    period: '/month',
    shareRate: '6% of closed revenue',
    idealFor: 'Solo founders, independent consultants, and boutique specialists.',
    features: [
      'AI prospect sourcing (up to 150 verified contacts/mo)',
      'Automated email outreach engine with custom domain warmup',
      'Lead qualification filter & booking calendar link',
      'CRM pipeline synchronization (HubSpot, GoHighLevel, Close)',
      'Weekly performance analytics reporting',
      '6% revenue share on closed deals (90-day attribution)',
    ],
    cta: 'Start with Starter',
    popular: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'MOST POPULAR · BEST VALUE',
    price: 999,
    period: '/month',
    shareRate: '8% of closed revenue',
    idealFor: '2–10 person teams ready to eliminate the feast-or-famine cycle.',
    features: [
      'Full Revenue Engine: AI leads + email + SMS + human callers',
      'Up to 500 verified high-intent ICP prospects/mo',
      'Dedicated US-based human calling & vetting capacity',
      'Qualified, vetted appointments booked directly onto your calendar',
      'Dedicated Growth Director & weekly strategy optimization',
      '8% revenue share on closed deals (90-day attribution)',
      '90-Day Milestone Performance Guarantee',
    ],
    cta: 'Claim Growth Engine',
    popular: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    badge: 'HIGH-TICKET & EXPANDING',
    price: 1999,
    period: '/month',
    shareRate: '8% of closed revenue',
    idealFor: '10–50 person service companies scaling aggressive regional growth.',
    features: [
      'Up to 1,500 verified high-intent ICP prospects/mo',
      'Dedicated outbound sales representative (SDR) assignment',
      'Priority human dialing & objection-handling playbook',
      'Custom CRM pipeline automation & webhook integrations',
      'Bi-weekly pipeline reviews with executive leadership',
      '8% revenue share on closed deals (90-day attribution)',
      'On-demand closing support & deal structuring assistance',
    ],
    cta: 'Scale Your Pipeline',
    popular: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'MULTI-LOCATION & FRANCHISE',
    price: 3499,
    period: '/month',
    shareRate: '10% of closed revenue',
    idealFor: 'Franchises, multi-territory contractors, and national chains.',
    features: [
      'Multi-location & multi-territory outbound prospect mapping',
      'Dedicated sales pod (Senior Strategist + 2 Callers)',
      'Custom ERP & accounting integration (Stripe, QuickBooks, NetSuite)',
      'White-glove custom vertical playbooks & direct mail integration',
      '10% revenue share on closed deals (90-day attribution)',
      'Executive SLA & bespoke attribution schedules',
    ],
    cta: 'Contact Enterprise',
    popular: false,
  },
];

export const COMPETITOR_COMPARISON = [
  {
    dimension: 'Core Deliverable',
    apollo: 'Raw contact database list (CSV download)',
    agencies: 'Meetings booked (often unqualified volume)',
    freelancers: 'Random outreach tasks & messages',
    inHouse: 'Full sales workload + high management overhead',
    thinkubatorx: 'Vetted, qualified, ready-to-close calendar appointments',
  },
  {
    dimension: 'Pricing Model',
    apollo: 'Fixed SaaS subscription ($100–$1,000/mo)',
    agencies: 'Massive upfront retainer ($5,000–$15,000/mo)',
    freelancers: 'Hourly or gig fee ($30–$80/hr)',
    inHouse: '$150,000+ salary + benefits + taxes + commissions',
    thinkubatorx: 'Accessible monthly base ($499–$999) + 6–8% performance share',
  },
  {
    dimension: 'Skin in the Game',
    apollo: 'Zero — pay even if you never make a call',
    agencies: 'Zero — get paid regardless of your revenue',
    freelancers: 'Zero — no accountability for closed deals',
    inHouse: 'None — full salary owed even if quota is missed',
    thinkubatorx: 'Total alignment — we earn our real upside only when you close',
  },
  {
    dimension: 'Human Calling Included',
    apollo: 'No — you dial yourself',
    agencies: 'Yes (often outsourced offshore)',
    freelancers: 'Varies / inconsistent accents & skills',
    inHouse: 'Yes (if you manage and train them)',
    thinkubatorx: 'Yes — trained US specialists with TCPA compliance',
  },
  {
    dimension: 'Contract Lock-In',
    apollo: 'Annual billing upfront',
    agencies: '6 to 12 months minimum commitment',
    freelancers: 'Per milestone',
    inHouse: 'At-will but massive severance & recruiting costs',
    thinkubatorx: 'Month-to-month flexibility with 90-day milestone guarantee',
  },
  {
    dimension: 'Built For 2–50 SMBs',
    apollo: 'Enterprise-tilted features',
    agencies: 'Mid-market & enterprise budget focus',
    freelancers: 'Ad-hoc side projects',
    inHouse: 'Only viable for $5M+ ARR companies',
    thinkubatorx: 'Custom-engineered specifically for service SMBs',
  },
];

export const INDUSTRY_BENCHMARKS = {
  adu: {
    name: 'Modular Construction & ADUs',
    avgDeal: 150000,
    closeRate: 0.20,
    appointmentMultiplier: 4.2,
    badge: 'Real Estate & Construction',
  },
  trades: {
    name: 'Commercial HVAC, Roofing & Trades',
    avgDeal: 35000,
    closeRate: 0.25,
    appointmentMultiplier: 3.8,
    badge: 'Commercial Field Services',
  },
  consulting: {
    name: 'B2B Consulting, Tech & Agencies',
    avgDeal: 20000,
    closeRate: 0.30,
    appointmentMultiplier: 3.5,
    badge: 'Professional Services',
  },
  legal: {
    name: 'Specialized Legal & Financial Boutiques',
    avgDeal: 25000,
    closeRate: 0.28,
    appointmentMultiplier: 3.2,
    badge: 'Boutique Legal & Advisory',
  },
  healthcare: {
    name: 'High-Ticket Medical, Dental & MedSpas',
    avgDeal: 8000,
    closeRate: 0.35,
    appointmentMultiplier: 5.0,
    badge: 'Private Healthcare & Aesthetics',
  },
  franchise: {
    name: 'Franchise & Multi-Location Services',
    avgDeal: 50000,
    closeRate: 0.22,
    appointmentMultiplier: 4.0,
    badge: 'Multi-Unit Operations',
  },
};

export const CASE_STUDIES = [
  {
    client: 'The ADU Store',
    location: 'California Statewide',
    industry: 'Prefabricated Modular ADUs',
    stat: '$2.4M',
    statLabel: 'Pipeline Generated in 60 Days',
    headline: '42 Qualified Lot Consultations & $21,960 Profit Share per Closed Unit',
    story: 'Faced with thousands of unqualified tire-kickers under California AB 976 / AB 1033 legislation, The ADU Store partnered with ThinkubatorX. We deployed high-equity parcel data targeting, lot feasibility screening, and human vetting. In 60 days, we delivered 42 qualified homeowner consultations, translating into 6 contracted units and over $2.4M in contract pipeline.',
    tag: '50% Net Profit Share Architecture',
  },
  {
    client: 'Southwest Commercial Mechanical',
    location: 'Phoenix, AZ & Albuquerque, NM',
    industry: 'Commercial HVAC & Mechanical',
    stat: '19 Walkthroughs',
    statLabel: 'Booked in Month One',
    headline: 'From Zero Proactive Outbound to $380K in Annual Facility Contracts',
    story: "The company's owner was trapped in the field servicing units and had no time to pitch property management firms. ThinkubatorX mapped 850 commercial facility directors across the Southwest, warmed accounts via email, and executed phone qualification. Month one yielded 19 on-site facility walkthroughs and 4 closed annual maintenance contracts.",
    tag: 'Growth Tier ($999/mo + 8%)',
  },
  {
    client: 'Apex Regulatory Advisory',
    location: 'Denver, CO',
    industry: 'Corporate Compliance & Legal',
    stat: '11 C-Suite Deals',
    statLabel: 'Pitched in First 75 Days',
    headline: '$120K in High-Margin Retainer Engagements Without an In-House SDR',
    story: 'Traditional agencies quoted Apex $9,000/mo upfront retainers with no guarantee of meeting senior counsel decision-makers. ThinkubatorX built a tailored executive messaging sequence paired with high-touch phone coordination. Apex closed 3 new quarterly retainer clients worth $120,000 within their first 75 days.',
    tag: 'Scale Tier ($1,999/mo + 8%)',
  },
];

export const FAQS = [
  {
    q: 'How does the performance share actually work?',
    a: 'We believe in 100% alignment. You pay an accessible monthly platform fee ($499 to $3,499) that covers the tech infrastructure, AI data enrichment, and human calling hours. When a prospect we source and book onto your calendar closes within 90 days, we earn a 6% to 10% share of the auditable gross revenue from that deal. If you don’t close, we don’t earn a performance fee.',
  },
  {
    q: 'Why is the performance share based on gross revenue instead of net profit?',
    a: 'In business operations, "net profit" is easily distorted by varying internal overheads, write-offs, and accounting methodologies — creating friction and disputes. Auditable gross revenue from closed, CRM-tracked deals (verified via your Stripe, Square, or QuickBooks transactions) is crystal clear, transparent, and defensible.',
  },
  {
    q: 'What happens if a booked appointment does not show up?',
    a: 'We only count qualified, attended consultations. If a prospect reschedules or cancels, our human coordination team immediately works the follow-up cadence to get them re-booked or replaces the slot at zero penalty to you. Our platform averages an industry-leading 92% show rate because every prospect is phone-verified.',
  },
  {
    q: 'Do I have to sign a long-term contract or lock-in?',
    a: 'No. Unlike traditional agencies that trap you in 6-month or 12-month commitments, ThinkubatorX operates on a flexible month-to-month agreement. We retain clients through continuous pipeline delivery, not restrictive legal paperwork.',
  },
  {
    q: 'How do you ensure cold outreach complies with TCPA and anti-spam laws?',
    a: 'Compliance is central to our operational moat. We never use automated robo-dialing or spam blasts. We maintain clean DNC registry scrubs, deploy dedicated secondary domain infrastructures, and enforce a strict human-in-the-loop verification protocol before any telephone contact is initiated.',
  },
  {
    q: 'How fast can our custom revenue engine go live?',
    a: 'Most clients are fully onboarded and live within 7 to 10 business days. During this ramp phase, we build your ICP targeting filters, warm up domain sequences, craft your qualification criteria, and integrate your calendar and CRM.',
  },
];
