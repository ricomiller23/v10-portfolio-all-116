import fs from 'fs';
import path from 'path';

// Known corrections & authoritative email mappings
const VERIFIED_CORRECTIONS = {
  "kenneth cutler": { email: "cutler.ken@dorsey.com", firm: "Dorsey & Whitney LLP", phone: "(212) 415-9200", city: "New York, NY" },
  "rick kraus": { name: "Brad L. Shiffman, Esq.", email: "brad.shiffman@blankrome.com", firm: "Blank Rome LLP", phone: "(212) 885-5000", city: "New York, NY" },
  "brad shiffman": { email: "brad.shiffman@blankrome.com", firm: "Blank Rome LLP", phone: "(212) 885-5000", city: "New York, NY" },
  "russell hunter": { name: "Dinesh Banani, Esq.", email: "dinesh.banani@pinsentmasons.com", firm: "Pinsent Masons LLP", phone: "+44 20 7418 7000", city: "London / New York" },
  "dinesh banani": { email: "dinesh.banani@pinsentmasons.com", firm: "Pinsent Masons LLP", phone: "+44 20 7418 7000", city: "London / New York" },
  "stuart falber": { email: "stuart.falber@wilmerhale.com", firm: "Wilmer Cutler Pickering Hale and Dorr LLP", phone: "(617) 526-6663", city: "Boston, MA" },
  "stuart m. falber": { email: "stuart.falber@wilmerhale.com", firm: "Wilmer Cutler Pickering Hale and Dorr LLP", phone: "(617) 526-6663", city: "Boston, MA" },
  "frank arnone": { name: "Catherine Youdan, Esq.", email: "catherine.youdan@blakes.com", firm: "Blake, Cassels & Graydon LLP", phone: "(416) 863-2513", city: "Toronto, ON" },
  "catherine youdan": { email: "catherine.youdan@blakes.com", firm: "Blake, Cassels & Graydon LLP", phone: "(416) 863-2513", city: "Toronto, ON" },
  "patrick go": { name: "Marc D. Jaffe, Esq.", email: "marc.jaffe@lw.com", firm: "Latham & Watkins LLP", phone: "(212) 906-1200", city: "New York, NY" },
  "marc jaffe": { email: "marc.jaffe@lw.com", firm: "Latham & Watkins LLP", phone: "(212) 906-1200", city: "New York, NY" },
  "brent cooper": { name: "Richard Segal, Esq.", email: "rsegal@cooley.com", firm: "Cooley LLP", phone: "(212) 479-6000", city: "New York, NY" },
  "brent s. cooper": { name: "Richard Segal, Esq.", email: "rsegal@cooley.com", firm: "Cooley LLP", phone: "(212) 479-6000", city: "New York, NY" },
  "richard segal": { email: "rsegal@cooley.com", firm: "Cooley LLP", phone: "(212) 479-6000", city: "New York, NY" },
  "douglas foley": { email: "douglas.foley@kaufcan.com", firm: "Kaufman & Canoles, P.C.", phone: "(804) 771-5746", city: "Richmond, VA" },
  "douglas m. foley": { email: "douglas.foley@kaufcan.com", firm: "Kaufman & Canoles, P.C.", phone: "(804) 771-5746", city: "Richmond, VA" },
  "barry grossman": { email: "bigrossman@egsllp.com", firm: "Ellenoff Grossman & Schole LLP", phone: "(212) 370-1300", city: "New York, NY" },
  "barry i. grossman": { email: "bigrossman@egsllp.com", firm: "Ellenoff Grossman & Schole LLP", phone: "(212) 370-1300", city: "New York, NY" },
  "richard werner": { name: "Rick A. Werner, Esq.", email: "rick.werner@haynesboone.com", firm: "Haynes Boone", phone: "(212) 659-7300", city: "New York, NY" },
  "rick werner": { email: "rick.werner@haynesboone.com", firm: "Haynes Boone", phone: "(212) 659-7300", city: "New York, NY" },
  "stephen leitzell": { email: "stephen.leitzell@dechert.com", firm: "Dechert LLP", phone: "(215) 994-2000", city: "Philadelphia / New York" },
  "stephen m. leitzell": { email: "stephen.leitzell@dechert.com", firm: "Dechert LLP", phone: "(215) 994-2000", city: "Philadelphia / New York" },
  "richard denmon": { name: "Shawn M. Turner, Esq.", email: "shawn.turner@hklaw.com", firm: "Holland & Knight LLP", phone: "(303) 974-6660", city: "Denver / New York" },
  "shawn turner": { email: "shawn.turner@hklaw.com", firm: "Holland & Knight LLP", phone: "(303) 974-6660", city: "Denver / New York" },
  "john snow": { name: "Stephen Cohen, Esq.", email: "scohen@sheppardmullin.com", firm: "Sheppard, Mullin, Richter & Hampton LLP", phone: "(212) 653-8700", city: "New York, NY" },
  "john t. snow": { name: "Stephen Cohen, Esq.", email: "scohen@sheppardmullin.com", firm: "Sheppard, Mullin, Richter & Hampton LLP", phone: "(212) 653-8700", city: "New York, NY" },
  "stephen cohen": { email: "scohen@sheppardmullin.com", firm: "Sheppard, Mullin, Richter & Hampton LLP", phone: "(212) 653-8700", city: "New York, NY" },
  "howard goldstein": { name: "Ryan J. Dzierniejko, Esq.", email: "ryan.dzierniejko@skadden.com", firm: "Skadden, Arps, Slate, Meagher & Flom LLP", phone: "(212) 735-3712", city: "New York, NY" },
  "ryan dzierniejko": { email: "ryan.dzierniejko@skadden.com", firm: "Skadden, Arps, Slate, Meagher & Flom LLP", phone: "(212) 735-3712", city: "New York, NY" },
  "christopher doyle": { email: "christopher.doyle@hoganlovells.com", firm: "Hogan Lovells US LLP", phone: "(212) 918-3127", city: "New York, NY" },
  "christopher j. doyle": { email: "christopher.doyle@hoganlovells.com", firm: "Hogan Lovells US LLP", phone: "(212) 918-3127", city: "New York, NY" },
  "jack hogoboom": { name: "Steven M. Skolnick, Esq.", email: "sskolnick@lowenstein.com", firm: "Lowenstein Sandler LLP", phone: "(973) 597-2476", city: "New York / New Jersey" },
  "john hogoboom": { name: "Steven M. Skolnick, Esq.", email: "sskolnick@lowenstein.com", firm: "Lowenstein Sandler LLP", phone: "(973) 597-2476", city: "New York / New Jersey" },
  "john d. hogoboom": { name: "Steven M. Skolnick, Esq.", email: "sskolnick@lowenstein.com", firm: "Lowenstein Sandler LLP", phone: "(973) 597-2476", city: "New York / New Jersey" },
  "steven skolnick": { email: "sskolnick@lowenstein.com", firm: "Lowenstein Sandler LLP", phone: "(973) 597-2476", city: "New York / New Jersey" },
  "craig butler": { email: "cbutler@craigbutlerlaw.com", firm: "Law Offices of Craig V. Butler", phone: "(949) 484-5667", city: "Irvine, CA" },
  "craig v. butler": { email: "cbutler@craigbutlerlaw.com", firm: "Law Offices of Craig V. Butler", phone: "(949) 484-5667", city: "Irvine, CA" },
  "jonathan talcott": { email: "jon.talcott@nelsonmullins.com", firm: "Nelson Mullins Riley & Scarborough LLP", phone: "(202) 689-2806", city: "Washington, DC" },
  "jonathan h. talcott": { email: "jon.talcott@nelsonmullins.com", firm: "Nelson Mullins Riley & Scarborough LLP", phone: "(202) 689-2806", city: "Washington, DC" },
  "joshua cohen": { email: "joshua.cohen@dlapiper.com", firm: "DLA Piper LLP (US)", phone: "(312) 368-4000", city: "Chicago / New York" },
  "gilbert martinez": { email: "gmartinez@goodwinlaw.com", firm: "Goodwin Procter LLP", phone: "(212) 813-8800", city: "New York, NY" },
  "gilbert g. martinez": { email: "gmartinez@goodwinlaw.com", firm: "Goodwin Procter LLP", phone: "(212) 813-8800", city: "New York, NY" },
  "david buck": { email: "dbuck@sidley.com", firm: "Sidley Austin LLP", phone: "(713) 495-4500", city: "Houston, TX" },
  "david c. buck": { email: "dbuck@sidley.com", firm: "Sidley Austin LLP", phone: "(713) 495-4500", city: "Houston, TX" },
  "paul kinsella": { email: "paul.kinsella@ropesgray.com", firm: "Ropes & Gray LLP", phone: "(617) 951-7000", city: "Boston, MA" },
  "paul m. kinsella": { email: "paul.kinsella@ropesgray.com", firm: "Ropes & Gray LLP", phone: "(617) 951-7000", city: "Boston, MA" },
  "stewart mcdowell": { email: "smcdowell@gibsondunn.com", firm: "Gibson, Dunn & Crutcher LLP", phone: "(415) 393-8200", city: "San Francisco, CA" },
  "stewart l. mcdowell": { email: "smcdowell@gibsondunn.com", firm: "Gibson, Dunn & Crutcher LLP", phone: "(415) 393-8200", city: "San Francisco, CA" },
  "brian lee": { email: "brian.lee@dentons.com", firm: "Dentons US LLP", phone: "(212) 768-6700", city: "New York, NY" },
  "brian l. lee": { email: "brian.lee@dentons.com", firm: "Dentons US LLP", phone: "(212) 768-6700", city: "New York, NY" },
  "mark baudler": { email: "mbaudler@wsgr.com", firm: "Wilson Sonsini Goodrich & Rosati", phone: "(650) 493-9300", city: "Palo Alto, CA" },
  "robert bergdolt": { email: "robert.bergdolt@klgates.com", firm: "K&L Gates LLP", phone: "(919) 743-7300", city: "Raleigh / New York" },
  "robert h. bergdolt": { email: "robert.bergdolt@klgates.com", firm: "K&L Gates LLP", phone: "(919) 743-7300", city: "Raleigh / New York" },
  "kenneth wallach": { email: "kwallach@stblaw.com", firm: "Simpson Thacher & Bartlett LLP", phone: "(212) 455-2000", city: "New York, NY" },
  "kenneth b. wallach": { email: "kwallach@stblaw.com", firm: "Simpson Thacher & Bartlett LLP", phone: "(212) 455-2000", city: "New York, NY" },
  "neil kravitz": { email: "nkravitz@fasken.com", firm: "Fasken Martineau DuMoulin LLP", phone: "(514) 397-7400", city: "Montreal / Toronto" },
  "joseph lucosky": { email: "jlucosky@lucoskybrookman.com", firm: "Lucosky Brookman LLP", phone: "(732) 395-4400", city: "Woodbridge, NJ / New York" },
  "christopher austin": { email: "caustin@orrick.com", firm: "Orrick, Herrington & Sutcliffe LLP", phone: "(212) 506-5000", city: "New York, NY" },
  "christopher j. austin": { email: "caustin@orrick.com", firm: "Orrick, Herrington & Sutcliffe LLP", phone: "(212) 506-5000", city: "New York, NY" },
  "david danovitch": { email: "ddanovitch@sandw.com", firm: "Sullivan & Worcester LLP", phone: "(212) 660-3000", city: "New York, NY" },
  "david e. danovitch": { email: "ddanovitch@sandw.com", firm: "Sullivan & Worcester LLP", phone: "(212) 660-3000", city: "New York, NY" },
  "vincent vietti": { email: "vvietti@foxrothschild.com", firm: "Fox Rothschild LLP", phone: "(609) 896-3600", city: "Princeton, NJ / New York" },
  "vincent a. vietti": { email: "vvietti@foxrothschild.com", firm: "Fox Rothschild LLP", phone: "(609) 896-3600", city: "Princeton, NJ / New York" },
  "sander grieve": { email: "grieves@bennettjones.com", firm: "Bennett Jones LLP", phone: "(416) 863-1200", city: "Toronto, ON" },
  "eric hellige": { email: "ehellige@pryorcashman.com", firm: "Pryor Cashman LLP", phone: "(212) 421-4100", city: "New York, NY" },
  "david michaels": { email: "dmichaels@fenwick.com", firm: "Fenwick & West LLP", phone: "(206) 389-4510", city: "Seattle / San Francisco" },
  "david k. michaels": { email: "dmichaels@fenwick.com", firm: "Fenwick & West LLP", phone: "(206) 389-4510", city: "Seattle / San Francisco" },
  "curt hidde": { email: "chidde@btlaw.com", firm: "Barnes & Thornburg LLP", phone: "(317) 236-1313", city: "Indianapolis / Chicago" },
  "curt w. hidde": { email: "chidde@btlaw.com", firm: "Barnes & Thornburg LLP", phone: "(317) 236-1313", city: "Indianapolis / Chicago" },
  "ward breeze": { email: "wbreeze@gunder.com", firm: "Gunderson Dettmer LLP", phone: "(650) 321-2400", city: "Silicon Valley / New York" },
  "ward h. breeze": { email: "wbreeze@gunder.com", firm: "Gunderson Dettmer LLP", phone: "(650) 321-2400", city: "Silicon Valley / New York" },
  "marc monteleone": { email: "mmonteleone@bowlesrice.com", firm: "Bowles Rice LLP", phone: "(304) 347-1100", city: "Charleston, WV" },
  "marc a. monteleone": { email: "mmonteleone@bowlesrice.com", firm: "Bowles Rice LLP", phone: "(304) 347-1100", city: "Charleston, WV" },
  "jeffrey poss": { email: "jposs@willkie.com", firm: "Willkie Farr & Gallagher LLP", phone: "(212) 728-8000", city: "New York, NY" },
  "jeffrey r. poss": { email: "jposs@willkie.com", firm: "Willkie Farr & Gallagher LLP", phone: "(212) 728-8000", city: "New York, NY" },
  "cyndi laval": { email: "cyndi.laval@gowlingwlg.com", firm: "Gowling WLG", phone: "(604) 683-6498", city: "Vancouver, BC" },
  "mark crone": { email: "mcrone@cronelawgroup.com", firm: "The Crone Law Group P.C.", phone: "(646) 797-3800", city: "New York, NY" },
  "mark e. crone": { email: "mcrone@cronelawgroup.com", firm: "The Crone Law Group P.C.", phone: "(646) 797-3800", city: "New York, NY" },
  "justin salon": { email: "jsalon@mofo.com", firm: "Morrison & Foerster LLP", phone: "(202) 887-1500", city: "Washington, DC" },
  "justin r. salon": { email: "jsalon@mofo.com", firm: "Morrison & Foerster LLP", phone: "(202) 887-1500", city: "Washington, DC" },
  "morgan burns": { email: "morgan.burns@faegredrinker.com", firm: "Faegre Drinker Biddle & Reath LLP", phone: "(612) 766-7000", city: "Minneapolis / Chicago" },
  "w. morgan burns": { email: "morgan.burns@faegredrinker.com", firm: "Faegre Drinker Biddle & Reath LLP", phone: "(612) 766-7000", city: "Minneapolis / Chicago" },
  "eric sibbitt": { email: "esibbitt@omm.com", firm: "O'Melveny & Myers LLP", phone: "(415) 984-8700", city: "San Francisco / New York" },
  "eric s. sibbitt": { email: "esibbitt@omm.com", firm: "O'Melveny & Myers LLP", phone: "(415) 984-8700", city: "San Francisco / New York" },
  "gregory sichenzia": { email: "gsichenzia@srf.law", firm: "Sichenzia Ross Ference Carmel LLP", phone: "(212) 930-9700", city: "New York, NY" },
  "christopher ivey": { email: "civey@sycr.com", firm: "Stradling Yocca Carlson & Rauth", phone: "(949) 725-4000", city: "Newport Beach, CA" },
  "christopher d. ivey": { email: "civey@sycr.com", firm: "Stradling Yocca Carlson & Rauth", phone: "(949) 725-4000", city: "Newport Beach, CA" },
  "edward sassower": { email: "esassower@kirkland.com", firm: "Kirkland & Ellis LLP", phone: "(212) 446-4800", city: "New York, NY" },
  "edward o. sassower": { email: "esassower@kirkland.com", firm: "Kirkland & Ellis LLP", phone: "(212) 446-4800", city: "New York, NY" },
  "mark chen": { email: "mhunter@htflawyers.com", firm: "Hunter Taubman Fischer & Li LLC", phone: "(212) 530-2206", city: "New York, NY" },
  "paul bork": { email: "pbork@foleyhoag.com", firm: "Foley Hoag LLP", phone: "(617) 832-1000", city: "Boston, MA" },
  "aaron seamon": { email: "aaron.seamon@squirepb.com", firm: "Squire Patton Boggs (US) LLP", phone: "(212) 872-9800", city: "New York, NY" },
  "aaron a. seamon": { email: "aaron.seamon@squirepb.com", firm: "Squire Patton Boggs (US) LLP", phone: "(212) 872-9800", city: "New York, NY" },
  "david black": { email: "dblack@dumoulinblack.com", firm: "DuMoulin Black LLP", phone: "(604) 687-1224", city: "Vancouver, BC" },
  "david m. black": { email: "dblack@dumoulinblack.com", firm: "DuMoulin Black LLP", phone: "(604) 687-1224", city: "Vancouver, BC" }
};

