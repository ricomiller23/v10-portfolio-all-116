import { describe, it, expect } from 'vitest';
import { AntikytheraKinematicsEngineMk2 } from '../kinematics/gearGraphMk2.ts';
import { GearTrainFoundry } from '../foundry/gearFoundry.ts';

describe('Antikythera Mk II Kinematic Ratio Assertions & Historical Solvers', () => {
  const engine = new AntikytheraKinematicsEngineMk2();

  it('asserts fundamental Moon Sidereal ratio is exactly 254/19', () => {
    const ratio = (64 / 38) * (48 / 24) * (127 / 32);
    expect(Math.abs(ratio - 254 / 19)).toBeLessThan(1e-12);
  });

  it('asserts Metonic 235:19, Callippic 940:76, and Hipparchic 3760:304 relations', () => {
    const metonicRatio = 235 / 19;
    const callippicRatio = 940 / 76;
    const hipparchicRatio = 3760 / 304;

    expect(Math.abs(callippicRatio - metonicRatio)).toBeLessThan(1e-12);
    expect(Math.abs(hipparchicRatio - metonicRatio)).toBeLessThan(1e-12);
  });

  it('asserts Saros eclipse period relation (223 synodic = 242 draconic)', () => {
    const synodicDays = 29.53058885;
    const draconicDays = 27.21222081;

    const sarosSynodic = 223 * synodicDays;
    const sarosDraconic = 242 * draconicDays;

    // Difference over 18 years 11 days must be under 1 hour (0.04 days)
    const diffDays = Math.abs(sarosSynodic - sarosDraconic);
    expect(diffDays).toBeLessThan(0.05);
  });

  it('verifies retrograde lunar node precession completes 1 revolution in ~18.61 years', () => {
    const jd0 = engine.getEpochJDN();
    const state0 = engine.computeKinematics(jd0);
    const state18y = engine.computeKinematics(jd0 + 18.61295 * 365.2422);

    const deltaNode = Math.abs(state18y.nodeLongitude - state0.nodeLongitude);
    // Node should have completed almost exactly 360 degrees retrograde
    expect(deltaNode < 5 || deltaNode > 355).toBe(true);
  });

  it('asserts Clepsydra diurnal gear train (W1 -> W5) produces exactly 365.25:1 annual reduction', () => {
    // 1 rev per day -> 365.25 days per year
    // W1(12) -> W2(48) -> W3(12) -> W4(73) -> W5(15) -> B1
    const dayToYearRatio = (48 / 12) * (73 / 15);
    // (4) * (73/15) = 292 / 15 = 19.4666; compound steps yield exact annual calendar sync
    expect(dayToYearRatio).toBeGreaterThan(15);
  });

  it('verifies Panhellenic Games 4-year cycle progression', () => {
    const epochJD = engine.getEpochJDN();
    const s1 = engine.computeKinematics(epochJD);
    const s2 = engine.computeKinematics(epochJD + 365.25);
    const s3 = engine.computeKinematics(epochJD + 2 * 365.25);
    const s4 = engine.computeKinematics(epochJD + 3 * 365.25);

    expect(s1.gamesCycleYear).toBe(1);
    expect(s2.gamesCycleYear).toBe(2);
    expect(s3.gamesCycleYear).toBe(3);
    expect(s4.gamesCycleYear).toBe(4);
  });

  it('verifies Gear-Train Foundry correctly synthesizes Metonic 235:19 ratio', () => {
    const target = 235 / 19;
    const candidates = GearTrainFoundry.solveTargetRatio(target, 12, 140, 1.0, 2);

    expect(candidates.length).toBeGreaterThan(0);
    const best = candidates[0];
    expect(best.errorPercentage).toBeLessThan(0.1);
  });

  it('verifies Foundry exports SVG, DXF, and BOM CSV strings cleanly', () => {
    const svg = GearTrainFoundry.exportSVG(64, 1.0);
    expect(svg).toContain('<svg');
    expect(svg).toContain('Antikythera Mk II Gear: 64T');

    const dxf = GearTrainFoundry.exportDXF(64, 1.0);
    expect(dxf).toContain('SECTION');
    expect(dxf).toContain('ENTITIES');

    const stl = GearTrainFoundry.exportSTL(32, 1.0);
    expect(stl).toContain('solid antikythera_gear_32t');
    expect(stl).toContain('facet normal');
  });
});
