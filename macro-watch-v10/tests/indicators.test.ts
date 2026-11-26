import { describe, it, expect } from 'vitest';
import { findIndicatorBySlug, parseHeadlineIndicator, computeSurprise } from '../lib/indicators';

describe('Indicator Dictionary & Surprise Calculation Suite', () => {
  it('correctly distinguishes CPI from Core CPI, and MoM from YoY', () => {
    expect(parseHeadlineIndicator('US Headline CPI jumps 2.9% YoY in August')).toBe('us_cpi_yoy');
    expect(parseHeadlineIndicator('US Core CPI advances 3.2% year-over-year')).toBe('us_core_cpi_yoy');
    expect(parseHeadlineIndicator('US CPI rose 0.2% month-over-month')).toBe('us_cpi_mom');
    expect(parseHeadlineIndicator('Eurozone HICP inflation stands at 2.2%')).toBe('ea_hicp_yoy');
    expect(parseHeadlineIndicator('US Nonfarm Payrolls increased by 142k')).toBe('us_payrolls_chg');
  });

  it('rejects ambiguous or unknown headlines to review queue', () => {
    expect(parseHeadlineIndicator('Random market commentary on stocks')).toBeNull();
  });

  it('computes surprise value and direction accurately', () => {
    const above = computeSurprise(2.9, 2.7);
    expect(above.surprise).toBe(0.2);
    expect(above.direction).toBe('above');

    const below = computeSurprise(2.5, 2.7);
    expect(below.surprise).toBe(-0.2);
    expect(below.direction).toBe('below');

    const inLine = computeSurprise(2.7, 2.7);
    expect(inLine.surprise).toBe(0.0);
    expect(inLine.direction).toBe('in_line');

    const missingConsensus = computeSurprise(2.7, null);
    expect(missingConsensus.surprise).toBeNull();
    expect(missingConsensus.direction).toBeNull();
  });
});