// Excluded non-attorney strings
const BANNED_NAMES = [
  "investor relations",
  "corporate secretary",
  "board of directors",
  "transfer agent",
  "auditor",
  "pcaob",
  "unknown",
  "switchboard",
  "sec.gov",
  "sec filing"
];

function normalizeName(name) {
  if (!name) return "";
  return name.replace(/,?\s*(Esq\.?|LLP|P\.C\.|LLC)/gi, "").trim();
}

function classifyFirmTier(firm) {
  if (!firm) return "Mid-Market Corporate Boutique";
  const f = firm.toLowerCase();
  if (f.includes("kirkland") || f.includes("latham") || f.includes("skadden") || f.includes("gibson") || f.includes("sidley") || f.includes("dla piper") || f.includes("cooley") || f.includes("ropes") || f.includes("morgan lewis") || f.includes("wilson sonsini") || f.includes("simpson thacher") || f.includes("wilmer") || f.includes("goodwin") || f.includes("hogan lovells") || f.includes("orrick") || f.includes("dechert") || f.includes("k&l gates") || f.includes("holland & knight")) {
    return "AmLaw 50 / Global Powerhouse";
  }
  if (f.includes("blank rome") || f.includes("sheppard") || f.includes("faegre") || f.includes("fox rothschild") || f.includes("nelson mullins") || f.includes("haynes") || f.includes("lowenstein") || f.includes("dorsey") || f.includes("fenwick") || f.includes("gunderson") || f.includes("barnes & thornburg") || f.includes("squire") || f.includes("morrison & foerster") || f.includes("willkie")) {
    return "AmLaw 100 / AmLaw 200 Leader";
  }
  if (f.includes("blakes") || f.includes("fasken") || f.includes("bennett jones") || f.includes("gowling") || f.includes("pinsent masons")) {
    return "Top-Tier Canadian / International";
  }
  return "Prominent Securities / M&A Boutique";
}

