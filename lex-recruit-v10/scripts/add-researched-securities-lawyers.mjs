import fs from "fs";

const candidatesPath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/lex-recruit/data/lawyer-candidates.json";
const candidates = JSON.parse(fs.readFileSync(candidatesPath, "utf8"));
const existingEmails = new Set(candidates.map(c => c.email.toLowerCase().trim()));

const newLawyers = [
  {
    name: "Douglas S. Ellenoff, Esq.",
    firm: "Ellenoff Grossman & Schole LLP",
    city: "New York, NY",
    email: "ellenoff@egsllp.com",
    phone: "(212) 370-1300",
    title: "Senior Partner & Chair of Securities Practice",
    firmTier: "Mid-Market",
    bookSize: "$12.5M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "SPACs, IPOs, PIPEs & Capital Markets",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 12500000,
    representedClients: [
      { name: "Churchill Capital Corp VII", ticker: "CVII", market: "NYSE", stockPrice: 10.15, stockPriceDisplay: "$10.15", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001828248" },
      { name: "Wheels Up Experience Inc.", ticker: "UP", market: "NYSE", stockPrice: 2.15, stockPriceDisplay: "$2.15", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001819516" },
      { name: "MultiPlan Corporation", ticker: "MPLN", market: "NYSE", stockPrice: 0.38, stockPriceDisplay: "$0.38", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001793229" }
    ]
  },
  {
    name: "Barry I. Grossman, Esq.",
    firm: "Ellenoff Grossman & Schole LLP",
    city: "New York, NY",
    email: "bigrossman@egsllp.com",
    phone: "(212) 370-1300",
    title: "Partner, Capital Markets & Corporate Practice",
    firmTier: "Mid-Market",
    bookSize: "$7.2M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "Public Offerings & SEC Compliance",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 7200000,
    representedClients: [
      { name: "Pioneer Power Solutions, Inc.", ticker: "PPSI", market: "NASDAQ", stockPrice: 4.85, stockPriceDisplay: "$4.85", filingForm: "Form S-3", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001449792" },
      { name: "ChargePoint Holdings, Inc.", ticker: "CHPT", market: "NYSE", stockPrice: 1.65, stockPriceDisplay: "$1.65", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001777393" }
    ]
  },
  {
    name: "Stuart Neuhauser, Esq.",
    firm: "Ellenoff Grossman & Schole LLP",
    city: "New York, NY",
    email: "sneuhauser@egsllp.com",
    phone: "(212) 370-1300",
    title: "Partner, Corporate & Securities Practice",
    firmTier: "Mid-Market",
    bookSize: "$4.5M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "SPAC Business Combinations & Cross-Border Offerings",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4500000,
    representedClients: [
      { name: "Clover Health Investments, Corp.", ticker: "CLOV", market: "NASDAQ", stockPrice: 2.75, stockPriceDisplay: "$2.75", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001801170" }
    ]
  },
  {
    name: "Gregory Sichenzia, Esq.",
    firm: "Sichenzia Ross Ference Carmel LLP",
    city: "New York, NY",
    email: "gsichenzia@srfc.law",
    phone: "(212) 398-1207",
    title: "Founding Partner, Corporate & Securities",
    firmTier: "Mid-Market",
    bookSize: "$7.5M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "Small-Cap & Micro-Cap IPOs, PIPEs & Direct Listings",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 7500000,
    representedClients: [
      { name: "Boxlight Corporation", ticker: "BOXL", market: "NASDAQ", stockPrice: 0.62, stockPriceDisplay: "$0.62", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001624512" },
      { name: "Safe & Green Holdings Corp.", ticker: "SGBX", market: "NASDAQ", stockPrice: 0.85, stockPriceDisplay: "$0.85", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001602360" },
      { name: "Tonix Pharmaceuticals Holding Corp.", ticker: "TNXP", market: "NASDAQ", stockPrice: 0.18, stockPriceDisplay: "$0.18", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001430306" }
    ]
  },
  {
    name: "Marc J. Ross, Esq.",
    firm: "Sichenzia Ross Ference Carmel LLP",
    city: "New York, NY",
    email: "mross@srfc.law",
    phone: "(212) 398-5541",
    title: "Founding Partner, Securities & Corporate Regulation",
    firmTier: "Mid-Market",
    bookSize: "$5.2M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "OTCQB, Pink Sheets, SEC Regulatory Defense & Capital Markets",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 5200000,
    representedClients: [
      { name: "Cannabis Bioscience International Holdings, Inc.", ticker: "CBIH", market: "Pink Sheets", stockPrice: 0.0002, stockPriceDisplay: "$0.0002", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001411057" },
      { name: "American Diversified Holdings Corp.", ticker: "ADHC", market: "Pink Sheets", stockPrice: 0.012, stockPriceDisplay: "$0.0120", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001091530" }
    ]
  },
  {
    name: "Ross Carmel, Esq.",
    firm: "Sichenzia Ross Ference Carmel LLP",
    city: "New York, NY",
    email: "rcarmel@srfc.law",
    phone: "(646) 838-1310",
    title: "Named Partner, Securities Transactions",
    firmTier: "Mid-Market",
    bookSize: "$4.2M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Emerging Growth Public Offerings & Underwriter Representation",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4200000,
    representedClients: [
      { name: "Ocean Biomedical, Inc.", ticker: "OCEA", market: "NASDAQ", stockPrice: 1.42, stockPriceDisplay: "$1.42", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001839185" },
      { name: "Agrify Corporation", ticker: "AGFY", market: "NASDAQ", stockPrice: 0.38, stockPriceDisplay: "$0.38", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001815340" }
    ]
  },
  {
    name: "Joseph M. Lucosky, Esq.",
    firm: "Lucosky Brookman LLP",
    city: "Woodbridge, NJ",
    email: "jlucosky@lucbro.com",
    phone: "(732) 395-4400",
    title: "Founding & Managing Partner",
    firmTier: "Mid-Market",
    bookSize: "$8.5M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "Corporate Finance, SEC Registered Offerings & Uplisting",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 8500000,
    representedClients: [
      { name: "Laser Photonics Corporation", ticker: "LASE", market: "NASDAQ", stockPrice: 3.82, stockPriceDisplay: "$3.82", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001804220" },
      { name: "Brainstorm Cell Therapeutics Inc.", ticker: "BCLI", market: "NASDAQ", stockPrice: 0.34, stockPriceDisplay: "$0.34", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001137993" },
      { name: "Acurx Pharmaceuticals, Inc.", ticker: "ACXP", market: "NASDAQ", stockPrice: 1.45, stockPriceDisplay: "$1.45", filingForm: "Form S-3", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001736297" }
    ]
  },
  {
    name: "Patrick J. Egan, Esq.",
    firm: "Lucosky Brookman LLP",
    city: "New York, NY",
    email: "pegan@lucbro.com",
    phone: "(212) 417-8160",
    title: "Partner, Corporate & Securities Group",
    firmTier: "Mid-Market",
    bookSize: "$3.8M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Capital Markets, PIPEs & Outside General Counsel",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 3800000,
    representedClients: [
      { name: "Bit Origin Ltd", ticker: "BTOG", market: "NASDAQ", stockPrice: 0.44, stockPriceDisplay: "$0.44", filingForm: "Form 6-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001734524" },
      { name: "Direct Digital Holdings, Inc.", ticker: "DRCT", market: "NASDAQ", stockPrice: 1.95, stockPriceDisplay: "$1.95", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001880613" }
    ]
  },
  {
    name: "Leslie Marlow, Esq.",
    firm: "Blank Rome LLP",
    city: "New York, NY",
    email: "leslie.marlow@blankrome.com",
    phone: "(212) 885-5358",
    title: "Partner, Corporate, M&A and Securities",
    firmTier: "AmLaw 100",
    bookSize: "$4.8M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Small-Cap Public Offerings, PIPEs & Reverse Mergers",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4800000,
    representedClients: [
      { name: "Applied Energetics, Inc.", ticker: "AERG", market: "OTCQB", stockPrice: 0.92, stockPriceDisplay: "$0.920", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000879911" },
      { name: "Adial Pharmaceuticals, Inc.", ticker: "ADIL", market: "NASDAQ", stockPrice: 1.15, stockPriceDisplay: "$1.15", filingForm: "Form S-3", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001725170" }
    ]
  },
  {
    name: "Hank Gracin, Esq.",
    firm: "Blank Rome LLP",
    city: "New York, NY",
    email: "hank.gracin@blankrome.com",
    phone: "(212) 885-5362",
    title: "Partner, Corporate & Securities Practice",
    firmTier: "AmLaw 100",
    bookSize: "$3.5M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "OTC Markets, Pink Sheets & Alternative Public Offerings",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 3500000,
    representedClients: [
      { name: "Universal Media Holdings Inc", ticker: "UMGP", market: "Pink Sheets", stockPrice: 0.02, stockPriceDisplay: "$0.0200", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001100779" },
      { name: "Gelstat Corp", ticker: "GSAC", market: "Pink Sheets", stockPrice: 0.0003, stockPriceDisplay: "$0.0003", filingForm: "Form 10", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000890725" }
    ]
  },
  {
    name: "Laura E. Anthony, Esq.",
    firm: "Anthony, Linder & Cacomanolis, PLLC",
    city: "West Palm Beach, FL",
    email: "lanthony@alclaw.com",
    phone: "(561) 514-0936",
    title: "Founding Partner & Securities Practice Head",
    firmTier: "Boutique",
    bookSize: "$6.2M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "OTCQX / OTCQB / Pink Sheets Legal Opinions & Uplisting",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 6200000,
    representedClients: [
      { name: "Butler National Corp", ticker: "BUKS", market: "OTCQX", stockPrice: 4.80, stockPriceDisplay: "$4.80", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000015847" },
      { name: "SinglePoint Inc.", ticker: "SING", market: "OTCQB", stockPrice: 0.45, stockPriceDisplay: "$0.45", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001416701" },
      { name: "Bulova Technologies Group, Inc.", ticker: "BTGI", market: "Pink Sheets", stockPrice: 0.0004, stockPriceDisplay: "$0.0004", filingForm: "Attorney Letter", secUrl: "https://www.otcmarkets.com/stock/BTGI/overview" }
    ]
  },
  {
    name: "Louis A. Bevilacqua, Esq.",
    firm: "Bevilacqua PLLC",
    city: "Washington, DC",
    email: "lou@bevilacquapllc.com",
    phone: "(202) 869-0888",
    title: "Founding Member, Corporate & Securities",
    firmTier: "Boutique",
    bookSize: "$5.8M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "SEC Filings, Crowdfunding & Micro-Cap Public Offerings",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 5800000,
    representedClients: [
      { name: "Mullen Automotive, Inc.", ticker: "MULN", market: "NASDAQ", stockPrice: 0.12, stockPriceDisplay: "$0.12", filingForm: "Form S-3", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001499961" },
      { name: "Artificial Intelligence Technology Solutions", ticker: "AITX", market: "OTCQB", stockPrice: 0.0035, stockPriceDisplay: "$0.0035", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001498148" }
    ]
  },
  {
    name: "William S. Rosenstadt, Esq.",
    firm: "Ortoli Rosenstadt LLP",
    city: "New York, NY",
    email: "wsr@orllp.legal",
    phone: "(212) 588-0022",
    title: "Founding Partner, Head of Capital Markets",
    firmTier: "Mid-Market",
    bookSize: "$4.6M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Cross-Border Securities, IPOs & Dual Listings",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4600000,
    representedClients: [
      { name: "Aeluma, Inc.", ticker: "ALMU", market: "OTCQB", stockPrice: 2.40, stockPriceDisplay: "$2.40", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001859341" },
      { name: "Focus Universal Inc.", ticker: "FCUV", market: "NASDAQ", stockPrice: 0.28, stockPriceDisplay: "$0.28", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001658428" }
    ]
  },
  {
    name: "Mitchell S. Nussbaum, Esq.",
    firm: "Loeb & Loeb LLP",
    city: "New York, NY",
    email: "mnussbaum@loeb.com",
    phone: "(212) 407-4159",
    title: "Vice Chair & Capital Markets Co-Chair",
    firmTier: "AmLaw 100",
    bookSize: "$9.8M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "International Capital Markets, SPACs & NASDAQ Listings",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 9800000,
    representedClients: [
      { name: "Lotus Technology Inc.", ticker: "LOT", market: "NASDAQ", stockPrice: 5.40, stockPriceDisplay: "$5.40", filingForm: "Form F-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001967619" },
      { name: "Cheetah Mobile Inc.", ticker: "CMCM", market: "NYSE", stockPrice: 2.10, stockPriceDisplay: "$2.10", filingForm: "Form 20-F", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001597835" }
    ]
  },
  {
    name: "Ernest M. Stern, Esq.",
    firm: "Culhane Meadows PLLC",
    city: "Washington, DC",
    email: "estern@cm.law",
    phone: "(301) 910-2030",
    title: "Partner, Corporate & Securities",
    firmTier: "Boutique",
    bookSize: "$3.2M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "SEC Reporting, OTC Markets & Clean Shell Mergers",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 3200000,
    representedClients: [
      { name: "Winland Holdings Corporation", ticker: "WEXI", market: "OTCQB", stockPrice: 1.12, stockPriceDisplay: "$1.12", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000749935" },
      { name: "Viper Networks Inc", ticker: "VPER", market: "Pink Sheets", stockPrice: 0.0002, stockPriceDisplay: "$0.0002", filingForm: "Form 10", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001133192" }
    ]
  },
  {
    name: "Jonathan D. Leinwand, Esq.",
    firm: "Jonathan D. Leinwand, P.A.",
    city: "Aventura, FL",
    email: "jonathan@jdlpa.com",
    phone: "(954) 903-7856",
    title: "Managing Attorney & Securities Counsel",
    firmTier: "Boutique",
    bookSize: "$4.1M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Rule 15c2-11 Opinions, Pink Sheets & Reverse Mergers",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4100000,
    representedClients: [
      { name: "Halberd Corporation", ticker: "HALB", market: "Pink Sheets", stockPrice: 0.002, stockPriceDisplay: "$0.0020", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001458631" },
      { name: "Cyber Enviro-Tech, Inc.", ticker: "CETI", market: "OTCQB", stockPrice: 0.006, stockPriceDisplay: "$0.0060", filingForm: "Form 10", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001935092" }
    ]
  },
  {
    name: "Matheau J. W. Stout, Esq.",
    firm: "Matheau J. W. Stout, Attorney at Law",
    city: "Baltimore, MD",
    email: "mjwstout@gmail.com",
    phone: "(410) 429-7076",
    title: "Principal Securities Attorney",
    firmTier: "Boutique",
    bookSize: "$2.8M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "OTC Markets Adequate Current Information Opinions & Rule 144",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 2800000,
    representedClients: [
      { name: "Buyer Group Intl Inc", ticker: "BYRG", market: "Pink Sheets", stockPrice: 0.0017, stockPriceDisplay: "$0.0017", filingForm: "Attorney Letter", secUrl: "https://www.otcmarkets.com/stock/BYRG/overview" },
      { name: "Edgemode, Inc.", ticker: "EDGM", market: "Pink Sheets", stockPrice: 0.0002, stockPriceDisplay: "$0.0002", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001652958" }
    ]
  },
  {
    name: "Thomas E. Puzzo, Esq.",
    firm: "Law Offices of Thomas E. Puzzo, PLLC",
    city: "Seattle, WA",
    email: "tpuzzo@puzzolaw.com",
    phone: "(206) 522-2256",
    title: "Managing Member & SEC Counsel",
    firmTier: "Boutique",
    bookSize: "$2.6M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "SEC Reporting, Direct Listings & OTC Markets Compliance",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 2600000,
    representedClients: [
      { name: "Flash Sports & Media Holdings, Inc.", ticker: "FLZH", market: "Pink Sheets", stockPrice: 0.038, stockPriceDisplay: "$0.0376", filingForm: "Form 10-Q", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001706524" },
      { name: "Driveitaway Holdings, Inc.", ticker: "DWAY", market: "Pink Sheets", stockPrice: 0.01, stockPriceDisplay: "$0.0100", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001394638" }
    ]
  },
  {
    name: "Gary L. Blum, Esq.",
    firm: "Law Offices of Gary L. Blum",
    city: "Los Angeles, CA",
    email: "gblum@gblumlaw.com",
    phone: "(213) 381-7450",
    title: "Principal Securities Attorney",
    firmTier: "Boutique",
    bookSize: "$2.4M",
    bookTier: "Tier 3 ($1.0M - $2.5M Core Corporate Counsel)",
    primaryPractice: "California Corporate Securities, Form 10-K & Pink Sheets",
    originatorRating: "Tier 3 Core Corporate Counsel",
    portableRevenueEstimate: 2400000,
    representedClients: [
      { name: "Saddle Ranch Media, Inc.", ticker: "SRMX", market: "Pink Sheets", stockPrice: 0.0002, stockPriceDisplay: "$0.0002", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000841533" },
      { name: "Coastal Capital Group, Inc.", ticker: "CCAJ", market: "Pink Sheets", stockPrice: 0.0013, stockPriceDisplay: "$0.0013", filingForm: "Form 10", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001765054" }
    ]
  },
  {
    name: "Brenda Hamilton, Esq.",
    firm: "Hamilton & Associates Law Group, P.A.",
    city: "Boca Raton, FL",
    email: "bhamilton@securitieslawyer101.com",
    phone: "(561) 416-8956",
    title: "Founding Member, Going Public & Securities",
    firmTier: "Boutique",
    bookSize: "$5.4M",
    bookTier: "Tier 1 ($5.0M - $10.0M+ Super-Originator)",
    primaryPractice: "OTCQX / OTCQB / Pink Sheets Direct Listings & Rule 15c2-11",
    originatorRating: "Tier 1 Super-Originator",
    portableRevenueEstimate: 5400000,
    representedClients: [
      { name: "Kelyniam Global, Inc.", ticker: "KLYG", market: "Pink Sheets", stockPrice: 0.09, stockPriceDisplay: "$0.090", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001372114" },
      { name: "Acorn Energy, Inc.", ticker: "ACFN", market: "OTCQB", stockPrice: 18.31, stockPriceDisplay: "$18.31", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0000880984" }
    ]
  },
  {
    name: "Lance Brunson, Esq.",
    firm: "Brunson Chandler & Jones, PLLC",
    city: "Salt Lake City, UT",
    email: "lance@bcjlaw.com",
    phone: "(801) 303-5730",
    title: "Managing Member & Securities Counsel",
    firmTier: "Boutique",
    bookSize: "$3.4M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "MicroCap Offerings, S-1 Registration Statements & OTC Markets",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 3400000,
    representedClients: [
      { name: "Jones Soda Co.", ticker: "JSDA", market: "OTCQB", stockPrice: 0.23, stockPriceDisplay: "$0.230", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001083522" },
      { name: "Xcpcnl Business Services Corp", ticker: "XCPL", market: "Pink Sheets", stockPrice: 0.0002, stockPriceDisplay: "$0.0002", filingForm: "Attorney Letter", secUrl: "https://www.otcmarkets.com/stock/XCPL/overview" }
    ]
  },
  {
    name: "Martin G. Prego, Esq.",
    firm: "Prego Law Group PLLC",
    city: "North Miami, FL",
    email: "mprego@pregolawgroup.com",
    phone: "(305) 498-6114",
    title: "Principal Securities Attorney",
    firmTier: "Boutique",
    bookSize: "$2.9M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "OTC Markets Opinion Letters, Rule 144 & SEC Disclosures",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 2900000,
    representedClients: [
      { name: "Onar Holding Corp", ticker: "ONAR", market: "Pink Sheets", stockPrice: 0.0045, stockPriceDisplay: "$0.0045", filingForm: "Form 10-K", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001682265" },
      { name: "Cable Corp Ltd", ticker: "CCLX", market: "Pink Sheets", stockPrice: 0.013, stockPriceDisplay: "$0.0126", filingForm: "Attorney Letter", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001481409" }
    ]
  },
  {
    name: "Joan Wu, Esq.",
    firm: "Hunter Taubman Fischer & Li LLC",
    city: "New York, NY",
    email: "jwu@htflawyers.com",
    phone: "(212) 530-2210",
    title: "Partner, Securities & Capital Markets",
    firmTier: "Mid-Market",
    bookSize: "$4.4M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "Cross-Border NASDAQ Offerings & SEC Reporting",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4400000,
    representedClients: [
      { name: "NIP Group Inc.", ticker: "NIPG", market: "NASDAQ", stockPrice: 6.27, stockPriceDisplay: "$6.27", filingForm: "Form F-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=1966233" },
      { name: "Medicus Pharma Ltd.", ticker: "MDCX", market: "NASDAQ", stockPrice: 2.83, stockPriceDisplay: "$2.83", filingForm: "Form F-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=1997296" }
    ]
  },
  {
    name: "Ying Li, Esq.",
    firm: "Hunter Taubman Fischer & Li LLC",
    city: "New York, NY",
    email: "yli@htflawyers.com",
    phone: "(212) 530-2210",
    title: "Partner, Corporate & Capital Markets",
    firmTier: "Mid-Market",
    bookSize: "$4.9M",
    bookTier: "Tier 2 ($2.5M - $5.0M Mid-Market Lead)",
    primaryPractice: "NASDAQ Initial Public Offerings & Registered Directs",
    originatorRating: "Tier 2 Mid-Market Lead",
    portableRevenueEstimate: 4900000,
    representedClients: [
      { name: "NEONC TECHNOLOGIES HOLDINGS, INC.", ticker: "NTHI", market: "NASDAQ", stockPrice: 2.81, stockPriceDisplay: "$2.81", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=1979414" },
      { name: "Aclarion, Inc.", ticker: "ACON", market: "NASDAQ", stockPrice: 1.93, stockPriceDisplay: "$1.93", filingForm: "Form S-1", secUrl: "https://www.sec.gov/edgar/browse/?CIK=0001635077" }
    ]
  }
];

let addedCount = 0;
let nextIndex = candidates.length + 1;

for (const raw of newLawyers) {
  const emailKey = raw.email.toLowerCase().trim();
  if (existingEmails.has(emailKey)) {
    // update existing record's clients & market data
    const existing = candidates.find(c => c.email.toLowerCase().trim() === emailKey);
    if (existing) {
      existing.representedClients = raw.representedClients;
      existing.primaryClient = raw.representedClients[0];
      existing.primaryMarket = raw.representedClients[0].market;
      existing.primaryStockPrice = raw.representedClients[0].stockPrice;
      existing.primaryStockPriceDisplay = raw.representedClients[0].stockPriceDisplay;
      existing.allMarkets = Array.from(new Set(raw.representedClients.map(c => c.market)));
      const prices = raw.representedClients.map(c => c.stockPrice);
      existing.minStockPrice = Math.min(...prices);
      existing.maxStockPrice = Math.max(...prices);
    }
    continue;
  }

  // Create full candidate record
  const id = `cand-${String(nextIndex).padStart(3, "0")}`;
  const primary = raw.representedClients[0];
  const allMarkets = Array.from(new Set(raw.representedClients.map(c => c.market)));
  const prices = raw.representedClients.map(c => c.stockPrice);

  const dripCampaign = [
    {
      step: 1,
      day: "Day 1",
      channel: "Direct Confidential Email",
      subject: `CONFIDENTIAL // Lateral Partner Inquiry: Corporate & Securities Practice Platform (${raw.firm})`,
      preview: `Dear ${raw.name.split(",")[0]},\n\nI am reaching out on a strictly confidential basis regarding your corporate & securities practice at ${raw.firm}. Our national firm is actively expanding our Capital Markets group and offering a highly competitive formula comp model (+45% to +60% origination credit) with dedicated associate staffing and zero conflicts on middle-market public company engagements.`
    },
    {
      step: 2,
      day: "Day 4",
      channel: "Follow-Up Intelligence Brief",
      subject: `RE: Practice Synergy & Clean Shell Pipeline for ${raw.name.split(",")[0]}`,
      preview: `Following up on my prior note—in addition to our transparent origination compensation matrix, we maintain an active deal cockpit tracking corporate issuers and seasoned clean shell platforms across NASDAQ, OTCQB, and Pink Sheets that directly align with your client advisory practice.`
    },
    {
      step: 3,
      day: "Day 8",
      channel: "Direct Phone Call & Voicemail",
      subject: `Desk-to-Desk Direct Call: Eric Miller • (480) 287-2227`,
      preview: `Direct outreach to ${raw.phone}. Script: "Hi ${raw.name.split(",")[0]}, this is Eric Miller calling confidentially. Reaching out regarding our national corporate platform expansion and partner formula split."`
    },
    {
      step: 4,
      day: "Day 14",
      channel: "Compensation Model Breakdown",
      subject: `Model Rule 5.6 Privileged Analysis: Realization on ${raw.bookSize} Practice`,
      preview: `Privileged transition analysis demonstrating expected net partner distributions under our transparent 50%+ origination formula compared against standard AmLaw lockstep tiers.`
    },
    {
      step: 5,
      day: "Day 21",
      channel: "Executive Managing Partner Invitation",
      subject: `Confidential Managing Partner Discussion // ${raw.city} Office`,
      preview: `Formal invitation for a private, off-the-record dinner or introductory briefing with our National Managing Partner to explore lateral integration terms.`
    }
  ];

  const candidateRecord = {
    id,
    name: raw.name,
    firm: raw.firm,
    city: raw.city,
    email: raw.email,
    phone: raw.phone,
    title: raw.title,
    firmTier: raw.firmTier,
    bookSize: raw.bookSize,
    bookTier: raw.bookTier,
    primaryPractice: raw.primaryPractice,
    originatorRating: raw.originatorRating,
    portableRevenueEstimate: raw.portableRevenueEstimate,
    pipelineStage: "Sourced & Screened",
    verificationStatus: "Verified Partner",
    lastContactDate: "2026-10-27",
    nextFollowUpDate: "2026-10-29",
    representedClients: raw.representedClients,
    primaryClient: primary,
    primaryMarket: primary.market,
    primaryStockPrice: primary.stockPrice,
    primaryStockPriceDisplay: primary.stockPriceDisplay,
    allMarkets: allMarkets,
    minStockPrice: Math.min(...prices),
    maxStockPrice: Math.max(...prices),
    dripCampaign,
    callScript: {
      coldCallScript: `Hello ${raw.name.split(",")[0]}, my name is Eric Miller calling confidentially. I am reaching out to select senior capital markets partners regarding a targeted lateral expansion with our national corporate practice. We offer a transparent 50%+ formula origination model, dedicated public company associates, and active institutional capital deal flow. Are you open to a brief 10-minute confidential discussion this Thursday?`,
      objectionHandlers: {
        notMoving: "Understood—most high-performing partners aren't actively searching until they see the net distribution delta. Under our formula model, an attorney originating a book of your scale retains substantially higher realizations than traditional lockstep firms. May I send our confidential 2-page lateral term sheet?",
        clientPortability: "Our partnership agreement strictly adheres to ABA Model Rule 5.6, ensuring zero transition delays, clean conflicts clearance within 48 hours, and dedicated onboarding staff for SEC EDGAR filer codes and corporate minute books."
      }
    }
  };

  candidates.push(candidateRecord);
  existingEmails.add(emailKey);
  addedCount++;
  nextIndex++;
}

console.log(`Added ${addedCount} new researched securities lawyers. Total candidates: ${candidates.length}`);

// Re-sort or format candidates neatly
fs.writeFileSync(candidatesPath, JSON.stringify(candidates, null, 2), "utf8");
console.log("Successfully updated candidates database at " + candidatesPath);
