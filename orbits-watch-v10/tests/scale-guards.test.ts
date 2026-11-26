import { describe, it, expect } from 'vitest';
import { averageOrSumScales, formatEventStateDescription, formatLaunchDate, SpaceWeatherEvent, Launch } from '../lib/scales';

describe('ORBITS.WATCH — Scale Invariant & State Guard Tests', () => {
  it('strictly throws when attempting arithmetic on ordinal NOAA scales', () => {
    expect(() => averageOrSumScales(['G1', 'G3'])).toThrow(/Arithmetic is strictly forbidden on NOAA scales/);
  });

  it('strictly formats watch events with forecast language and alert with observed language', () => {
    const watchEvt: SpaceWeatherEvent = {
      id: 'w1',
      sourceId: 'swpc',
      kind: 'geomagnetic',
      state: 'watch',
      scale: 'G3',
      issuedAt: '2026-09-19T00:00:00Z',
      summaryText: 'Watch in effect',
      documentUrl: 'https://spaceweather.gov'
    };
    const alertEvt: SpaceWeatherEvent = {
      ...watchEvt,
      id: 'a1',
      state: 'alert'
    };

    expect(formatEventStateDescription(watchEvt)).toContain('Forecast');
    expect(formatEventStateDescription(alertEvt)).toContain('Observed');
  });

  it('preserves launch confidence qualifiers (NET / target / confirmed)', () => {
    const netLaunch: Launch = {
      id: 'l1',
      vehicle: 'SLS',
      provider: 'NASA',
      mission: 'Artemis',
      dateUtc: '2026-09-28T14:00:00Z',
      dateConfidence: 'net',
      status: 'scheduled',
      documentUrl: 'https://ll.thespacedevs.com'
    };
    expect(formatLaunchDate(netLaunch)).toContain('No Earlier Than (NET)');
  });
});
