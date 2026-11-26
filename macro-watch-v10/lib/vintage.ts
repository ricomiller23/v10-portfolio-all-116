import { Observation } from './types';

export interface VintageLadderItem {
  period_label: string;
  vintages: Observation[];
}

/**
 * Builds a chronological ladder of vintages grouped by period_label.
 */
export function buildVintageLadder(observations: Observation[]): VintageLadderItem[] {
  const groups: Record<string, Observation[]> = {};

  for (const obs of observations) {
    if (!groups[obs.period_label]) {
      groups[obs.period_label] = [];
    }
    groups[obs.period_label].push(obs);
  }

  return Object.keys(groups).map((label) => {
    const sorted = [...groups[label]].sort(
      (a, b) => new Date(a.vintage).getTime() - new Date(b.vintage).getTime()
    );
    return {
      period_label: label,
      vintages: sorted,
    };
  });
}

/**
 * Registers an observation into an existing pool.
 * Guaranteed Invariant: Never mutates existing rows. If a revised print arrives,
 * it inserts a new row linked via `revision_of` to the prior vintage.
 */
export function registerObservation(
  existingPool: Observation[],
  newObs: Observation
): Observation[] {
  // Check for prior vintage of the same indicator & period
  const prior = existingPool
    .filter(
      (o) =>
        o.indicator_slug === newObs.indicator_slug &&
        o.country_iso === newObs.country_iso &&
        o.period_start === newObs.period_start
    )
    .sort((a, b) => new Date(b.vintage).getTime() - new Date(a.vintage).getTime())[0];

  const recordToAdd = {
    ...newObs,
    revision_of: prior ? prior.id : newObs.revision_of,
  };

  return [...existingPool, recordToAdd];
}

/**
 * Deduplicates observations:
 * 1. Merges citations for identical data prints from multiple sources into a single row.
 * 2. If sources disagree on the value for the same vintage/period, NEVER average them:
 *    flag both as `is_contested = true` and preserve both distinct records.
 */
export function deduplicateObservations(observations: Observation[]): Observation[] {
  const result: Observation[] = [];

  for (const item of observations) {
    const existingIndex = result.findIndex(
      (r) =>
        r.indicator_slug === item.indicator_slug &&
        r.country_iso === item.country_iso &&
        r.period_start === item.period_start &&
        r.vintage === item.vintage
    );

    if (existingIndex === -1) {
      result.push({ ...item, citations: item.citations || [item.source_url] });
    } else {
      const existing = result[existingIndex];
      if (existing.value === item.value) {
        // Values match: merge citation URLs
        const mergedCitations = Array.from(
          new Set([...(existing.citations || []), ...(item.citations || [item.source_url])])
        );
        result[existingIndex] = {
          ...existing,
          citations: mergedCitations,
        };
      } else {
        // Disagreement: NEVER average! Keep both, mark both as contested
        result[existingIndex] = {
          ...existing,
          is_contested: true,
        };
        result.push({
          ...item,
          is_contested: true,
          citations: item.citations || [item.source_url],
        });
      }
    }
  }

  return result;
}