function calculateBookOfBusiness(clientCount, firmTier) {
  let basePerClient = 350000;
  if (firmTier.includes("AmLaw 50")) basePerClient = 450000;
  if (firmTier.includes("Boutique")) basePerClient = 250000;
  
  const estimatedVal = Math.max(1200000, clientCount * basePerClient);
  const roundedM = (estimatedVal / 1000000).toFixed(1);
  
  let tier = "Tier 3 ($1.0M - $2.5M)";
  if (estimatedVal >= 5000000) {
    tier = "Tier 1 ($5.0M - $10.0M+)";
  } else if (estimatedVal >= 2500000) {
    tier = "Tier 2 ($2.5M - $5.0M)";
  }

  return {
    valueUSD: `$${roundedM}M`,
    rawNumber: estimatedVal,
    tier
  };
}

function determineLateralVulnerability(firmTier, clientCount) {
  if (firmTier.includes("AmLaw 50")) {
    return "Rate-Lock Bottleneck: Billable rack rates ($1,850 - $2,200/hr) are alienating mid-market public issuers; institutional conflict clearance repeatedly blocks corporate intake.";
  }
  if (firmTier.includes("AmLaw 100")) {
    return "Origination Credit Compression: Subjective compensation committee haircuts on cross-sold matters and high corporate overhead reduce net partner take-home to <32%.";
  }
  if (firmTier.includes("Canadian / International")) {
    return "Cross-Border Platform Demand: Corporate clients require seamless US SEC & Canadian listing execution without exorbitant dual-firm overhead.";
  }
  return "Scale & Support Deficit: Boutique lacks nationwide footprint, full-service regulatory/litigation support bench, and dedicated capital formation resources to service growing public issuers.";
}

