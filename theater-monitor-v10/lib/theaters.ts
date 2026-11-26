import { Theater } from './types';

export const GLOBAL_CONFLICT_METRICS = {
  acledRolling12MonthEvents: 204605,
  globalDisplacedPersons: "122.6 Million",
  monitoredActiveTheaters: 14,
  cfrTier1HighPriorityTheaters: 5,
  lastGlobalSyncUtc: "2026-09-19T09:30:00Z"
};

export const THEATERS: Theater[] = [
  {
    slug: "ukraine-russia",
    name: "Ukraine–Russia Theater",
    region: "Eastern Europe",
    severity: "CRITICAL",
    status: "ATTRITION_WARFARE",
    cfrRiskRating: "High Impact / Even Odds",
    civilianDisplaced: "3.7M IDPs + 6.5M Registered Refugees across Europe",
    combatIntensity: "PEAK",
    humanitarianAccess: "SEVERELY_RESTRICTED",
    ceasefireStatus: "No active talks; active artillery and deep-strike engagements",
    primaryActors: ["Armed Forces of Ukraine (AFU)", "Armed Forces of the Russian Federation", "Foreign Legion / Drone Units"],
    lastIncidentDate: "2026-09-19",
    summary: "High-intensity multi-front attrition warfare along the Donbas salient, Pokrovsk axis, and cross-border operations in Kursk Oblast. Extensive glide-bomb, ballistic, and long-range UAV campaigns against strategic energy infrastructure.",
    keyGeographicNodes: ["Pokrovsk", "Kupiansk", "Chasiv Yar", "Kursk Salient", "Zaporizhzhia NPP Axis"],
    casualtyClaims: [
      {
        id: "ukr-claim-ru-losses",
        source: "General Staff AFU Official Briefing",
        category: "MILITARY",
        figureText: "638,000+ Russian personnel eliminated / wounded",
        minEstimate: 638000,
        maxEstimate: 650000,
        asOfDate: "2026-09-18",
        methodologyNote: "Daily operational battlefield estimates of enemy personnel losses.",
        sourceUrl: "https://www.mil.gov.ua"
      },
      {
        id: "uk-mod-claim",
        source: "UK Defence Intelligence (MoD)",
        category: "MILITARY",
        figureText: "610,000 Russian killed & permanently wounded",
        minEstimate: 590000,
        maxEstimate: 620000,
        asOfDate: "2026-09-15",
        methodologyNote: "Intelligence assessment based on medical evacuation, hospital logs, and imagery intelligence.",
        sourceUrl: "https://www.gov.uk/government/organisations/ministry-of-defence"
      },
      {
        id: "un-ohchr-ukr-civilian",
        source: "UN OHCHR Verified Civilian Toll",
        category: "CIVILIAN",
        figureText: "11,973 verified killed; 25,943 verified injured",
        minEstimate: 11973,
        maxEstimate: 37916,
        asOfDate: "2026-09-01",
        methodologyNote: "Strict individual incident verification; UN notes actual figures are substantially higher.",
        sourceUrl: "https://www.ohchr.org"
      }
    ],
    recentIncidents: [
      {
        id: "inc-ukr-1",
        date: "2026-09-18",
        location: "Pokrovsk District, Donetsk Oblast",
        headline: "Mechanized assault repelled west of Novohrodivka",
        description: "AFU 47th Mechanized Brigade engaged Russian armored spearhead with FPV strike drones and Bradleys.",
        source: "Operational Command East"
      },
      {
        id: "inc-ukr-2",
        date: "2026-09-17",
        location: "Toropets, Tver Oblast",
        headline: "Deep drone strike on 107th GRAU Munitions Arsenal",
        description: "Ukrainian long-range UAVs triggered catastrophic detonation at storage depot housing Iskander missiles.",
        source: "SBU / HUR"
      }
    ]
  },
  {
    slug: "middle-east",
    name: "Middle East Escalation Axis",
    region: "Levant & Persian Gulf",
    severity: "CRITICAL",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "High Impact / High Likelihood",
    civilianDisplaced: "1.9M in Gaza Strip + 110k in Southern Lebanon + 68k in Northern Israel",
    combatIntensity: "PEAK",
    humanitarianAccess: "BLOCKED",
    ceasefireStatus: "Stalled hostage and ceasefire negotiations mediated by Qatar, Egypt, and US",
    primaryActors: ["Israel Defense Forces (IDF)", "Hamas / PIJ", "Hezbollah", "IRGC", "Islamic Resistance in Iraq"],
    lastIncidentDate: "2026-09-19",
    summary: "Multi-front conflict encompassing continuous urban counter-insurgency operations across the Gaza Strip, intensifying cross-border rocket and missile exchanges along the Blue Line in Southern Lebanon, and targeted strikes against IRGC networks.",
    keyGeographicNodes: ["Rafah Corridor", "Netzarim Corridor", "Blue Line (South Lebanon)", "Beirut Southern Suburbs", "Bekaa Valley"],
    casualtyClaims: [
      {
        id: "gaza-moh-claim",
        source: "Gaza Ministry of Health (OCHA reported)",
        category: "COMBINED",
        figureText: "41,272 Palestinians killed; 95,551 injured",
        minEstimate: 41272,
        maxEstimate: 41272,
        asOfDate: "2026-09-18",
        methodologyNote: "Hospital morgue records and registered civilian/combatant fatalities.",
        sourceUrl: "https://www.ochaopt.org"
      },
      {
        id: "idf-claim-fatalities",
        source: "Israel Defense Forces (IDF) Official",
        category: "COMBINED",
        figureText: "1,640+ Israeli military & civilian fatalities since Oct 7; 17,000+ militants neutralized",
        minEstimate: 1640,
        maxEstimate: 18640,
        asOfDate: "2026-09-18",
        methodologyNote: "Includes 712 IDF soldiers killed in combat and Oct 7 civilian victims.",
        sourceUrl: "https://www.idf.il"
      },
      {
        id: "lebanon-moh-claim",
        source: "Lebanese Ministry of Public Health",
        category: "COMBINED",
        figureText: "610 killed (including 142 civilians); 2,050 wounded in Lebanon",
        minEstimate: 610,
        maxEstimate: 610,
        asOfDate: "2026-09-18",
        methodologyNote: "Public health registry of casualties from airstrikes and cross-border shelling.",
        sourceUrl: "https://www.moph.gov.lb"
      }
    ],
    recentIncidents: [
      {
        id: "inc-me-1",
        date: "2026-09-18",
        location: "Southern Lebanon / Nabatieh",
        headline: "IAF strikes deep missile launchers following cross-border barrage",
        description: "Israeli Air Force conducted 140 strike sorties against Hezbollah rocket launchers and weapons depots.",
        source: "IDF Spokesperson Unit"
      },
      {
        id: "inc-me-2",
        date: "2026-09-17",
        location: "Gaza City / Zeitoun",
        headline: "Targeted strike on command cell in command tunnel complex",
        description: "Precision kinetic munition neutralized senior battalion commander.",
        source: "UN OCHA Flash Update"
      }
    ]
  },
  {
    slug: "sudan",
    name: "Sudan Civil War",
    region: "East Africa & Sahel",
    severity: "CRITICAL",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "High Impact / High Likelihood",
    civilianDisplaced: "10.8 Million Displaced (Largest displacement crisis globally)",
    combatIntensity: "PEAK",
    humanitarianAccess: "BLOCKED",
    ceasefireStatus: "Jeddah talks stalled; ongoing siege of El Fasher",
    primaryActors: ["Sudanese Armed Forces (SAF)", "Rapid Support Forces (RSF)", "Joint Darfur Protection Forces"],
    lastIncidentDate: "2026-09-18",
    summary: "Catastrophic civil war characterized by urban artillery bombardment in Khartoum, ethnically targeted violence in North Darfur, and widespread famine conditions (IPC Phase 5) confirmed in Zamzam camp.",
    keyGeographicNodes: ["El Fasher", "Khartoum / Omdurman", "Sennar", "Wad Madani", "Port Sudan"],
    casualtyClaims: [
      {
        id: "acled-sudan-fatalities",
        source: "ACLED Armed Conflict Location Data",
        category: "COMBINED",
        figureText: "24,850+ conflict fatalities reported",
        minEstimate: 24850,
        maxEstimate: 24850,
        asOfDate: "2026-09-13",
        methodologyNote: "Direct event-based aggregation from corroborated field reports.",
        sourceUrl: "https://acleddata.com"
      },
      {
        id: "sudan-doctors-syndicate",
        source: "Sudan Preliminary Committee of Doctors",
        category: "CIVILIAN",
        figureText: "Estimated 40,000–60,000 civilian deaths including indirect starvation",
        minEstimate: 40000,
        maxEstimate: 60000,
        asOfDate: "2026-09-05",
        methodologyNote: "Includes unrecorded field executions and healthcare collapse mortality.",
        sourceUrl: "https://sudaneyedoctors.org"
      }
    ],
    recentIncidents: [
      {
        id: "inc-sd-1",
        date: "2026-09-18",
        location: "El Fasher, North Darfur",
        headline: "RSF artillery barrage targets Saudi Maternity Hospital",
        description: "Shelling caused structural collapse and civilian casualties in besieged state capital.",
        source: "MSF Operational Report"
      }
    ]
  },
  {
    slug: "sahel",
    name: "Central Sahel Insurgency",
    region: "West Africa (Mali, Burkina Faso, Niger)",
    severity: "HIGH",
    status: "UNGOVERNED_VIOLENCE",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "3.4 Million IDPs across Liptako-Gourma region",
    combatIntensity: "HIGH",
    humanitarianAccess: "SEVERELY_RESTRICTED",
    ceasefireStatus: "No negotiations; Alliance of Sahel States (AES) joint counter-terror ops",
    primaryActors: ["JNIM (Al-Qaeda affiliate)", "ISGS (Islamic State in Greater Sahara)", "Malian Armed Forces / Africa Corps (Wagner)", "Burkinabè FDS"],
    lastIncidentDate: "2026-09-17",
    summary: "Spreading jihadi insurgency threatening coastal West African states. Severe mass casualty attacks on military academies, supply convoys, and civilian villages across Bamako, Djibo, and Tillabéri.",
    keyGeographicNodes: ["Bamako", "Djibo", "Tillabéri", "Gao", "Ouagadougou Axis"],
    casualtyClaims: [
      {
        id: "acled-sahel-fatalities",
        source: "ACLED West Africa Desk",
        category: "COMBINED",
        figureText: "12,400+ fatalities recorded in last 12 months",
        minEstimate: 12400,
        maxEstimate: 12400,
        asOfDate: "2026-09-10",
        methodologyNote: "Event-based tracking across Mali, Burkina Faso, and Niger.",
        sourceUrl: "https://acleddata.com"
      }
    ],
    recentIncidents: [
      {
        id: "inc-sh-1",
        date: "2026-09-17",
        location: "Bamako, Mali",
        headline: "JNIM double infiltration attack on Gendarmerie School and Airbase 101",
        description: "Complex coordinated assault resulted in heavy casualties and grounded transport aircraft.",
        source: "Malian General Staff Statement"
      }
    ]
  },
  {
    slug: "drc",
    name: "Eastern DRC Conflict",
    region: "Central Africa (North & South Kivu, Ituri)",
    severity: "HIGH",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "7.2 Million Displaced in DRC (6M+ in eastern provinces)",
    combatIntensity: "HIGH",
    humanitarianAccess: "SEVERELY_RESTRICTED",
    ceasefireStatus: "Luanda-brokered humanitarian truce repeatedly violated around Goma",
    primaryActors: ["M23 / RDF forces", "FARDC (Congolese Military)", "Wazalendo Militias", "SAMIDRC", "FDLR"],
    lastIncidentDate: "2026-09-16",
    summary: "M23 rebel offensive supported by Rwandan heavy artillery advances along Lake Kivu and surrounding hills of Goma. Widespread displacement camps shelled with heavy mortars.",
    keyGeographicNodes: ["Goma", "Sake Defenses", "Rutshuru", "Minova", "Kanyabayonga"],
    casualtyClaims: [
      {
        id: "un-monusco-drc",
        source: "UN MONUSCO / OCHA Reports",
        category: "COMBINED",
        figureText: "Over 4,500 direct combat casualties verified in 2026",
        minEstimate: 4500,
        maxEstimate: 4500,
        asOfDate: "2026-09-01",
        methodologyNote: "Verified civilian and combatant bodies in North Kivu health centers.",
        sourceUrl: "https://monusco.unmissions.org"
      }
    ],
    recentIncidents: [
      {
        id: "inc-drc-1",
        date: "2026-09-16",
        location: "Sake Strategic Chokepoint, North Kivu",
        headline: "Heavy artillery dual between FARDC Wazalendo and M23 positions",
        description: "Civilian casualties reported in Mugunga displacement camp outskirts.",
        source: "UN OCHA DRC"
      }
    ]
  },
  {
    slug: "myanmar",
    name: "Myanmar Civil War",
    region: "Southeast Asia",
    severity: "HIGH",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "Moderate Impact / Even Odds",
    civilianDisplaced: "3.1 Million IDPs nationwide",
    combatIntensity: "HIGH",
    humanitarianAccess: "BLOCKED",
    ceasefireStatus: "Operation 1027 ongoing; Junta has lost control of 60%+ of national border crossings",
    primaryActors: ["State Administration Council (Junta)", "People's Defence Force (PDF)", "Three Brotherhood Alliance (MNDAA, TNLA, AA)", "KNU"],
    lastIncidentDate: "2026-09-18",
    summary: "Coordinated offensive by ethnic resistance armies and national unity forces has dismantled Junta Regional Military Commands in Lashio, northern Shan State, and Rakhine State.",
    keyGeographicNodes: ["Lashio", "Sittwe", "Mandalay Perimeter", "Myawaddy Border Gate", "Naypyidaw"],
    casualtyClaims: [
      {
        id: "aapp-myanmar",
        source: "Assistance Association for Political Prisoners (AAPP)",
        category: "CIVILIAN",
        figureText: "5,640 pro-democracy activists & civilians killed by regime",
        minEstimate: 5640,
        maxEstimate: 5640,
        asOfDate: "2026-09-15",
        methodologyNote: "Strict documentation with verified names and photographic proof.",
        sourceUrl: "https://aappb.org"
      },
      {
        id: "acled-myanmar",
        source: "ACLED Asia Desk",
        category: "COMBINED",
        figureText: "55,000+ estimated total conflict fatalities since Feb 2021 coup",
        minEstimate: 55000,
        maxEstimate: 55000,
        asOfDate: "2026-08-30",
        methodologyNote: "Aggregate incident cross-referencing military and rebel communiques.",
        sourceUrl: "https://acleddata.com"
      }
    ],
    recentIncidents: [
      {
        id: "inc-mm-1",
        date: "2026-09-18",
        location: "Lashio, Northern Shan State",
        headline: "Regime airstrike with 500lb bombs targets market square in captured city",
        description: "Junta Y-12 and FTC-2000 aircraft struck civilian infrastructure.",
        source: "MNDAA Information Department"
      }
    ]
  },
  {
    slug: "red-sea",
    name: "Red Sea & Bab el-Mandeb Standoff",
    region: "Middle East & Horn of Africa",
    severity: "CRITICAL",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "High Impact / High Likelihood",
    civilianDisplaced: "Maritime trade disrupted; 65% Suez diversion around Cape of Good Hope",
    combatIntensity: "HIGH",
    humanitarianAccess: "CONSTRAINED",
    ceasefireStatus: "Ansar Allah (Houthi) condition attacks on complete lifting of Gaza blockade",
    primaryActors: ["Ansar Allah (Houthis)", "US Central Command (Operation Prosperity Guardian)", "EUNAVFOR ASPIDES"],
    lastIncidentDate: "2026-09-18",
    summary: "Asymmetric anti-ship ballistic missile (ASBM), cruise missile, and unmanned surface vessel (USV) campaign targeting international commercial vessels and coalition naval escorts.",
    keyGeographicNodes: ["Bab el-Mandeb Strait", "Southern Red Sea", "Gulf of Aden", "Port of Hodeidah"],
    casualtyClaims: [
      {
        id: "centcom-red-sea",
        source: "US Central Command (CENTCOM) Briefings",
        category: "COMBINED",
        figureText: "115+ commercial vessels attacked; 4 sunk/abandoned; 9 mariners killed",
        minEstimate: 9,
        maxEstimate: 9,
        asOfDate: "2026-09-18",
        methodologyNote: "Naval operational log of kinetic maritime hits.",
        sourceUrl: "https://www.centcom.mil"
      }
    ],
    recentIncidents: [
      {
        id: "inc-rs-1",
        date: "2026-09-18",
        location: "70 NM Southwest of Hodeidah",
        headline: "USV strike damages Greek-flagged crude tanker MV Sounion salvage operation",
        description: "Tugboats engaged under defensive escort from French Navy destroyer.",
        source: "UKMTO Advisory 042/2026"
      }
    ]
  },
  {
    slug: "taiwan-strait",
    name: "Taiwan Strait Gray-Zone Flashpoint",
    region: "East Asia",
    severity: "HIGH",
    status: "HYBRID_STANDOFF",
    cfrRiskRating: "High Impact / Even Odds (CFR 2026 Tier 1)",
    civilianDisplaced: "None currently; systemic global semiconductor supply-chain risk",
    combatIntensity: "SUSTAINED",
    humanitarianAccess: "CONSTRAINED",
    ceasefireStatus: "Median Line effectively erased by continuous PLA maritime/air sorties",
    primaryActors: ["People's Liberation Army (PLA Eastern Theater Command)", "Republic of China Armed Forces (Taiwan MND)", "USINDOPACOM"],
    lastIncidentDate: "2026-09-19",
    summary: "Continuous Joint Sword encirclement exercises, continuous incursions into Taiwan's Air Defense Identification Zone (ADIZ), and coast guard quarantine drills around Kinmen and Matsu.",
    keyGeographicNodes: ["Taiwan Strait Median Line", "Southwestern ADIZ", "Bashi Channel", "Miyako Strait", "Kinmen Islands"],
    casualtyClaims: [
      {
        id: "taiwan-mnd-sorties",
        source: "Taiwan Ministry of National Defense (MND)",
        category: "COMBINED",
        figureText: "3,840 PLA aircraft sorties tracked in ADIZ YTD; 0 kinetic casualties",
        minEstimate: 0,
        maxEstimate: 0,
        asOfDate: "2026-09-19",
        methodologyNote: "Radar and visual tracking records published daily by MND.",
        sourceUrl: "https://www.mnd.gov.tw"
      }
    ],
    recentIncidents: [
      {
        id: "inc-tw-1",
        date: "2026-09-19",
        location: "Southwestern Air Defense Identification Zone",
        headline: "32 PLA aircraft and 8 PLAN vessels detected around Taiwan",
        description: "18 aircraft crossed median line into northern, southwestern and eastern airspace.",
        source: "Taiwan MND Daily Report"
      }
    ]
  },
  {
    slug: "korean-peninsula",
    name: "Korean Peninsula Standoff",
    region: "East Asia",
    severity: "ELEVATED",
    status: "HYBRID_STANDOFF",
    cfrRiskRating: "High Impact / Low Likelihood",
    civilianDisplaced: "None; active DMZ fortification and artillery zeroing",
    combatIntensity: "INTERMITTENT",
    humanitarianAccess: "BLOCKED",
    ceasefireStatus: "1953 Armistice in effect; North Korea declared South Korea 'hostile enemy state'",
    primaryActors: ["Korean People's Army (DPRK)", "ROK Armed Forces", "United States Forces Korea (USFK)"],
    lastIncidentDate: "2026-09-18",
    summary: "Rapid expansion of DPRK solid-fuel hypersonic glide and tactical nuclear delivery systems, paired with systematic demolition of inter-Korean cross-border roads and psychological balloon warfare.",
    keyGeographicNodes: ["Demilitarized Zone (DMZ)", "Northern Limit Line (NLL)", "Pyongyang Test Grounds", "Punggye-ri Site"],
    casualtyClaims: [
      {
        id: "jcs-rok-tests",
        source: "ROK Joint Chiefs of Staff (JCS)",
        category: "COMBINED",
        figureText: "38 ballistic/cruise missile launches conducted in 2026; 0 direct casualties",
        minEstimate: 0,
        maxEstimate: 0,
        asOfDate: "2026-09-18",
        methodologyNote: "Aegis and radar telemetry tracked by ROK/US joint missile defense.",
        sourceUrl: "https://www.jcs.mil.kr"
      }
    ],
    recentIncidents: [
      {
        id: "inc-kr-1",
        date: "2026-09-18",
        location: "Sea of Japan (East Sea)",
        headline: "DPRK test-fires multiple short-range ballistic missiles into eastern waters",
        description: "Missiles flew approximately 400 km in salvo firing drill.",
        source: "ROK JCS Operational Communique"
      }
    ]
  },
  {
    slug: "south-china-sea",
    name: "South China Sea Maritime Standoff",
    region: "Southeast Asia",
    severity: "HIGH",
    status: "HYBRID_STANDOFF",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "Disruption to artisanal fishing fleets and energy exploration blocks",
    combatIntensity: "SUSTAINED",
    humanitarianAccess: "CONSTRAINED",
    ceasefireStatus: "2016 PCA Arbitral Ruling rejected by PRC; bilateral provisional arrangement at Ayungin",
    primaryActors: ["China Coast Guard (CCG) & Maritime Militia", "Philippine Coast Guard (PCG) & AFP", "US Navy 7th Fleet"],
    lastIncidentDate: "2026-09-15",
    summary: "Repeated rammings, high-pressure water cannon attacks, and boarding actions targeting Philippine resupply vessels at Second Thomas Shoal (BRP Sierra Madre) and Sabina Shoal (Escoda).",
    keyGeographicNodes: ["Second Thomas Shoal", "Sabina Shoal", "Scarborough Shoal", "Thitu Island"],
    casualtyClaims: [
      {
        id: "pcg-scs-incidents",
        source: "Philippine National Task Force West Philippine Sea",
        category: "COMBINED",
        figureText: "18 Philippine naval personnel injured; 0 fatalities",
        minEstimate: 0,
        maxEstimate: 0,
        asOfDate: "2026-09-10",
        methodologyNote: "Injury logs documented during CCG boarding and water cannon strikes.",
        sourceUrl: "https://www.pna.gov.ph"
      }
    ],
    recentIncidents: [
      {
        id: "inc-scs-1",
        date: "2026-09-15",
        location: "Sabina Shoal (Escoda)",
        headline: "CCG Vessel 5205 intentionally rammed BRP Teresa Magbanua",
        description: "Structural hull damage sustained before Philippine cutter returned to port.",
        source: "Philippine Coast Guard"
      }
    ]
  },
  {
    slug: "somalia",
    name: "Somalia Counter-Insurgency",
    region: "Horn of Africa",
    severity: "HIGH",
    status: "ACTIVE_COMBAT",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "3.8 Million IDPs across central and southern Somalia",
    combatIntensity: "HIGH",
    humanitarianAccess: "SEVERELY_RESTRICTED",
    ceasefireStatus: "ATMIS transition to AUSSOM peacekeeping mission; intense offensive in Galmudug",
    primaryActors: ["Somali National Army (SNA)", "Al-Shabaab Militants", "ATMIS Peacekeepers", "US AFRICOM"],
    lastIncidentDate: "2026-09-17",
    summary: "Persistent complex suicide vehicle bombings (SVBIED) and infantry assaults by Al-Shabaab against military bases, hotels in Mogadishu, and rural district centers.",
    keyGeographicNodes: ["Mogadishu", "Kismayo", "Hiran Region", "Lower Shabelle"],
    casualtyClaims: [
      {
        id: "acled-somalia-toll",
        source: "ACLED Horn of Africa Desk",
        category: "COMBINED",
        figureText: "4,200+ conflict fatalities reported in 2026",
        minEstimate: 4200,
        maxEstimate: 4200,
        asOfDate: "2026-09-10",
        methodologyNote: "Event-based collation across south-central federal member states.",
        sourceUrl: "https://acleddata.com"
      }
    ],
    recentIncidents: [
      {
        id: "inc-so-1",
        date: "2026-09-17",
        location: "Afgoye District, Lower Shabelle",
        headline: "IED ambush on SNA convoy accompanied by AFRICOM advise mission",
        description: "Eight soldiers killed; AFRICOM reported no US casualties.",
        source: "SNA Military Command"
      }
    ]
  },
  {
    slug: "syria",
    name: "Syrian Fragmented Fronts",
    region: "Middle East",
    severity: "HIGH",
    status: "ATTRITION_WARFARE",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "7.2M IDPs + 5.0M Registered Refugees",
    combatIntensity: "SUSTAINED",
    humanitarianAccess: "SEVERELY_RESTRICTED",
    ceasefireStatus: "Astana and Idlib ceasefire lines frozen; frequent drone and artillery violations",
    primaryActors: ["Syrian Arab Army (SAA)", "Hayat Tahrir al-Sham (HTS)", "Syrian Democratic Forces (SDF)", "Turkish Armed Forces", "US CJTF-OIR"],
    lastIncidentDate: "2026-09-18",
    summary: "Fragmented combat zones across Greater Idlib, eastern Euphrates valley, and Deir ez-Zor. Frequent Israeli airstrikes targeting IRGC and Hezbollah transit depots around Damascus.",
    keyGeographicNodes: ["Idlib Pocket", "Deir ez-Zor", "Manbij", "Al-Tanf Garrison", "Damascus Airport Axis"],
    casualtyClaims: [
      {
        id: "sohr-syria-losses",
        source: "Syrian Observatory for Human Rights (SOHR)",
        category: "COMBINED",
        figureText: "Over 507,000 documentable deaths since 2011; 3,890 recorded in 2026",
        minEstimate: 507000,
        maxEstimate: 617900,
        asOfDate: "2026-09-12",
        methodologyNote: "Includes documented military combatants, dissidents, and civilians.",
        sourceUrl: "https://www.syriahr.com"
      }
    ],
    recentIncidents: [
      {
        id: "inc-syr-1",
        date: "2026-09-18",
        location: "Masyaf, Hama Governorate",
        headline: "Aviation and commando raid on Scientific Studies and Research Center (SSRC)",
        description: "Strikes destroyed underground missile manufacturing and storage complex.",
        source: "SOHR Field Monitor"
      }
    ]
  },
  {
    slug: "colombia",
    name: "Colombia Armed Non-State Conflict",
    region: "South America",
    severity: "ELEVATED",
    status: "UNGOVERNED_VIOLENCE",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "5.1 Million Internally Displaced registered",
    combatIntensity: "SUSTAINED",
    humanitarianAccess: "CONSTRAINED",
    ceasefireStatus: "Total Peace (Paz Total) talks with ELN suspended after car bomb attack",
    primaryActors: ["Ejército de Liberación Nacional (ELN)", "Estado Mayor Central (EMC - Dissident FARC)", "Clan del Golfo / AGC", "Fuerzas Militares de Colombia"],
    lastIncidentDate: "2026-09-17",
    summary: "Clashes over cocaine trafficking corridors, illicit gold mining, and territorial hegemony in Cauca, Arauca, and Catatumbo. Suspension of bilateral ceasefire with ELN.",
    keyGeographicNodes: ["Cauca", "Catatumbo (Norte de Santander)", "Arauca", "Nariño Pacific Corridor"],
    casualtyClaims: [
      {
        id: "indepaz-colombia",
        source: "INDEPAZ Human Rights Observatory",
        category: "COMBINED",
        figureText: "124 social leaders assassinated in 2026; 48 massacres recorded",
        minEstimate: 172,
        maxEstimate: 210,
        asOfDate: "2026-09-15",
        methodologyNote: "Focus on community leaders, indigenous authorities, and signatory peacekeepers.",
        sourceUrl: "https://indepaz.org.co"
      }
    ],
    recentIncidents: [
      {
        id: "inc-co-1",
        date: "2026-09-17",
        location: "Puerto Jordán, Arauca",
        headline: "ELN improvised explosive cylinder truck bomb targets 8th Army Division base",
        description: "Three soldiers killed, 25 wounded; Government froze peace dialog.",
        source: "Colombian Defense Ministry"
      }
    ]
  },
  {
    slug: "haiti",
    name: "Haiti Gang Dominance Crisis",
    region: "Caribbean",
    severity: "HIGH",
    status: "UNGOVERNED_VIOLENCE",
    cfrRiskRating: "Moderate Impact / High Likelihood",
    civilianDisplaced: "578,000 IDPs (over half are children)",
    combatIntensity: "HIGH",
    humanitarianAccess: "BLOCKED",
    ceasefireStatus: "No ceasefire; Multinational Security Support (MSS) Kenyan deployment active",
    primaryActors: ["Viv Ansanm Gang Coalition", "Haitian National Police (PNH)", "Multinational Security Support (MSS - Kenya led)"],
    lastIncidentDate: "2026-09-16",
    summary: "Viv Ansanm gang confederation controls over 85% of Port-au-Prince. Regular attacks on hospitals, police stations, and key transport routes connecting the capital to northern departments.",
    keyGeographicNodes: ["Port-au-Prince Center", "Carrefour", "Tabarre", "Toussaint Louverture Airport Corridor"],
    casualtyClaims: [
      {
        id: "un-binuh-haiti",
        source: "UN Integrated Office in Haiti (BINUH)",
        category: "COMBINED",
        figureText: "3,889 people killed or injured by gang violence in 2026 alone",
        minEstimate: 3889,
        maxEstimate: 3889,
        asOfDate: "2026-09-01",
        methodologyNote: "Verified civilian deaths, lynchings, and police casualties in Port-au-Prince and Artibonite.",
        sourceUrl: "https://binuh.unmissions.org"
      }
    ],
    recentIncidents: [
      {
        id: "inc-ht-1",
        date: "2026-09-16",
        location: "Gressier, Port-au-Prince Outskirts",
        headline: "Joint PNH-MSS patrol ambushed with heavy automatic rifle fire",
        description: "Armored personnel carriers returned fire and cleared road barricade.",
        source: "PNH Press Release"
      }
    ]
  }
];

export function getTheaterBySlug(slug: string): Theater | undefined {
  return THEATERS.find(t => t.slug === slug);
}
