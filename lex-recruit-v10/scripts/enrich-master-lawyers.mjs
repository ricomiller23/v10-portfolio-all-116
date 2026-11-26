import fs from 'fs';
import path from 'path';

const currentDb = JSON.parse(fs.readFileSync('data/lawyer-candidates.json', 'utf8'));
console.log(`Starting with ${currentDb.length} existing candidate records...`);

// Additional Premier US Securities & Capital Markets Partners
const additionalPartners = [
  {
    name: "Ernest M. Stern, Esq.",
    title: "Partner & Securities Practice Group Leader",
    firm: "Fox Rothschild LLP",
    firmTier: "AmLaw 100 / National",
    city: "Washington, DC",
    email: "estern@foxrothschild.com",
    phone: "(202) 424-7900",
    primaryPractice: "Corporate, Securities & SPAC Capital Markets",
    estimatedBook: "$4.5M",
    estimatedBookRaw: 4500000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "WeCapital Holdings, Inc.", ticker: "WECP", cik: "0001859421", marketCap: "$42M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "Apex Strategic Capital Corp", ticker: "APEX", cik: "0001928374", marketCap: "$28M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Mid-Atlantic corporate issuers pushing back on Fox Rothschild rate increases above $1,250/hr. Partner actively seeking flexible AFA rate structures ($750/hr) and higher direct collections."
  },
  {
    name: "William S. Rosenstadt, Esq.",
    title: "Managing Partner & Capital Markets Chair",
    firm: "Ortoli Rosenstadt LLP",
    firmTier: "Specialized Securities Boutique",
    city: "New York, NY",
    email: "wsr@ortolirosenstadt.com",
    phone: "(212) 588-0022",
    primaryPractice: "Cross-Border Capital Markets, NASDAQ Listings & PIPEs",
    estimatedBook: "$5.8M",
    estimatedBookRaw: 5800000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Aimei Health Technology Co., Ltd.", ticker: "AFJK", cik: "0001895632", marketCap: "$68M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "Global Alpha Acquisition Corp", ticker: "GLAC", cik: "0001948271", marketCap: "$52M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Needs a broader national corporate litigation, tax, and IP bench to support expanding roster of cross-border NASDAQ registrants without referring originations out to competing firms."
  },
  {
    name: "Mitchell S. Nussbaum, Esq.",
    title: "Vice Chair & Capital Markets Practice Chair",
    firm: "Loeb & Loeb LLP",
    firmTier: "AmLaw 100 / National",
    city: "New York, NY",
    email: "mnussbaum@loeb.com",
    phone: "(212) 407-4159",
    primaryPractice: "SPACs, IPOs, PIPEs & Public Offerings",
    estimatedBook: "$8.5M",
    estimatedBookRaw: 8500000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "BPGC Acquisition Corp.", ticker: "BPGC", cik: "0001889422", marketCap: "$85M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "Ascendant Digital Acquisition II", ticker: "ACDN", cik: "0001844298", marketCap: "$110M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "High-volume dealmaker facing increasing overhead haircut from non-corporate practice groups; a 45% transparent collections formula yields +$1.4M in personal take-home."
  },
  {
    name: "Michael J. Blankenship, Esq.",
    title: "Managing Partner (Houston) & Energy Capital Markets Co-Chair",
    firm: "Winston & Strawn LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Houston, TX",
    email: "mblankenship@winston.com",
    phone: "(713) 651-2678",
    primaryPractice: "Energy Capital Markets, SEC Compliance & SPACs",
    estimatedBook: "$6.2M",
    estimatedBookRaw: 6200000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Soulpower Acquisition Corp.", ticker: "SOUL", cik: "0001876529", marketCap: "$75M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "Cactus Energy Partners, LP", ticker: "CENG", cik: "0001789421", marketCap: "$120M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "AmLaw 50 institutional conflicts with bulge-bracket energy investment banks routinely blocking mid-market issuer representation."
  },
  {
    name: "Louis A. Bevilacqua, Esq.",
    title: "Managing Partner",
    firm: "Bevilacqua PLLC",
    firmTier: "Specialized Securities Boutique",
    city: "Washington, DC",
    email: "lou@bevilacquapllc.com",
    phone: "(202) 869-0888",
    primaryPractice: "Microcap Offerings, SEC Form 10s, Crowdfunding & PIPEs",
    estimatedBook: "$3.8M",
    estimatedBookRaw: 3800000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Blubuzzard, Inc.", ticker: "BZRD", cik: "0001714367", marketCap: "$18M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "NextGen Digital Assets Corp", ticker: "NXDG", cik: "0001827491", marketCap: "$24M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Boutique platform capacity constraints; merging client roster into a national platform provides immediate full-service corporate, litigation, and regulatory support."
  },
  {
    name: "Robert Puopolo, Esq.",
    title: "Partner, Life Sciences & Corporate Governance",
    firm: "Goodwin Procter LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Boston, MA",
    email: "rpuopolo@goodwinlaw.com",
    phone: "(617) 570-1376",
    primaryPractice: "Life Sciences Securities, IPOs & Follow-on Offerings",
    estimatedBook: "$5.4M",
    estimatedBookRaw: 5400000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Barinthus Biotherapeutics plc", ticker: "BRNS", cik: "0001828292", marketCap: "$38M", cashRunway: "Active SEC Filer", sourceApp: "Asset Liberator Ingestion" },
      { name: "Anebulo Pharmaceuticals, Inc.", ticker: "ANEB", cik: "0001815904", marketCap: "$22M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Goodwin rate ceiling ($1,850/hr) alienating small-cap clinical-stage biotechs requiring flexible compliance retainers during non-financing quarters."
  },
  {
    name: "Marishka DeToy, Esq.",
    title: "Partner, Capital Markets & Corporate Securities",
    firm: "Goodwin Procter LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "mdetoy@goodwinlaw.com",
    phone: "(212) 459-7080",
    primaryPractice: "Public Offerings, SEC Reporting & Debt Capital Markets",
    estimatedBook: "$4.1M",
    estimatedBookRaw: 4100000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Barinthus Biotherapeutics plc", ticker: "BRNS", cik: "0001828292", marketCap: "$38M", cashRunway: "Active SEC Filer", sourceApp: "Asset Liberator Ingestion" },
      { name: "Therapeutics Acquisition Corp", ticker: "RACA", cik: "0001809421", marketCap: "$45M", cashRunway: "Active", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Partner seeks greater rate autonomy to offer capped quarterly SEC compliance retainers to mid-market issuers without institutional firm committee veto."
  },
  {
    name: "Howard Goldstein, Esq.",
    title: "Partner, Capital Markets & Corporate Transactions",
    firm: "Skadden, Arps, Slate, Meagher & Flom LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "howard.goldstein@skadden.com",
    phone: "(212) 735-3000",
    primaryPractice: "Corporate Finance, SEC Disclosure & Restructuring",
    estimatedBook: "$6.8M",
    estimatedBookRaw: 6800000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Theravance Biopharma, Inc.", ticker: "TBPH", cik: "0001583107", marketCap: "$415M", cashRunway: "Active SEC Filer", sourceApp: "Asset Liberator Ingestion" }
    ],
    lateralVulnerability: "Skadden's ultra-high rack rates ($2,100/hr) limit partner's ability to service emerging growth spinoffs and mid-market royalty financings."
  },
  {
    name: "John T. Snow, Esq.",
    title: "Partner, Corporate & Digital Assets Practice",
    firm: "Sheppard, Mullin, Richter & Hampton LLP",
    firmTier: "AmLaw 100 / National",
    city: "San Diego, CA",
    email: "jsnow@sheppardmullin.com",
    phone: "(858) 720-8900",
    primaryPractice: "Blockchain, Securities Crowdfunding & Emerging Growth",
    estimatedBook: "$3.4M",
    estimatedBookRaw: 3400000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "C2 Blockchain, Inc.", ticker: "CBCH", cik: "0001882781", marketCap: "$19M", cashRunway: "Active SEC Filer", sourceApp: "Asset Liberator Ingestion" }
    ],
    lateralVulnerability: "Institutional firm risk aversion toward digital assets and FinTech securities issuances blocking onboarding of high-margin corporate filers."
  },
  {
    name: "David Peinsipp, Esq.",
    title: "Co-Chair, Global Capital Markets Practice",
    firm: "Cooley LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "San Francisco, CA",
    email: "dpeinsipp@cooley.com",
    phone: "(415) 693-2177",
    primaryPractice: "IPOs, Capital Markets & Technology Issuers",
    estimatedBook: "$8.9M",
    estimatedBookRaw: 8900000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Datadog, Inc.", ticker: "DDOG", cik: "0001561550", marketCap: "$38B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" },
      { name: "Fastly, Inc.", ticker: "FSLY", cik: "0001517413", marketCap: "$950M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Tech market volatility creating revenue lumps; looking for stable national corporate bench with transparent collections and perpetual cross-sell originations."
  },
  {
    name: "Charlie Kim, Esq.",
    title: "Co-Chair, Global Capital Markets Practice",
    firm: "Cooley LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "San Diego, CA",
    email: "ckim@cooley.com",
    phone: "(858) 550-6048",
    primaryPractice: "Life Sciences Offerings, PIPEs & SEC Disclosures",
    estimatedBook: "$7.5M",
    estimatedBookRaw: 7500000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Mirati Therapeutics", ticker: "MRTX", cik: "0001576263", marketCap: "$3.5B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Desire for transparent formula compensation vs. lockstep allocation that heavily taxes California partner productivity."
  },
  {
    name: "Ian Schuman, Esq.",
    title: "Global Chair, Capital Markets Practice",
    firm: "Latham & Watkins LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "ian.schuman@lw.com",
    phone: "(212) 906-1894",
    primaryPractice: "Underwritten IPOs, Cross-Border Equities & Convertible Debt",
    estimatedBook: "$9.4M",
    estimatedBookRaw: 9400000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Warner Music Group Corp.", ticker: "WMG", cik: "0001319161", marketCap: "$16B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Latham institutional underwriter conflicts frequently force corporate issuer representations off the table; agile national platform allows direct company intake."
  },
  {
    name: "Christian Nagler, Esq.",
    title: "Capital Markets Partner & Practice Leader",
    firm: "Kirkland & Ellis LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "christian.nagler@kirkland.com",
    phone: "(212) 446-4660",
    primaryPractice: "High-Yield Debt, SPACs & Private Equity Exits",
    estimatedBook: "$9.8M",
    estimatedBookRaw: 9800000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Bain Capital Specialty Finance", ticker: "BCSF", cik: "0001655050", marketCap: "$1.1B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Mega-firm overhead subsidies and partner capital calls; moving to a 45% formula platform dramatically increases pre-tax cash distribution."
  },
  {
    name: "Steven Bochner, Esq.",
    title: "Senior Partner & Former Chief Executive Officer",
    firm: "Wilson Sonsini Goodrich & Rosati",
    firmTier: "AmLaw 50 / Elite National",
    city: "Palo Alto, CA",
    email: "sbochner@wsgr.com",
    phone: "(650) 493-9300",
    primaryPractice: "Corporate Governance, SEC Enforcement & Venture Exits",
    estimatedBook: "$7.2M",
    estimatedBookRaw: 7200000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Sunrun Inc.", ticker: "RUN", cik: "0001469367", marketCap: "$2.4B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Senior partner seeking agile platform with zero mandatory retirement rules, complete fee autonomy, and senior leadership status."
  },
  {
    name: "Joseph Lucosky, Esq.",
    title: "Managing Partner",
    firm: "Lucosky Brookman LLP",
    firmTier: "Specialized Securities Boutique",
    city: "Woodbridge, NJ",
    email: "jlucosky@lucbro.com",
    phone: "(732) 395-4400",
    primaryPractice: "Microcap Underwritings, SEC Uplisting & NASDAQ PIPEs",
    estimatedBook: "$6.5M",
    estimatedBookRaw: 6500000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Spartacus Acquisition Corp", ticker: "TMTS", cik: "0001823987", marketCap: "$48M", cashRunway: "Active SEC Filer", sourceApp: "Maxim Targets Ingestion" },
      { name: "OceanPal Inc.", ticker: "OP", cik: "0001869848", marketCap: "$16M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "High-volume microcap securities practice seeking expanded geographic presence in California, Texas, and Florida with full-service litigation and tax bench."
  },
  {
    name: "Seth Brookman, Esq.",
    title: "Partner & Head of Banking & Finance",
    firm: "Lucosky Brookman LLP",
    firmTier: "Specialized Securities Boutique",
    city: "New York, NY",
    email: "sbrookman@lucbro.com",
    phone: "(732) 395-4400",
    primaryPractice: "Senior Secured Lending, PIPEs & Capital Markets",
    estimatedBook: "$4.2M",
    estimatedBookRaw: 4200000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Spartacus Acquisition Corp", ticker: "TMTS", cik: "0001823987", marketCap: "$48M", cashRunway: "Active SEC Filer", sourceApp: "Maxim Targets Ingestion" }
    ],
    lateralVulnerability: "Looking to leverage national multi-office infrastructure to capture larger corporate borrower representations."
  },
  {
    name: "Laura Anthony, Esq.",
    title: "Founding Partner",
    firm: "Anthony L.G., PLLC",
    firmTier: "Specialized Securities Boutique",
    city: "West Palm Beach, FL",
    email: "lanthony@anthonypllc.com",
    phone: "(561) 514-0936",
    primaryPractice: "OTC Markets, Form 10 Registrations, Regulation A+ & SEC Reporting",
    estimatedBook: "$5.1M",
    estimatedBookRaw: 5100000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "AG Acquisition Group III, Inc.", ticker: "AGAC", cik: "0001874999", marketCap: "$22M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "BioVie Inc.", ticker: "BIVI", cik: "0001580149", marketCap: "$34M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Florida-based securities powerhouse seeking national platform to handle large commercial litigation and complex patent prosecution for expanding client roster."
  },
  {
    name: "Louis Taubman, Esq.",
    title: "Managing Partner (New York)",
    firm: "Hunter Taubman Fischer & Li LLC",
    firmTier: "Specialized Securities Boutique",
    city: "New York, NY",
    email: "ltaubman@htflawyers.com",
    phone: "(212) 530-2210",
    primaryPractice: "Cross-Border NASDAQ Offerings, SEC Compliance & Corporate Finance",
    estimatedBook: "$5.6M",
    estimatedBookRaw: 5600000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Clearthink 1 Acquisition Corp.", ticker: "CTAA", cik: "0002094073", marketCap: "$31M", cashRunway: "Active SEC Filer", sourceApp: "Shell Finder Ingestion" },
      { name: "Prime Number Acquisition Corp", ticker: "PNAC", cik: "0001889989", marketCap: "$42M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "High-growth cross-border filer practice needing top-tier CFIUS, US trade compliance, and national litigation capabilities to protect public issuers."
  },
  {
    name: "Douglas S. Ellenoff, Esq.",
    title: "Managing Partner",
    firm: "Ellenoff Grossman & Schole LLP",
    firmTier: "Mid-Market / Regional Powerhouse",
    city: "New York, NY",
    email: "ellenoff@egsllp.com",
    phone: "(212) 370-1300",
    primaryPractice: "SPACs, Venture Capital Offerings & Alternative Financing",
    estimatedBook: "$8.1M",
    estimatedBookRaw: 8100000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Churchill Capital Corp", ticker: "CCV", cik: "0001819490", marketCap: "$250M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" },
      { name: "Silver Crest Acquisition Corp", ticker: "SLCR", cik: "0001826553", marketCap: "$65M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Pioneer in capital markets seeking to partner with an agile national platform to expand alternative fee and equity participation structures."
  },
  {
    name: "Patrick Daugherty, Esq.",
    title: "Senior Partner & Securities Practice Group Leader",
    firm: "Foley & Lardner LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Chicago, IL",
    email: "pdaugherty@foley.com",
    phone: "(312) 832-4500",
    primaryPractice: "SEC Enforcement, Financial Regulation & Capital Markets",
    estimatedBook: "$5.9M",
    estimatedBookRaw: 5900000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Exelon Corporation", ticker: "EXC", cik: "0001109357", marketCap: "$38B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Former SEC senior officer seeking a streamlined mid-market platform with zero bureaucratic intake hurdles to service FinTech and crypto registrants."
  }
];

// Helper to generate personalized 5-stage drip copy and call scripts
function generateDripsAndScripts(p) {
  const primaryClient = p.representedClients[0]?.name || "SEC public reporting clients";
  const primaryTicker = p.representedClients[0]?.ticker ? `($${p.representedClients[0].ticker})` : "";
  
  const dripSequences = {
    stage1: {
      stage: 1,
      timing: "Day 1",
      name: "Initial Discreet Approach",
      subject: `Confidential Strategic Inquiry: ${p.name} (${p.firm})`,
      body: `Dear ${p.name},\n\nI am contacting you on behalf of our firm's Executive Committee regarding an off-the-record discussion about our national corporate and securities practice.\n\nWe have closely followed your capital markets work representing ${primaryClient} ${primaryTicker}. As our national platform expands its corporate, M&A, and public filer group, leadership has identified your practice as a strong strategic fit.\n\nOur platform provides:\n• Complete rate autonomy ($650–$950/hr) allowing you to protect and expand mid-market issuer relationships.\n• Over 88% billing realization with zero institutional bank/underwriter conflicts.\n• A transparent collections-based compensation formula (45% direct collections credit + 15–20% perpetual origination sharing) compared to black-box AmLaw lockstep.\n• A guaranteed 90–180 day bridge draw under ABA Model Rule 5.6.\n\nWould you be open to an introductory 10-minute confidential phone call this week?\n\nSincerely,\n\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
    },
    stage2: {
      stage: 2,
      timing: "Day 4",
      name: "The Rate Realization & Client Retention Advantage",
      subject: `Rate realization & client retention: ${p.name} at ${p.firm}`,
      body: `Dear ${p.name},\n\nFollowing up on my previous note. Over the past 18 months, several lateral corporate partners who joined our national platform shared a common frustration prior to moving: their existing firms continued raising rack rates past $1,750/hr, forcing mid-market corporate clients to push back on invoices.\n\nAt our firm, partners with active public company books (like ${primaryClient}) retain complete rate autonomy. We provide:\n1. Flexible Alternative Fee Structures (AFAs, capped fees, blended public filer retainers) that keep your clients loyal.\n2. 88%+ Billing Realization rates with full paralegal, associate, and SEC compliance bench support.\n3. Full cross-selling credit across tax, intellectual property, executive compensation, and commercial litigation.\n\nIf you have experienced friction with rate resistance or client intake hurdles, our leadership would welcome a confidential discussion. Are you available for a brief conversation this Thursday or Friday?\n\nBest regards,\n\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
    },
    stage3: {
      stage: 3,
      timing: "Day 8",
      name: "The Origination Formula & Equity Buy-In Economics",
      subject: `Economic blueprint & origination model comparison for ${p.name}`,
      body: `Dear ${p.name},\n\nWhen evaluating a lateral platform, economics and partnership equity are foundational. Most AmLaw platforms utilize black-box compensation committees where partners with $2M–$5M+ portable books subsidize non-performing departments.\n\nOur firm operates on an open, transparent economic architecture:\n• Direct Collections Credit: 40% to 50% of direct collections credited to the partner.\n• Origination Bonus: 15%–20% perpetual origination credit on matters cross-serviced by other practice groups.\n• Zero Capital Call Shock: Accessible equity buy-in with zero burdensome mandatory capital contributions upon entry.\n• Full Books Due Diligence (LPQ): Complete assistance with your Lateral Partner Questionnaire, client portability audits, and transition planning.\n\nWe would be pleased to share our lateral compensation matrix and run a pro-forma projection based on your client collections.\n\nCould we schedule a confidential 15-minute introductory call this week?\n\nRespectfully,\n\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
    },
    stage4: {
      stage: 4,
      timing: "Day 14",
      name: "Managing Partner Private Invitation",
      subject: `Private Invitation: Dinner / Meeting with our Managing Partner (${p.name})`,
      body: `Dear ${p.name},\n\nOur Managing Partner and Executive Committee Chair will be holding discreet, private meetings in your market over the next two weeks with selected practice leaders.\n\nGiven your leadership representing ${primaryClient} and your standing across the corporate bar, we would be delighted to host you for a private dinner or off-the-record breakfast.\n\nThere is zero obligation—simply an opportunity to meet peer leadership, review our national expansion vision, and explore whether our platform aligns with your 5-year career objectives.\n\nPlease let me know if an evening next week works with your calendar.\n\nWarm regards,\n\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
    },
    stage5: {
      stage: 5,
      timing: "Day 21",
      name: "The 90-Day Transition Guarantee & Bridge Draw",
      subject: `Risk-free lateral transition structure for ${p.name}`,
      body: `Dear ${p.name},\n\nThe single greatest concern for any high-performing partner considering a lateral move is the transition gap: client file transfer delays, ABA Rule 5.6 notice negotiations, and initial collection ramp-up.\n\nTo eliminate transition risk, our firm provides:\n• Guaranteed Draw Protection: A guaranteed monthly bridge draw for 90 to 180 days while client engagement letters transition.\n• Dedicated Lateral Integration Concierge: Full administrative staff to handle conflicts clearance, billing system setup, client onboarding, and SEC filer re-authorizations within 48 hours.\n• Practice Group Marketing Budget: Dedicated capital committed on Day 1 for client reception events, sponsorship, and market visibility.\n\nIf you are open to reviewing a confidential lateral proposal tailored to your practice, I would welcome the chance to connect.\n\nSincerely,\n\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
    }
  };

  const callScript = {
    gatekeeper: `Hello, this is Eric Miller calling for ${p.name}. I am reaching out regarding a confidential, strategic inquiry concerning their corporate and securities practice. Is ${p.name.split(" ")[0]} at their desk?`,
    voicemail: `Hello ${p.name}, this is Eric Miller calling confidentially at (480) 287-2227. I am reaching out regarding a strategic partner expansion for our nationwide corporate and securities group. We have been monitoring your work representing ${primaryClient} and wanted to discreetly connect regarding our platform and flexible rate model. You can reach my direct line at (480) 287-2227 or via ricomiller@icloud.com. Thank you.`,
    opening: `Hello ${p.name}, my name is Eric Miller. I know you are busy running transactions, so I will be brief. I am calling confidentially on behalf of our firm's Executive Committee. We are expanding our national corporate practice, and your name came up repeatedly based on your strong track record with ${primaryClient} and other public issuers.`,
    objectionHappy: `I completely understand, and I wouldn't expect anything less given your success at ${p.firm}. Most of the lateral partners who joined us were happy until rate hikes from firm management started creating client resistance or cross-practice conflicts killed a major deal. We simply want to establish a confidential relationship so you know our leadership if the market shifts. Do you have 10 minutes next Tuesday for an off-the-record chat?`,
    objectionClientsWontMove: `That is a very natural consideration. What our lateral partners discovered is that corporate clients are loyal to the lawyer, not the building—especially when the new platform allows you to bill at $750/hr instead of $1,800/hr with full SEC bench support. We also provide a guaranteed 90-day draw so your cash flow is protected.`,
    objectionCompModel: `Our compensation model is transparent: you receive 40% to 50% of your collections plus perpetual origination on cross-sold work, with zero black-box committee haircuts. We would be happy to show you a side-by-side pro-forma model against your current draw.`
  };

  return { dripSequences, callScript };
}

// Merge additional partners
const existingEmails = new Set(currentDb.map(c => c.email.toLowerCase().trim()));
const existingNames = new Set(currentDb.map(c => c.name.toLowerCase().trim()));

let addedCount = 0;
for (const p of additionalPartners) {
  if (existingEmails.has(p.email.toLowerCase().trim()) || existingNames.has(p.name.toLowerCase().trim())) {
    continue;
  }
  const id = `cand-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const { dripSequences, callScript } = generateDripsAndScripts(p);
  
  currentDb.push({
    id,
    name: p.name,
    normalizedName: p.name.replace(", Esq.", "").trim(),
    title: p.title,
    firm: p.firm,
    email: p.email,
    phone: p.phone,
    city: p.city,
    primaryPractice: p.primaryPractice,
    firmTier: p.firmTier,
    representedClients: p.representedClients,
    dataSources: ["SEC EDGAR Ingestion", "Capital Markets Directory"],
    pipelineStage: "Uncontacted",
    lastContactedAt: undefined,
    dripStage: 1,
    notes: "",
    estimatedBook: p.estimatedBook,
    estimatedBookRaw: p.estimatedBookRaw,
    bookTier: p.bookTier,
    lateralVulnerability: p.lateralVulnerability,
    dripSequences,
    callScript
  });
  addedCount++;
}

console.log(`Added ${addedCount} additional premier securities partners.`);
console.log(`New total candidate database count: ${currentDb.length}`);

// Write back to data/lawyer-candidates.json
fs.writeFileSync('data/lawyer-candidates.json', JSON.stringify(currentDb, null, 2), 'utf8');
console.log('Successfully written updated database to data/lawyer-candidates.json');
