/**
 * Active Frontline Combat Sectors & Tactical Control Polygons
 */

export const FRONTLINE_SECTORS = [
  {
    id: "sector-pokrovsk",
    name: "Pokrovsk Operational Sector",
    lat: 48.28,
    lon: 37.18,
    intensity: "HIGH / CRITICAL",
    status: "Active Russian Offensive Axis",
    description: "Intense infantry and FPV drone battles near Hrodivka and Novohrodivka. Ukrainian 47th Brigade holding defensive line.",
    color: "#ff0000",
    polygon: [
      [48.35, 37.05],
      [48.38, 37.30],
      [48.20, 37.40],
      [48.15, 37.10]
    ]
  },
  {
    id: "sector-chasivyar",
    name: "Chasiv Yar / Bakhmut Sector",
    lat: 48.59,
    lon: 37.86,
    intensity: "HIGH",
    status: "Canal Line Urban Combat",
    description: "Fighting along the Siverskyi Donets - Donbas Canal. Heavy glide-bombing by Russian Su-34s.",
    color: "#ff3333",
    polygon: [
      [48.65, 37.80],
      [48.62, 38.00],
      [48.50, 37.95],
      [48.52, 37.75]
    ]
  },
  {
    id: "sector-kupyansk",
    name: "Kupyansk - Lyman Axis",
    lat: 49.63,
    lon: 37.62,
    intensity: "MEDIUM-HIGH",
    status: "Oskil River Defensive Line",
    description: "Russian probing attacks toward Synkivka and Pishchane; Ukrainian artillery counters.",
    color: "#ff5555",
    polygon: [
      [49.75, 37.50],
      [49.70, 37.80],
      [49.50, 37.75],
      [49.55, 37.45]
    ]
  },
  {
    id: "sector-kursk",
    name: "Kursk Operational Zone",
    lat: 51.19,
    lon: 35.15,
    intensity: "HIGH / DYNAMIC",
    status: "Ukrainian Salient & Counter-Offensive",
    description: "Ukrainian maneuver forces holding Sudzha sector with mobile air defense and FPV strike teams.",
    color: "#ff2a2a",
    polygon: [
      [51.35, 35.00],
      [51.30, 35.40],
      [51.05, 35.35],
      [51.10, 34.90]
    ]
  },
  {
    id: "sector-kherson",
    name: "Kherson & Dnipro Islands",
    lat: 46.63,
    lon: 32.61,
    intensity: "MEDIUM",
    status: "Artillery & Recon Duel",
    description: "Dnipro river delta island skirmishes and counter-battery fire between Ukrainian 35th Marine Brigade and Russian coastal defense.",
    color: "#ff7777",
    polygon: [
      [46.75, 32.40],
      [46.70, 32.85],
      [46.50, 32.80],
      [46.55, 32.35]
    ]
  }
];