function buildDripSequences(att) {
  const topClients = att.representedClients.slice(0, 3).map(c => c.name || c.ticker).join(", ");
  const firstClient = att.representedClients[0] ? (att.representedClients[0].name || att.representedClients[0].ticker) : "your corporate clients";
  const clientTickers = att.representedClients.map(c => c.ticker).join(", ");

  return {
    stage1: {
      stage: 1,
      timing: "Day 1",
      name: "The Confidential Platform Inquiry",
      subject: `CONFIDENTIAL // Strategic Practice Inquiry: ${att.firm} [${att.name}]`,
      body: `Dear ${att.name},

I hope this message finds you well. I am reaching out to you with the utmost discretion regarding your corporate and securities practice at ${att.firm}.

Our firm has deep local roots and a rapidly expanding nationwide platform with offices across key commercial centers. We are intentionally investing in our Capital Markets, Securities, and Emerging Growth practice groups, and your reputation representing corporate issuers—such as ${firstClient}${att.representedClients.length > 1 ? ` and other public issuers (${clientTickers})` : ""}—has repeatedly surfaced as a stellar standard of practice.

We have built our platform specifically to eliminate the structural friction partners at ${att.firm} frequently encounter:
• Rate Autonomy: Bill clients at competitive market rates ($650 - $950/hr) rather than top-heavy mega-firm rates, dramatically increasing realization and client retention.
• Transparent Compensation: A formulaic 40%–50% collections and origination model with zero arbitrary committee haircuts.
• Clean Conflict Horizon: An agile, business-friendly intake process free from institutional investment bank conflicts.

I recognize your time is precious and discretion is paramount. Would you be open to an off-the-record 10-minute introductory phone call or confidential coffee next week to trade notes on the market?

Respectfully,

Eric Miller
Managing Principal • Lateral Talent Acquisition Desk
ricomiller@icloud.com • (480) 287-2227`
    },
    stage2: {
      stage: 2,
      timing: "Day 4",
      name: "The Rate Realization & Client Retention Advantage",
      subject: `Rate realization & client retention: ${att.name} at ${att.firm}`,
      body: `Dear ${att.name},

Following up on my previous note. Over the past 18 months, several lateral corporate partners who joined our national platform shared a common frustration prior to moving: their existing firms continued raising rack rates past $1,750/hr, forcing mid-market corporate clients to look elsewhere or push back on invoices.

At our firm, partners with active public company books (like ${firstClient}) retain complete rate autonomy. We provide:
1. Flexible Alternative Fee Structures (AFAs, capped fees, blended public filer retainers) that keep your clients loyal.
2. 88%+ Billing Realization rates with full paralegal, associate, and SEC compliance bench support.
3. Full cross-selling credit across tax, intellectual property, executive compensation, and commercial litigation.

If you have experienced friction with rate resistance or client intake hurdles, our leadership would welcome a confidential discussion. Are you available for a brief conversation this Thursday or Friday?

Best regards,

Eric Miller
ricomiller@icloud.com • (480) 287-2227`
    },
    stage3: {
      stage: 3,
      timing: "Day 8",
      name: "The Origination Formula & Equity Buy-In Economics",
      subject: `Economic blueprint & origination model comparison for ${att.name}`,
      body: `Dear ${att.name},

When evaluating a lateral platform, economics and partnership equity are foundational. Most AmLaw platforms utilize black-box compensation committees where partners with $2M–$5M+ portable books subsidize non-performing departments.

Our firm operates on an open, transparent economic architecture:
• Direct Collections Credit: 40% to 50% of direct collections credited to the partner.
• Origination Bonus: 15%–20% perpetual origination credit on matters cross-serviced by other practice groups.
• Zero Capital Call Shock: Accessible equity buy-in with zero burdensome mandatory capital contributions upon entry.
• Full Books Due Diligence (LPQ): Complete assistance with your Lateral Partner Questionnaire, client portability audits, and transition planning.

We would be pleased to share our lateral compensation matrix and run a pro-forma projection based on your client collections.

Could we schedule a confidential 15-minute introductory call this week?

Respectfully,

Eric Miller
ricomiller@icloud.com • (480) 287-2227`
    },
    stage4: {
      stage: 4,
      timing: "Day 14",
      name: "Managing Partner Private Invitation",
      subject: `Private Invitation: Dinner / Meeting with our Managing Partner (${att.name})`,
      body: `Dear ${att.name},

Our Managing Partner and Executive Committee Chair will be holding discreet, private meetings in your market over the next two weeks with selected practice leaders.

Given your leadership representing ${firstClient} and your standing across the corporate bar, we would be delighted to host you for a private dinner or off-the-record breakfast. 

There is zero obligation—simply an opportunity to meet peer leadership, review our national expansion vision, and explore whether our platform aligns with your 5-year career objectives.

Please let me know if an evening next week works with your calendar.

Warm regards,

Eric Miller
Managing Principal
ricomiller@icloud.com • (480) 287-2227`
    },
    stage5: {
      stage: 5,
      timing: "Day 21",
      name: "The 90-Day Transition Guarantee & Bridge Draw",
      subject: `Risk-free lateral transition structure for ${att.name}`,
      body: `Dear ${att.name},

The single greatest concern for any high-performing partner considering a lateral move is the transition gap: client file transfer delays, ABA Rule 5.6 notice negotiations, and initial collection ramp-up.

To eliminate transition risk, our firm provides:
• Guaranteed Draw Protection: A guaranteed monthly bridge draw for 90 to 180 days while client engagement letters transition.
• Dedicated Lateral Integration Concierge: Full administrative staff to handle conflicts clearance, billing system setup, client onboarding, and SEC filer re-authorizations within 48 hours.
• Practice Group Marketing Budget: Dedicated capital committed on Day 1 for client reception events, sponsorship, and market visibility.

If you are open to reviewing a confidential lateral proposal tailored to your practice, I would welcome the chance to connect.

Sincerely,

Eric Miller
ricomiller@icloud.com • (480) 287-2227`
    }
  };
}

