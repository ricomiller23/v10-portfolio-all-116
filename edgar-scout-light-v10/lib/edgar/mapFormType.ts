/**
 * Maps SEC filing type strings from the RSS feed to Prisma FormType enum values.
 * Centralizes the mapping logic previously duplicated in ingestion.ts and functions.ts.
 */
export function mapFormType(filingType: string): string {
  if (filingType === "3") return "F3";
  if (filingType === "3/A") return "F3A";
  if (filingType === "4") return "F4";
  if (filingType === "4/A") return "F4A";
  if (filingType === "5") return "F5";
  if (filingType === "S-1") return "S1";
  if (filingType === "S-1/A") return "S1A";
  if (filingType === "144") return "F144";
  if (filingType === "8-K") return "F8K";
  if (filingType === "DEF 14A") return "DEF14A";
  if (filingType === "1-U") return "F1U";
  if (filingType.startsWith("SC 13D")) return "SC13D";
  if (filingType.startsWith("SC 13G")) return "SC13G";
  return "OTHER";
}
