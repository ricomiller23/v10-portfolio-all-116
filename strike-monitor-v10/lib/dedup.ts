import { StrikeEvent, Severity } from "./types";

const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "in", "on", "at", "to", "for", "with", "by", "from",
  "after", "over", "into", "of", "is", "are", "was", "were", "been", "struck", "attacked"
]);

function tokenize(str: string): Set<string> {
  const clean = str
    .toLowerCase()
    .replace(/[-—–]/g, " ")
    .replace(/[^a-z0-9\s]/g, "");
  const words = clean.split(/\s+/).filter(w => w.length > 2 && !STOPWORDS.has(w));
  return new Set(words);
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

const SEVERITY_ORDER: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
  info: 0
};

export function deduplicateEvents(existing: StrikeEvent[], incoming: StrikeEvent[]): StrikeEvent[] {
  const result = [...existing];

  for (const item of incoming) {
    let merged = false;
    const itemTokens = tokenize(item.title);

    for (let i = 0; i < result.length; i++) {
      const prev = result[i];

      // CRITICAL RULE: Never merge across different actors (Ukrainian strike vs Russian strike)
      if (prev.actor !== item.actor) {
        continue;
      }

      // Time proximity check: within 36 hours
      const timeDiffHours = Math.abs(
        (new Date(prev.published_at).getTime() - new Date(item.published_at).getTime()) / (1000 * 60 * 60)
      );
      if (timeDiffHours > 36) {
        continue;
      }

      // Facility identity merge
      const sameFacility =
        prev.facility_name &&
        item.facility_name &&
        prev.facility_name.toLowerCase() === item.facility_name.toLowerCase();

      // Title Jaccard
      const prevTokens = tokenize(prev.title);
      const similarity = jaccard(prevTokens, itemTokens);

      const shouldMerge =
        sameFacility ||
        similarity >= 0.62 ||
        (similarity >= 0.42 && prev.event_type === item.event_type && prev.oblast_slug === item.oblast_slug);

      if (shouldMerge) {
        // Merge sources
        const sourceMap = new Map<string, typeof prev.sources[0]>();
        prev.sources.forEach(s => sourceMap.set(s.name, s));
        item.sources.forEach(s => sourceMap.set(s.name, s));
        const mergedSources = Array.from(sourceMap.values());

        // Max severity
        const maxSev = SEVERITY_ORDER[item.severity] > SEVERITY_ORDER[prev.severity] ? item.severity : prev.severity;

        result[i] = {
          ...prev,
          source_count: mergedSources.length,
          sources: mergedSources,
          severity: maxSev,
          last_updated_at: new Date().toISOString(),
          // Elevate verification if independent wire added
          verification:
            mergedSources.some(s => s.party === "independent_media")
              ? "confirmed"
              : prev.verification
        };
        merged = true;
        break;
      }
    }

    if (!merged) {
      result.unshift(item);
    }
  }

  // Ensure newest first
  result.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
  return result;
}
