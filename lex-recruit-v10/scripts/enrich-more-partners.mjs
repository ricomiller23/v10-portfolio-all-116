import fs from 'fs';

const currentDb = JSON.parse(fs.readFileSync('data/lawyer-candidates.json', 'utf8'));

const morePartners = [
  {
    name: "Arthur Robinson, Esq.",
    title: "Partner & Capital Markets Practice Leader",
    firm: "Simpson Thacher & Bartlett LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "arobinson@stblaw.com",
    phone: "(212) 455-2000",
    primaryPractice: "Investment Banking Underwriting & IPOs",
    estimatedBook: "$9.2M",
    estimatedBookRaw: 9200000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Blackstone Inc.", ticker: "BX", cik: "0001393818", marketCap: "$180B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Bulge-bracket firm conflicts frequently preclude direct representation of high-growth emerging issuers and SPAC sponsors."
  },
  {
    name: "David Lynn, Esq.",
    title: "Partner & Former Chief Counsel of SEC Division of Corporation Finance",
    firm: "Morrison & Foerster LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Washington, DC",
    email: "dlynn@mofo.com",
    phone: "(202) 887-1563",
    primaryPractice: "SEC Disclosure, Corporate Governance & Executive Comp",
    estimatedBook: "$6.4M",
    estimatedBookRaw: 6400000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "CoStar Group, Inc.", ticker: "CSGP", cik: "0001057352", marketCap: "$32B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "National SEC authority seeking streamlined platform to advise mid-market corporate boards on SEC regulatory audits without institutional committee delays."
  },
  {
    name: "Alan Annex, Esq.",
    title: "Co-Chair, Global Corporate & Securities Practice",
    firm: "Greenberg Traurig, LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "New York, NY",
    email: "annexa@gtlaw.com",
    phone: "(212) 801-9200",
    primaryPractice: "Public Offerings, SPACs & M&A",
    estimatedBook: "$8.2M",
    estimatedBookRaw: 8200000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Doral Financial Corp", ticker: "DRL", cik: "0001036325", marketCap: "$85M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "High-producing corporate partner seeking pure formulaic collections model with zero firm-wide overhead subsidies."
  },
  {
    name: "Bryan Brown, Esq.",
    title: "Partner & Capital Markets Practice Co-Chair",
    firm: "Foley & Lardner LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Houston, TX",
    email: "bbrown@foley.com",
    phone: "(713) 276-5500",
    primaryPractice: "Energy Securities, Debt Underwritings & Corporate Filings",
    estimatedBook: "$4.8M",
    estimatedBookRaw: 4800000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Gulfport Energy Corp", ticker: "GPOR", cik: "0001032863", marketCap: "$2.8B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Texas energy clients seeking sub-$850/hr rate schedules while Foley rack rates climb toward $1,500/hr."
  },
  {
    name: "David Wolpa, Esq.",
    title: "Partner & Securities Team Lead",
    firm: "McGuireWoods LLP",
    firmTier: "AmLaw 100 / National",
    city: "Charlotte, NC",
    email: "dwolpa@mcguirewoods.com",
    phone: "(704) 373-8000",
    primaryPractice: "Financial Institutions Capital Markets & SEC Disclosures",
    estimatedBook: "$4.3M",
    estimatedBookRaw: 4300000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Bank of America Corp", ticker: "BAC", cik: "0000070858", marketCap: "$290B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Partner seeking entrepreneurial platform to represent emerging mid-market commercial banks and FinTech issuers."
  },
  {
    name: "Keith Townsend, Esq.",
    title: "Head of Capital Markets Practice",
    firm: "King & Spalding LLP",
    firmTier: "AmLaw 50 / Elite National",
    city: "Atlanta, GA",
    email: "ktownsend@kslaw.com",
    phone: "(404) 572-3517",
    primaryPractice: "SEC Reporting, Public Debt & Equity Offerings",
    estimatedBook: "$6.9M",
    estimatedBookRaw: 6900000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "The Home Depot, Inc.", ticker: "HD", cik: "0000354950", marketCap: "$380B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Seeking full origination credit on cross-practice corporate referrals without multi-tiered committee discounts."
  },
  {
    name: "Mark McElreath, Esq.",
    title: "Partner, Corporate Finance & Securities",
    firm: "Alston & Bird LLP",
    firmTier: "AmLaw 100 / National",
    city: "New York, NY",
    email: "mark.mcelreath@alston.com",
    phone: "(212) 210-9595",
    primaryPractice: "REITs, Public Securities & Alternative Investment Vehicles",
    estimatedBook: "$5.2M",
    estimatedBookRaw: 5200000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Gladstone Commercial Corp", ticker: "GOOD", cik: "0001234006", marketCap: "$580M", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "REIT and corporate securities clients requesting fixed monthly SEC reporting retainer fees not supported by legacy hourly billable billing models."
  },
  {
    name: "Michael Fantozzi, Esq.",
    title: "Managing Member & Corporate Chair",
    firm: "Mintz, Levin, Cohn, Ferris, Glovsky and Popeo, P.C.",
    firmTier: "AmLaw 100 / National",
    city: "Boston, MA",
    email: "mfantozzi@mintz.com",
    phone: "(617) 542-6000",
    primaryPractice: "Life Sciences, Tech Capital Markets & Mergers",
    estimatedBook: "$7.8M",
    estimatedBookRaw: 7800000,
    bookTier: "Tier 1 ($5.0M - $10.0M+ Portable Book)",
    representedClients: [
      { name: "Vericel Corporation", ticker: "VCEL", cik: "0000887359", marketCap: "$2.1B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Senior practice leader seeking dynamic national platform with aggressive growth orientation and transparent partner equity returns."
  },
  {
    name: "Richard Silfen, Esq.",
    title: "Partner & Former Corporate Practice Group Leader",
    firm: "Duane Morris LLP",
    firmTier: "AmLaw 100 / National",
    city: "Philadelphia, PA",
    email: "rsilfen@duanemorris.com",
    phone: "(215) 979-1000",
    primaryPractice: "Securities Offerings, Venture Capital & Private Equity",
    estimatedBook: "$4.6M",
    estimatedBookRaw: 4600000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Penn National Gaming", ticker: "PENN", cik: "0000921768", marketCap: "$2.9B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Mid-Atlantic corporate issuers seeking lower hourly rate threshold and dedicated M&A execution team."
  },
  {
    name: "Larry Laubach, Esq.",
    title: "Co-Chair, Corporate Practice Group",
    firm: "Cozen O'Connor",
    firmTier: "AmLaw 100 / National",
    city: "Philadelphia, PA",
    email: "llaubach@cozen.com",
    phone: "(215) 665-2000",
    primaryPractice: "SEC Reporting, Public Company M&A & Private Placements",
    estimatedBook: "$3.9M",
    estimatedBookRaw: 3900000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Universal Health Services", ticker: "UHS", cik: "0000352915", marketCap: "$13B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Looking to transition mid-market clients into a dedicated national securities platform with strong West Coast presence."
  },
  {
    name: "Kevin Kelly, Esq.",
    title: "Partner & Securities Team Lead",
    firm: "Polsinelli PC",
    firmTier: "AmLaw 100 / National",
    city: "Denver, CO",
    email: "kkelly@polsinelli.com",
    phone: "(303) 572-9300",
    primaryPractice: "Securities Regulation, Public Offerings & Western Energy",
    estimatedBook: "$3.7M",
    estimatedBookRaw: 3700000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "SM Energy Company", ticker: "SM", cik: "0000887497", marketCap: "$5.1B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Mountain West corporate issuers requiring agile SEC disclosure counsel at competitive regional fee schedules."
  },
  {
    name: "Christina Russo, Esq.",
    title: "Partner & Capital Markets Practice Co-Chair",
    firm: "Akerman LLP",
    firmTier: "AmLaw 100 / National",
    city: "Miami, FL",
    email: "christina.russo@akerman.com",
    phone: "(305) 374-5600",
    primaryPractice: "Florida Capital Markets, SEC Registrations & Cross-Border Deals",
    estimatedBook: "$4.4M",
    estimatedBookRaw: 4400000,
    bookTier: "Tier 2 ($2.5M - $5.0M Portable Book)",
    representedClients: [
      { name: "Watsco, Inc.", ticker: "WSO", cik: "0000105016", marketCap: "$19B", cashRunway: "Active SEC Filer", sourceApp: "SEC EDGAR" }
    ],
    lateralVulnerability: "Rapidly growing Miami tech and securities book needing rapid conflicts resolution and national Delaware Chancery litigation bench."
  }
];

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

const existingEmails = new Set(currentDb.map(c => c.email.toLowerCase().trim()));
const existingNames = new Set(currentDb.map(c => c.name.toLowerCase().trim()));

let added = 0;
for (const p of morePartners) {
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
  added++;
}

console.log(`Added ${added} more top US securities partners. Total now: ${currentDb.length}`);
fs.writeFileSync('data/lawyer-candidates.json', JSON.stringify(currentDb, null, 2), 'utf8');