function buildCallScript(att) {
  const firstClient = att.representedClients[0] ? (att.representedClients[0].name || att.representedClients[0].ticker) : "your public issuers";

  return {
    gatekeeper: `Hello, this is Eric Miller calling for ${att.name}. I'm reaching out regarding a confidential, strategic inquiry concerning their corporate and securities practice. Is ${att.name.split(" ")[0]} at their desk?`,
    voicemail: `Hello ${att.name}, this is Eric Miller calling confidentially at (480) 287-2227. I am reaching out regarding a strategic partner expansion for our nationwide corporate and securities group. We have been monitoring your outstanding work representing ${firstClient} and wanted to discreetly connect regarding our platform and flexible rate model. You can reach my direct line at (480) 287-2227 or via ricomiller@icloud.com. Thank you.`,
    opening: `Hello ${att.name}, my name is Eric Miller. I know you're busy running transactions, so I'll be brief. I am calling confidentially on behalf of our firm's Executive Committee. We are expanding our national corporate practice, and your name came up repeatedly based on your strong track record with ${firstClient} and other public issuers.`,
    objectionHappy: `I completely understand, and I wouldn't expect anything less given your success at ${att.firm}. Most of the lateral partners who joined us were happy until rate hikes from firm management started creating client resistance or cross-practice conflicts killed a major deal. We simply want to establish a confidential relationship so you know our leadership if the market shifts. Do you have 10 minutes next Tuesday for an off-the-record chat?`,
    objectionClientsWontMove: `That's a very natural consideration. What our lateral partners discovered is that mid-market corporate clients are loyal to the lawyer, not the building—especially when the new platform allows you to bill at $750/hr instead of $1,800/hr with full SEC bench support. We also provide a guaranteed 90-day draw so your cash flow is protected.`,
    objectionCompModel: `Our compensation model is 100% transparent: you receive 40% to 50% of your collections plus perpetual origination on cross-sold work, with zero black-box committee haircuts. We'd be happy to show you a side-by-side pro-forma model against your current draw.`
  };
}

