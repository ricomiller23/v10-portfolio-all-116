import { describe, it, expect } from 'vitest';
import { Observation } from '../lib/types';
import { deduplicateObservations } from '../lib/vintage';

describe('Deduplication & Disagreement Preservation Suite', () => {
  it('merges citations when reports for the same observation arrive from multiple outlets', () => {
    const raw: Observation[] = [
      {
        id: 'obs-1',
        indicator_slug: 'us_cpi_yoy',
        country_iso: 'USA',
        period_start: '2026-08-01',
        period_end: '2026-08-31',
        period_label: 'Aug 2026',
        frequency: 'monthly',
        value: 2.9,
        unit: '%',
        seasonal_adj: true,
        vintage: '2026-09-13',
        revision_of: null,
        is_preliminary: false,
        is_forecast: false,
        release_time: '2026-09-13T12:30:00Z',
        source_id: 'bls',
        source_url: 'https://www.bls.gov/cpi',
        fetched_at: '2026-09-13T12:30:00Z',
        consensus: 2.7,
        consensus_source: 'Consensus',
        prior: 2.8,
        surprise: 0.2,
        surprise_direction: 'above',
        citations: ['https://www.bls.gov/cpi'],
      },
      {
        id: 'obs-2',
        indicator_slug: 'us_cpi_yoy',
        country_iso: 'USA',
        period_start: '2026-08-01',
        period_end: '2026-08-31',
        period_label: 'Aug 2026',
        frequency: 'monthly',
        value: 2.9,
        unit: '%',
        seasonal_adj: true,
        vintage: '2026-09-13',
        revision_of: null,
        is_preliminary: false,
        is_forecast: false,
        release_time: '2026-09-13T12:30:00Z',
        source_id: 'reuters',
        source_url: 'https://www.reuters.com/markets/cpi-aug-2026',
        fetched_at: '2026-09-13T12:31:00Z',
        consensus: 2.7,
        consensus_source: 'Consensus',
        prior: 2.8,
        surprise: 0.2,
        surprise_direction: 'above',
        citations: ['https://www.reuters.com/markets/cpi-aug-2026'],
      },
    ];

    const deduped = deduplicateObservations(raw);
    expect(deduped.length).toBe(1);
    expect(deduped[0].value).toBe(2.9);
    expect(deduped[0].citations?.length).toBe(2);
    expect(deduped[0].citations).toContain('https://www.bls.gov/cpi');
    expect(deduped[0].citations).toContain('https://www.reuters.com/markets/cpi-aug-2026');
  });

  it('NEVER averages conflicting values across sources: marks contested_value and preserves both', () => {
    const conflicting: Observation[] = [
      {
        id: 'obs-agency-a',
        indicator_slug: 'cn_gdp_yoy',
        country_iso: 'CHN',
        period_start: '2026-04-01',
        period_end: '2026-06-30',
        period_label: 'Q2 2026',
        frequency: 'quarterly',
        value: 4.7,
        unit: '%',
        seasonal_adj: false,
        vintage: '2026-07-15',
        revision_of: null,
        is_preliminary: false,
        is_forecast: false,
        release_time: '2026-07-15T02:00:00Z',
        source_id: 'nbs',
        source_url: 'http://www.stats.gov.cn',
        fetched_at: '2026-07-15T02:00:00Z',
        consensus: 4.5,
        consensus_source: null,
        prior: 5.3,
        surprise: 0.2,
        surprise_direction: 'above',
        citations: ['http://www.stats.gov.cn'],
      },
      {
        id: 'obs-agency-b',
        indicator_slug: 'cn_gdp_yoy',
        country_iso: 'CHN',
        period_start: '2026-04-01',
        period_end: '2026-06-30',
        period_label: 'Q2 2026',
        frequency: 'quarterly',
        value: 4.5, // Conflicting value
        unit: '%',
        seasonal_adj: false,
        vintage: '2026-07-15',
        revision_of: null,
        is_preliminary: false,
        is_forecast: false,
        release_time: '2026-07-15T02:00:00Z',
        source_id: 'caixin',
        source_url: 'https://www.caixinglobal.com',
        fetched_at: '2026-07-15T02:05:00Z',
        consensus: 4.5,
        consensus_source: null,
        prior: 5.3,
        surprise: 0.0,
        surprise_direction: 'in_line',
        citations: ['https://www.caixinglobal.com'],
      },
    ];

    const deduped = deduplicateObservations(conflicting);

    // CRITICAL: We do not average 4.7 and 4.5 to 4.6!
    expect(deduped.some((o) => o.value === 4.6)).toBe(false);

    // Both observations are retained and flagged
    expect(deduped.length).toBe(2);
    expect(deduped[0].is_contested).toBe(true);
    expect(deduped[1].is_contested).toBe(true);
  });
});
