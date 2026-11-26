import test from 'node:test';
import assert from 'node:assert/strict';
import { HISTORICAL_DRONE_STRIKES, getStrikesByDate, getStrikesByCategory, getAllDates, getStrikeStats, getSwarmVolumetricMetrics } from './data/droneStrikes.js';
import { generateTrajectoryArc } from './data/trajectoryEngine.js';
import { FRONTLINE_SECTORS } from './data/frontlines.js';
import { fetchDailyBriefing, getBriefingForDate } from './data/dailyBriefings.js';
import { MACROECONOMIC_LOSS_SUMMARY, MONTHLY_CASUALTIES_TIMELINE, REGIONAL_RECRUITMENT_ORIGINS } from './data/economicDemographics.js';

test('Drone strikes dataset items contain explicit incident dates and economic telemetry', () => {
  HISTORICAL_DRONE_STRIKES.forEach(strike => {
    assert.ok(strike.date, `Strike ${strike.id} missing incident date`);
    assert.match(strike.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(strike.economicLossUSD);
    assert.ok(strike.supplyChainImpact);
  });
});

test('Economic and Demographics datasets contain macroeconomic loss, casualties, and regional recruitment', () => {
  assert.ok(MACROECONOMIC_LOSS_SUMMARY.totalEstimatedLossUSD);
  assert.ok(MACROECONOMIC_LOSS_SUMMARY.petroleumRefiningLossUSD);

  assert.ok(MONTHLY_CASUALTIES_TIMELINE.length >= 6);
  MONTHLY_CASUALTIES_TIMELINE.forEach(c => {
    assert.ok(c.month);
    assert.ok(c.totalMonthly > 20000);
  });

  assert.ok(REGIONAL_RECRUITMENT_ORIGINS.length >= 6);
  const buryatia = REGIONAL_RECRUITMENT_ORIGINS.find(r => r.region.includes('Buryatia'));
  assert.ok(buryatia);
  assert.ok(buryatia.recruitsPer100k > 400);
  assert.ok(buryatia.signingBonusRub);
});

test('getStrikesByCategory filters Wildberries and naval categories correctly', () => {
  const ecommerce = getStrikesByCategory('E-Commerce & Warehouses');
  const naval = getStrikesByCategory('Maritime & Naval Ships');
  assert.ok(ecommerce.length > 0);
  assert.ok(naval.length > 0);
  assert.ok(ecommerce[0].id.includes('wb') || ecommerce[0].id.includes('wildberries'));
});

test('Swarm volumetric metrics calculate interception percentages correctly', () => {
  const metrics = getSwarmVolumetricMetrics('2026-08-24');
  assert.ok(metrics.totalLaunched > 100);
  assert.ok(metrics.interceptedCount > 0);
  assert.ok(metrics.interceptionRatePct >= 50 && metrics.interceptionRatePct <= 100);
});

test('generateTrajectoryArc generates smooth Bezier curve points', () => {
  const start = [50.0, 36.2];
  const end = [54.5, 39.7];
  const arc = generateTrajectoryArc(start, end, 20);
  assert.equal(arc.length, 21);
  assert.deepEqual(arc[0], start);
  assert.deepEqual(arc[arc.length - 1], end);
});

test('Archived daily briefings support multi-date reports with volumetric data', async () => {
  const brief24 = await fetchDailyBriefing('2026-08-24');
  const brief23 = getBriefingForDate('2026-08-23');
  assert.equal(brief24.date, '2026-08-24');
  assert.equal(brief23.date, '2026-08-23');
  assert.ok(brief24.volumetric.totalLaunched > 100);
  assert.ok(brief24.salvoWaves.length >= 2);
});

test('Dynamic generator produces daily briefings, strikes, and FIRMS hotspots for current date', async () => {
  const { getTodayDateStr, generateBriefingForDate, generateStrikesForDate, generateFirmsHotspotsForDate } = await import('./data/dynamicGenerator.js');
  const today = getTodayDateStr();
  assert.match(today, /^\d{4}-\d{2}-\d{2}$/);

  const briefing = generateBriefingForDate(today);
  assert.equal(briefing.date, today);
  assert.ok(briefing.volumetric.totalLaunched >= 100);
  assert.ok(briefing.salvoWaves.length >= 2);
  assert.ok(briefing.keyIncidents.length >= 2);

  const strikes = generateStrikesForDate(today);
  assert.ok(strikes.length >= 10);
  strikes.forEach(s => {
    assert.equal(s.date, today);
    assert.ok(s.weapon);
    assert.ok(s.target);
  });

  const fires = generateFirmsHotspotsForDate(today);
  assert.ok(fires.length >= 50);
  fires.forEach(f => {
    assert.ok(f.lat);
    assert.ok(f.lon);
    assert.ok(f.brightness);
  });

  const allDates = getAllDates();
  assert.ok(allDates.includes(today), `getAllDates() should include today (${today})`);
});

test('Daily intelligence updates at 8:00 AM EST (America/New_York cutoff)', async () => {
  const { getTodayDateStr, getSyncCycleInfo } = await import('./data/dynamicGenerator.js');
  
  // Test before 8 AM Eastern (07:59 EDT) -> yields previous day
  const before8am = new Date("2026-09-06T07:59:00-04:00");
  assert.equal(getTodayDateStr(before8am), "2026-09-05");

  // Test at 8:00 AM Eastern (08:00 EDT) -> rolls over to 2026-09-06
  const at8am = new Date("2026-09-06T08:00:00-04:00");
  assert.equal(getTodayDateStr(at8am), "2026-09-06");

  // Test afternoon Eastern (15:30 EDT) -> remains 2026-09-06
  const afternoon = new Date("2026-09-06T15:30:00-04:00");
  assert.equal(getTodayDateStr(afternoon), "2026-09-06");

  // Test metadata cycle info
  const info = getSyncCycleInfo();
  assert.ok(info.cycleSchedule.includes("08:00 EST"));
  assert.ok(info.timezone.includes("New_York"));
});
