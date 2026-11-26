import { PathogenProfile } from "./definitions";

export const PATHOGEN_REGISTRY: Record<string, PathogenProfile> = {
  "bundibugyo-virus": {
    id: "bundibugyo-virus",
    commonName: "Bundibugyo virus disease",
    species: "Bundibugyo virus",
    genus: "Orthoebolavirus",
    family: "Filoviridae",
    transmission: ["Direct contact with body fluids", "Contact with contaminated surfaces", "Bushmeat exposure"],
    incubationNote: "2 to 21 days (mean 8-10 days). Distinguished genetically from Zaire ebolavirus.",
    sourceUrl: "https://www.who.int/emergencies/disease-outbreak-news",
  },
  "mpox-clade-1b": {
    id: "mpox-clade-1b",
    commonName: "Mpox (Clade Ib)",
    species: "Monkeypox virus",
    genus: "Orthopoxvirus",
    family: "Poxviridae",
    transmission: ["Close physical contact", "Intimate contact", "Respiratory droplets in close proximity"],
    incubationNote: "5 to 21 days. Clade Ib shows sustained human-to-human transmission in Central/East Africa.",
    sourceUrl: "https://www.who.int/emergencies/situations/mpox-outbreak",
  },
  "vibrio-cholerae": {
    id: "vibrio-cholerae",
    commonName: "Cholera",
    species: "Vibrio cholerae",
    genus: "Vibrio",
    family: "Vibrionaceae",
    transmission: ["Ingestion of food or water contaminated with Vibrio cholerae O1/O139"],
    incubationNote: "2 hours to 5 days. High case loads during water infrastructure failure and displacement.",
    sourceUrl: "https://who-global-cholera-and-awd-dashboard-1-who.hub.arcgis.com/",
  },
  "measles-virus": {
    id: "measles-virus",
    commonName: "Measles",
    species: "Measles morbillivirus",
    genus: "Morbillivirus",
    family: "Paramyxoviridae",
    transmission: ["Airborne transmission via respiratory aerosols", "Direct contact with nasal secretions"],
    incubationNote: "10 to 14 days from exposure to rash onset. R0 estimated at 12-18 in non-immune populations.",
    sourceUrl: "https://www.cdc.gov/measles/data-research/index.html",
  },
};

export function resolvePathogenSpecies(query: string): PathogenProfile {
  const norm = query.toLowerCase();
  if (norm.includes("bundibugyo")) return PATHOGEN_REGISTRY["bundibugyo-virus"];
  if (norm.includes("mpox") || norm.includes("monkeypox")) return PATHOGEN_REGISTRY["mpox-clade-1b"];
  if (norm.includes("cholera")) return PATHOGEN_REGISTRY["vibrio-cholerae"];
  if (norm.includes("measles")) return PATHOGEN_REGISTRY["measles-virus"];
  
  return {
    id: "unclassified",
    commonName: query,
    species: `${query} (Unclassified Species)`,
    genus: "Unspecified",
    family: "Unspecified",
    transmission: ["Contact"],
    incubationNote: "Under taxonomic verification",
    sourceUrl: "https://www.who.int/emergencies",
  };
}
