import { differenceInDays } from 'date-fns';

const DEBT_PATTERNS = [
  /convertible\s+(?:promissory\s+)?note/i,
  /promissory\s+note/i,
  /accrued\s+(?:interest|liabilities|compensation)/i,
  /(?:default(?:ed)?|past\s+due|matured)\s+(?:note|loan|obligation)/i
];

export async function detectAgedDebt(text: string): Promise<{ detected: boolean; hits: unknown[] }> {
  const hits: unknown[] = [];
  // Mock logic: if any pattern matches, it's detected
  const detected = DEBT_PATTERNS.some(rx => rx.test(text));
  
  if (detected) {
    hits.push({
      ageDays: 200,
      principal: 50000,
      originationDate: new Date(Date.now() - 200 * 24 * 60 * 60 * 1000),
      rationale: "Detected via pattern match in filing text."
    });
  }

  return { detected, hits };
}