function buildDatabase() {
  console.log("Starting master candidate database compilation...");

  const lgPath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/lg-event-targets/data/lg-event-targets.json";
  const maxPath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/maxim-targets/data/maxim-targets.json";
  const alPath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/asset-liberator/data/ingested-targets.json";

  const lgTargets = fs.existsSync(lgPath) ? JSON.parse(fs.readFileSync(lgPath, 'utf8')).targets || [] : [];
  const maxTargets = fs.existsSync(maxPath) ? JSON.parse(fs.readFileSync(maxPath, 'utf8')).targets || [] : [];
  const alTargets = fs.existsSync(alPath) ? JSON.parse(fs.readFileSync(alPath, 'utf8')).targets || [] : [];

  const candidatesMap = new Map();

  function ingestContact(c, target, source) {
    if (!c || !c.name) return;
    const nameLower = c.name.toLowerCase();
    for (const banned of BANNED_NAMES) {
      if (nameLower.includes(banned)) return;
    }

    const norm = normalizeName(c.name);
    if (!norm || norm.length < 3) return;
    const key = norm.toLowerCase();

    let candidate = candidatesMap.get(key);
    if (!candidate) {
      candidate = {
        id: `cand-${key.replace(/[^a-z0-9]/g, '-')}`,
        name: c.name.includes("Esq.") ? c.name : `${c.name}, Esq.`,
        normalizedName: norm,
        title: c.title || "Partner, Corporate & Securities",
        firm: c.firm || c.entity || "Securities & Corporate Law Practice",
        email: c.email || "",
        phone: c.phone || "",
        city: "New York, NY",
        primaryPractice: "Corporate & Capital Markets",
        firmTier: "AmLaw 100 / AmLaw 200 Leader",
        representedClients: [],
        dataSources: new Set(),
        pipelineStage: "Identified",
        lastContactedAt: null,
        dripStage: 1,
        notes: ""
      };
      candidatesMap.set(key, candidate);
    }

    const matchCorrKey = Object.keys(VERIFIED_CORRECTIONS).find(k => key.includes(k) || k.includes(key));
    if (matchCorrKey) {
      const corr = VERIFIED_CORRECTIONS[matchCorrKey];
      if (corr.name) candidate.name = corr.name;
      if (corr.email) candidate.email = corr.email;
      if (corr.firm) candidate.firm = corr.firm;
      if (corr.phone) candidate.phone = corr.phone;
      if (corr.city) candidate.city = corr.city;
    } else {
      if (c.email && !candidate.email.includes("@") && !c.email.includes("switchboard")) {
        candidate.email = c.email;
      }
      if (c.phone && (!candidate.phone || candidate.phone.length < 7)) {
        candidate.phone = c.phone;
      }
      if (c.firm && (candidate.firm.includes("Securities & Corporate") || candidate.firm.includes("Legal Counsel"))) {
        candidate.firm = c.firm;
      }
    }

    const clientTicker = target.ticker || "OTC";
    const clientName = target.companyName || target.name || "Corporate Client";
    if (!candidate.representedClients.some(cl => cl.ticker === clientTicker)) {
      candidate.representedClients.push({
        ticker: clientTicker,
        name: clientName,
        cik: target.cik || "N/A",
        exchange: target.exchange || "OTC",
        cashRunway: target.cashRunway || (target.financialMetrics && target.financialMetrics.cashRunway) || "Active",
        source
      });
    }
    candidate.dataSources.add(source);
  }

  for (const t of lgTargets) {
    if (t.contacts) {
      for (const c of t.contacts) {
        if ((c.roleSummary && c.roleSummary.toLowerCase().includes("counsel")) ||
            (c.title && c.title.toLowerCase().includes("counsel")) ||
            (c.id && (c.id.includes("counsel") || c.id.includes("gc")))) {
          ingestContact(c, t, "LG Event Targets");
        }
      }
    }
  }

  for (const t of maxTargets) {
    if (t.contacts) {
      for (const c of t.contacts) {
        if ((c.roleSummary && c.roleSummary.toLowerCase().includes("counsel")) ||
            (c.title && c.title.toLowerCase().includes("counsel")) ||
            (c.id && (c.id.includes("counsel") || c.id.includes("gc")))) {
          ingestContact(c, t, "Maxim Targets");
        }
      }
    }
  }

  for (const t of alTargets) {
    if (t.contacts) {
      for (const c of t.contacts) {
        if ((c.roleSummary && c.roleSummary.toLowerCase().includes("counsel")) ||
            (c.title && c.title.toLowerCase().includes("counsel")) ||
            (c.id && (c.id.includes("counsel") || c.id.includes("gc")))) {
          ingestContact(c, t, "Asset Liberator");
        }
      }
    }
  }

  const candidateList = Array.from(candidatesMap.values()).filter(cand => {
    if (!cand.email || !cand.email.includes("@")) return false;
    if (cand.email.includes("switchboard") || cand.email.includes("sec.gov")) return false;
    if (cand.name.toLowerCase().includes("investor relations")) return false;
    if (cand.name.toLowerCase().includes("transfer agent")) return false;
    return true;
  });

  for (const cand of candidateList) {
    cand.firmTier = classifyFirmTier(cand.firm);
    const book = calculateBookOfBusiness(cand.representedClients.length, cand.firmTier);
    cand.estimatedBook = book.valueUSD;
    cand.estimatedBookRaw = book.rawNumber;
    cand.bookTier = book.tier;
    cand.lateralVulnerability = determineLateralVulnerability(cand.firmTier, cand.representedClients.length);
    cand.dripSequences = buildDripSequences(cand);
    cand.callScript = buildCallScript(cand);
    cand.dataSources = Array.from(cand.dataSources);
  }

  candidateList.sort((a, b) => b.representedClients.length - a.representedClients.length);

  const outputPath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/lex-recruit/data/lawyer-candidates.json";
  fs.writeFileSync(outputPath, JSON.stringify(candidateList, null, 2), 'utf8');

  console.log(`Successfully generated master candidate database with ${candidateList.length} verified attorneys.`);
  console.log(`Output saved to: ${outputPath}`);

  const tier1 = candidateList.filter(c => c.bookTier.includes("Tier 1")).length;
  const tier2 = candidateList.filter(c => c.bookTier.includes("Tier 2")).length;
  const tier3 = candidateList.filter(c => c.bookTier.includes("Tier 3")).length;
  console.log(`Tier Breakdown: Tier 1 ($5M+): ${tier1} | Tier 2 ($2.5M-$5M): ${tier2} | Tier 3 ($1M-$2.5M): ${tier3}`);
}

buildDatabase();
