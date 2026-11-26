export interface RegionInfo {
  slug: string;
  name_en: string;
  country: "ukraine" | "russia" | "occupied";
  lat: number;
  lon: number;
  keywords: string[];
}

export const REGIONS: RegionInfo[] = [
  // Ukraine
  { slug: "kyiv", name_en: "Kyiv City & Oblast", country: "ukraine", lat: 50.4501, lon: 30.5234, keywords: ["kyiv", "kiev", "bucha", "boryspil", "bilatserkva"] },
  { slug: "odesa", name_en: "Odesa Oblast", country: "ukraine", lat: 46.4825, lon: 30.7233, keywords: ["odesa", "odessa", "chornomorsk", "izmail", "reni", "danube"] },
  { slug: "kharkiv", name_en: "Kharkiv Oblast", country: "ukraine", lat: 49.9935, lon: 36.2304, keywords: ["kharkiv", "kharkov", "chuhuiv", "izium", "shevchenkove", "vovchansk", "kupyansk"] },
  { slug: "dnipropetrovsk", name_en: "Dnipropetrovsk Oblast", country: "ukraine", lat: 48.4647, lon: 35.0462, keywords: ["dnipro", "kryvyi rih", "nikopol", "pavlohrad", "kamianske"] },
  { slug: "zaporizhzhia", name_en: "Zaporizhzhia Oblast", country: "ukraine", lat: 47.8388, lon: 35.1396, keywords: ["zaporizhzhia", "zaporozhye", "orikhiv", "enerhodar"] },
  { slug: "mykolaiv", name_en: "Mykolaiv Oblast", country: "ukraine", lat: 46.9750, lon: 31.9946, keywords: ["mykolaiv", "nikolayev", "ochakiv"] },
  { slug: "lviv", name_en: "Lviv Oblast", country: "ukraine", lat: 49.8397, lon: 24.0297, keywords: ["lviv", "stryi", "yavoriv", "chervonohrad"] },
  { slug: "sumy", name_en: "Sumy Oblast", country: "ukraine", lat: 50.9077, lon: 34.7981, keywords: ["sumy", "konotop", "shostka", "okhtyrka"] },
  { slug: "vinnytsia", name_en: "Vinnytsia Oblast", country: "ukraine", lat: 49.2331, lon: 28.4682, keywords: ["vinnytsia", "ladyzhyn"] },
  { slug: "poltava", name_en: "Poltava Oblast", country: "ukraine", lat: 49.5883, lon: 34.5514, keywords: ["poltava", "kremenchuk", "myrhorod"] },
  { slug: "khmelnytskyi", name_en: "Khmelnytskyi Oblast", country: "ukraine", lat: 49.4230, lon: 26.9871, keywords: ["khmelnytskyi", "starokostiantyniv"] },
  { slug: "chernihiv", name_en: "Chernihiv Oblast", country: "ukraine", lat: 51.4982, lon: 31.2893, keywords: ["chernihiv", "nizhyn"] },
  { slug: "cherkasy", name_en: "Cherkasy Oblast", country: "ukraine", lat: 49.4444, lon: 32.0598, keywords: ["cherkasy", "uman", "smila"] },
  { slug: "zhytomyr", name_en: "Zhytomyr Oblast", country: "ukraine", lat: 50.2547, lon: 28.6587, keywords: ["zhytomyr", "berdychiv"] },
  { slug: "rivne", name_en: "Rivne Oblast", country: "ukraine", lat: 50.6199, lon: 26.2516, keywords: ["rivne", "varash"] },
  { slug: "ternopil", name_en: "Ternopil Oblast", country: "ukraine", lat: 49.5535, lon: 25.5948, keywords: ["ternopil"] },
  { slug: "ivano-frankivsk", name_en: "Ivano-Frankivsk Oblast", country: "ukraine", lat: 48.9226, lon: 24.7111, keywords: ["ivano-frankivsk", "burshtyn", "kalush"] },
  { slug: "volyn", name_en: "Volyn Oblast", country: "ukraine", lat: 50.7472, lon: 25.3254, keywords: ["lutsk", "volyn", "kovel"] },
  { slug: "zakarpattia", name_en: "Zakarpattia Oblast", country: "ukraine", lat: 48.6208, lon: 22.2879, keywords: ["uzhhorod", "mukachevo"] },
  { slug: "kirovohrad", name_en: "Kirovohrad Oblast", country: "ukraine", lat: 48.5079, lon: 32.2623, keywords: ["kropyvnytskyi", "oleksandriia"] },
  { slug: "crimea", name_en: "Occupied Crimea", country: "occupied", lat: 45.3453, lon: 34.4997, keywords: ["crimea", "sevastopol", "saky", "belbek", "feodosia", "kerch", "dzhankoi"] },
  { slug: "donetsk", name_en: "Donetsk Oblast", country: "ukraine", lat: 48.0159, lon: 37.8028, keywords: ["donetsk", "pokrovsk", "toretsk", "chasiv yar", "kramatorsk", "sloviansk", "kurakhove", "mariupol", "bakhmut"] },
  { slug: "luhansk", name_en: "Luhansk Oblast", country: "ukraine", lat: 48.5740, lon: 39.3078, keywords: ["luhansk", "severodonetsk", "lysychansk"] },
  { slug: "kherson", name_en: "Kherson Oblast", country: "ukraine", lat: 46.6354, lon: 32.6169, keywords: ["kherson", "kakhovka", "antolivka"] },

  // Russia
  { slug: "belgorod", name_en: "Belgorod Oblast", country: "russia", lat: 50.5997, lon: 36.5983, keywords: ["belgorod", "shebekino", "valuyki"] },
  { slug: "kursk", name_en: "Kursk Oblast", country: "russia", lat: 51.7304, lon: 36.1927, keywords: ["kursk", "sudzha", "kurchatov", "korenevo"] },
  { slug: "bryansk", name_en: "Bryansk Oblast", country: "russia", lat: 53.2521, lon: 34.3717, keywords: ["bryansk", "klimovo", "kлинцы"] },
  { slug: "rostov", name_en: "Rostov Oblast", country: "russia", lat: 47.2357, lon: 39.7015, keywords: ["rostov", "taganrog", "novoshakhtinsk", "morozovsk", "millerovo"] },
  { slug: "krasnodar", name_en: "Krasnodar Krai", country: "russia", lat: 45.0355, lon: 38.9753, keywords: ["krasnodar", "sochi", "tuapse", "novorossiysk", "slavyansk", "ilsky", "afipsky"] },
  { slug: "samara", name_en: "Samara Oblast", country: "russia", lat: 53.2415, lon: 50.2212, keywords: ["samara", "syzran", "novokuibyshevsk", "kuibyshev"] },
  { slug: "ryazan", name_en: "Ryazan Oblast", country: "russia", lat: 54.6269, lon: 39.6916, keywords: ["ryazan"] },
  { slug: "volgograd", name_en: "Volgograd Oblast", country: "russia", lat: 48.7080, lon: 44.5133, keywords: ["volgograd", "kotluban", "marinivka"] },
  { slug: "voronezh", name_en: "Voronezh Oblast", country: "russia", lat: 51.6720, lon: 39.1843, keywords: ["voronezh", "ostrogozhsk", "povorino"] },
  { slug: "saratov", name_en: "Saratov Oblast", country: "russia", lat: 51.5406, lon: 46.0086, keywords: ["saratov", "engels"] },
  { slug: "moscow_reg", name_en: "Moscow Region", country: "russia", lat: 55.7558, lon: 37.6173, keywords: ["moscow", "podolsk", "zhukovsky", "kashira", "domodedovo"] },
  { slug: "leningrad", name_en: "Leningrad Oblast", country: "russia", lat: 59.9311, lon: 30.3609, keywords: ["leningrad", "st. petersburg", "ust-luga", "kirishi"] },
  { slug: "tatarstan", name_en: "Tatarstan", country: "russia", lat: 55.8304, lon: 49.0661, keywords: ["tatarstan", "elabuga", "alabuha", "nizhnekamsk"] }
];

export function resolveRegion(text: string): RegionInfo | null {
  const lower = text.toLowerCase();
  for (const r of REGIONS) {
    if (r.keywords.some(k => lower.includes(k))) return r;
  }
  return null;
}
