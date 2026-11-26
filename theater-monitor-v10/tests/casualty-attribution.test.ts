import { describe, it, expect } from 'vitest';
import { THEATERS, GLOBAL_CONFLICT_METRICS } from '../lib/theaters';
import { assertNoAveraging, computeEmpiricalBounds, InvariantViolationError } from '../lib/casualty-guard';

describe('THEATER Monitor: Invariants & Methodology Tests', () => {
  it('enforces 14 fixed theaters with required metadata', () => {
    expect(THEATERS.length).toBe(14);
    for (const theater of THEATERS) {
      expect(theater.slug).toBeDefined();
      expect(theater.name).toBeDefined();
      expect(theater.region).toBeDefined();
      expect(['CRITICAL', 'HIGH', 'ELEVATED', 'MONITORED']).toContain(theater.severity);
      expect(theater.casualtyClaims.length).toBeGreaterThan(0);
      expect(theater.keyGeographicNodes.length).toBeGreaterThan(0);
    }
  });

  it('strictly blocks casualty averaging attempts via assertNoAveraging', () => {
    expect(() => assertNoAveraging(45000)).toThrow(InvariantViolationError);
    expect(() => assertNoAveraging((10000 + 20000) / 2)).toThrow(
      'Casualty figures must never be averaged across differing methodologies or reporting bodies.'
    );
    expect(() => assertNoAveraging(undefined)).not.toThrow();
  });

  it('computes empirical bounds without synthesizing arithmetic averages', () => {
    const ukraineTheater = THEATERS.find(t => t.slug === 'ukraine-russia');
    expect(ukraineTheater).toBeDefined();
    if (ukraineTheater) {
      const bounds = computeEmpiricalBounds(ukraineTheater.casualtyClaims);
      expect(bounds.minBound).toBeGreaterThan(0);
      expect(bounds.maxBound).toBeGreaterThanOrEqual(bounds.minBound);
      expect(bounds.reportingSources.length).toBe(ukraineTheater.casualtyClaims.length);
      expect(bounds.spreadText).toContain('Disputed spread across');
    }
  });

  it('asserts global ACLED anchor metric matches 204,605 events', () => {
    expect(GLOBAL_CONFLICT_METRICS.acledRolling12MonthEvents).toBe(204605);
  });

  it('verifies primary source links for all casualty claims', () => {
    for (const theater of THEATERS) {
      for (const claim of theater.casualtyClaims) {
        expect(claim.source).toBeDefined();
        expect(claim.sourceUrl).toMatch(/^https?:\/\//);
        expect(claim.methodologyNote).toBeDefined();
      }
    }
  });
});
