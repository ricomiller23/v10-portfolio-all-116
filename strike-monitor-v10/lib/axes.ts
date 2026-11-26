import { AxisItem } from "./types";

export const AXES_REGISTRY: AxisItem[] = [
  {
    slug: "pokrovsk",
    name_en: "Pokrovsk Direction",
    objective: "Russian drive toward critical highway T0504 and logistics hub",
    assessed_controller: "Contested / Heavy Russian infantry pressure",
    recent_activity: "Up to 58 assaults per day reported by General Staff; urban fighting on outskirts of Myrnohrad, Selydove, and Hrodivka flanks.",
    confirmed_changes: "Marginal Russian tactical gains in open fields east of Novohrodivka.",
    claimed_unconfirmed: "Russian milbloggers claim encirclement of Ukrainian pocket near Hirnyk; ISW has not observed visual evidence.",
    tempo_current: 58,
    tempo_prior: 44,
    change_30d: "Highest intensity front-wide (+31% tempo)",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "kurakhove",
    name_en: "Kurakhove / Vuhledar",
    objective: "Russian pincer movement against Kurakhove reservoir and logistical roads",
    assessed_controller: "Contested / Heavy glide bomb bombardment",
    recent_activity: "Russian assault columns attacking toward Maksymilyanivka, Hostre, and Vodyane flanks (48 clashes recorded).",
    confirmed_changes: "Russian advances recorded in southern fields near Vodyane.",
    claimed_unconfirmed: "Claimed fire control over Pokrovsk-Kurakhove supply road.",
    tempo_current: 48,
    tempo_prior: 36,
    change_30d: "Sharp escalation (+33% tempo)",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "toretsk",
    name_en: "Toretsk Direction",
    objective: "Russian penetration into Toretsk urban area to threaten Kostiantynivka flank",
    assessed_controller: "Intense street-to-street urban combat",
    recent_activity: "Russian assault groups using glide bombs (KABs) and subterranean shafts to advance into Pivnichne and central districts (34 assaults).",
    confirmed_changes: "Ukrainian 12th Azov Brigade counter-attacked and restored positions in Niu-York / Nelipivka.",
    claimed_unconfirmed: "Russian state media claims full capture of Toretsk central administration; false, active fighting continues.",
    tempo_current: 34,
    tempo_prior: 31,
    change_30d: "Persistent street-to-street engagement",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "kupiansk",
    name_en: "Kupiansk / Oskil River",
    objective: "Russian push to reach the east bank of Oskil River and sever Kupiansk-Vuzlovyi",
    assessed_controller: "Contested / Ukrainian mechanized defense",
    recent_activity: "Russian motorized rifle units attacking toward Pishchane, Hlushkivka, and Synkivka (28 assaults).",
    confirmed_changes: "Confirmed Ukrainian counter-attacks stabilized northern sector near Synkivka.",
    claimed_unconfirmed: "Russian MoD claimed crossing of Oskil near Kruhlyakivka; refuted by geolocated FPV strikes.",
    tempo_current: 28,
    tempo_prior: 22,
    change_30d: "Elevated river crossing attempts",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "chasiv-yar",
    name_en: "Chasiv Yar / Siverskyi Donets Canal",
    objective: "Russian crossing of the canal to seize the dominant heights overlooking Kramatorsk",
    assessed_controller: "Canal line largely holding",
    recent_activity: "Russian micro-groups infiltrating Zhovtnevyi district with smoke concealment (24 assaults).",
    confirmed_changes: "Ukrainian forces repelled mechanised assault of 14 armored vehicles.",
    claimed_unconfirmed: "Milbloggers claimed breakthrough into refractory plant; no footage confirms.",
    tempo_current: 24,
    tempo_prior: 18,
    change_30d: "Steady attrition on heights",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "kharkiv-vovchansk",
    name_en: "Northern Kharkiv (Vovchansk / Lyptsi)",
    objective: "Russian attempt to create a buffer zone and pin Ukrainian reserves",
    assessed_controller: "Static / Ukrainian counter-attacks",
    recent_activity: "Russian units besieged in Vovchansk aggregate plant; artillery duels across Vovcha river (22 assaults).",
    confirmed_changes: "Ukrainian forces advanced 200m in forest belt near Hlyboke.",
    claimed_unconfirmed: "Russian claim of capturing Shevchenkove; refuted with geolocated footage.",
    tempo_current: 22,
    tempo_prior: 12,
    change_30d: "High glide bomb and drone intensity",
    last_updated_at: new Date().toISOString()
  },
  {
    slug: "zaporizhzhia-orikhiv",
    name_en: "Orikhiv / Robotyne",
    objective: "Russian attempt to eliminate the 2023 counter-offensive salient",
    assessed_controller: "Mostly static / Drone attrition",
    recent_activity: "Small squad assaults on dirt bikes and ATVs repelled by Ukrainian cluster munitions (16 clashes).",
    confirmed_changes: "No confirmed changes in territorial control over past 14 days.",
    claimed_unconfirmed: "Russian milbloggers claim Robotyne fully cleared; grey zone persists.",
    tempo_current: 16,
    tempo_prior: 8,
    change_30d: "Gradual pressure along southern front",
    last_updated_at: new Date().toISOString()
  }
];

export function getFrontlineSummary() {
  const total = AXES_REGISTRY.reduce((acc, a) => acc + (a.tempo_current || 0), 0);
  const pokrovsk = AXES_REGISTRY.find(a => a.slug === "pokrovsk");
  return {
    total_assaults_24h: total, // 230 combat clashes
    main_axis_label: "Pokrovsk main",
    main_axis_count: pokrovsk ? pokrovsk.tempo_current : 58,
    secondary_axis_label: "Kurakhove",
    secondary_axis_count: 48,
    axes_count: AXES_REGISTRY.length
  };
}
