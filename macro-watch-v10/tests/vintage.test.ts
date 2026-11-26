import { describe, it, expect } from 'vitest';
import { Observation } from '../lib/types';
import { registerObservation, buildVintageLadder } from '../lib/vintage';

describe('Vintage Discipline & Immutability Suite', () => {
  it('never mutates existing vintage rows upon revision ingest', () => {
    const existing: Observation[] = [
      {
        id: 'obs-aug-v1',
        indicator_slug: 'us_cpi_yoy',
        country_iso: 'USA',
        period_start: '2026-08-01',
        period_end: '2026-08-31',
        period_label: 'Aug 2026',
        frequency: 'monthly',
        value: 2.8,
        unit: '%',
        seasonal_adj: true,
        vintage: '2026-09-13',
        revision_of: null,
        is_preliminary: true,
        is_forecast: false,
        release_time: '2026-09-13T12:30:00Z',
        source_id: 'bls',
        source_url: 'https://www.bls.gov/cpi',
        fetched_at: '2026-09-13T12:30:00Z',
        consensus: 2.7,
        consensus_source: 'Reuters',
        prior: 2.9,
        surprise: 0.1,
        surprise_direction: 'above',
        citations: ['https://www.bls.gov/cpi'],
        is_seed: true,
      },
    ];

    const revisedPrint: Observation = {
      id: 'obs-aug-v2',
      indicator_slug: 'us_cpi_yoy',
      country_iso: 'USA',
      period_start: '2026-08-01',
      period_end: '2026-08-31',
      period_label: 'Aug 2026',
      frequency: 'monthly',
      value: 2.9,
      unit: '%',
      seasonal_adj: true,
      vintage: '2026-10-13',
      revision_of: null,
      is_preliminary: false,
      is_forecast: false,
      release_time: '2026-10-13T12:30:00Z',
      source_id: 'bls',
      source_url: 'https://www.bls.gov/cpi',
      fetched_at: '2026-10-13T12:30:00Z',
      consensus: null,
      consensus_source: null,
      prior: 2.8,
      surprise: null,
      surprise_direction: null,
      citations: ['https://www.bls.gov/cpi'],
      is_seed: false,
    };

    const updated = registerObservation(existing, revisedPrint);

    // Assert that we now have 2 distinct rows
    expect(updated.length).toBe(2);

    // Assert original row was not mutated
    const originalRow = updated.find((o) => o.id === 'obs-aug-v1');
    expect(originalRow).toBeDefined();
    expect(originalRow?.value).toBe(2.8);
    expect(originalRow?.vintage).toBe('2026-09-13');

    // Assert new row links back to original row as revision_of
    const newRow = updated.find((o) => o.id === 'obs-aug-v2');
    expect(newRow).toBeDefined();
    expect(newRow?.value).toBe(2.9);
    expect(newRow?.vintage).toBe('2026-10-13');
    expect(newRow?.revision_of).toBe('obs-aug-v1');
  });

  it('correctly builds multi-vintage ladders', () => {
    const obs: Observation[] = [
      {
        id: 'v1',
        indicator_slug: 'ea_hicp_yoy',
        country_iso: 'EA',
        period_start: '2026-08-01',
        period_end: '2026-08-31',
        period_label: 'Aug 2026',
        frequency: 'monthly',
        value: 2.1,
        unit: '%',
        seasonal_adj: false,
        vintage: '2026-08-31',
        revision_of: null,
        is_preliminary: true,
        is_forecast: false,
        release_time: '2026-08-31T09:00:00Z',
        source_id: 'eurostat',
        source_url: 'https://ec.europa.eu/eurostat',
        fetched_at: '2026-08-31T09:00:00Z',
        consensus: 2.0,
        consensus_source: 'Eurostat Survey',
        prior: 2.2,
        surprise: 0.1,
        surprise_direction: 'above',
        citations: [],
      },
      {
        id: 'v2',
        indicator_slug: 'ea_hicp_yoy',
        country_iso: 'EA',
        period_start: '2026-08-01',
        period_end: '2026-08-31',
        period_label: 'Aug 2026',
        frequency: 'monthly',
        value: 2.2,
        unit: '%',
        seasonal_adj: false,
        vintage: '2026-09-17',
        revision_of: 'v1',
        is_preliminary: false,
        is_forecast: false,
        release_time: '2026-09-17T09:00:00Z',
        source_id: 'eurostat',
        source_url: 'https://ec.europa.eu/eurostat',
        fetched_at: '2026-09-17T09:00:00Z',
        consensus: 2.1,
        consensus_source: 'Eurostat Survey',
        prior: 2.1,
        surprise: 0.1,
        surprise_direction: 'above',
        citations: [],
      },
    ];

    const ladder = buildVintageLadder(obs);
    expect(ladder.length).toBe(1);
    expect(ladder[0].period_label).toBe('Aug 2026');
    expect(ladder[0].vintages.length).toBe(2);
    expect(ladder[0].vintages[0].value).toBe(2.1);
    expect(ladder[0].vintages[1].value).toBe(2.2);
  });
});
