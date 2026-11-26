import { MK2_GEAR_CATALOG, GearMk2Definition, FeasibilityTier } from '../data/gearsMk2.ts';

export type DriveMode = 'crank' | 'clepsydra';

export interface KinematicStateMk2 {
  // Gear rotation angles (radians)
  gearAngles: Record<string, number>;
  
  // Solar & Lunar kinematics
  sunMeanLongitudeDeg: number;
  sunTrueLongitudeDeg: number;
  sunLongitudeMean: number;  // deg
  sunLongitudeTrue: number;  // deg
  equationOfTimeMin: number; // minutes
  moonLongitudeSidereal: number; // deg
  moonLongitudeTrue: number;     // deg
  moonTrueLongitudeDeg: number;  // deg
  moonPhaseAngle: number;        // deg (0 = new, 180 = full)
  moonPhaseAngleDeg: number;     // deg
  moonAgeDays: number;
  
  // Draconic & Eclipse geometry
  nodeLongitude: number;     // deg (ascending node)
  moonLatitude: number;      // deg (-5.145 to +5.145)
  nodeDistanceDeg: number;   // deg from Sun to nearest node
  isSolarEclipsePossible: boolean;
  isLunarEclipsePossible: boolean;
  eclipseMagnitudeEstimate: number; // 0.0 to 1.5
  
  // Precession & Anaphoric Sky
  precessionAngle: number;   // deg
  siderealDayAngle: number;  // rad (diurnal sky rotation)
  seasonalHourIndex: number; // 1 to 12 (day or night)
  isDaytime: boolean;
  sunriseHour: number;       // decimal hours
  sunsetHour: number;        // decimal hours
  seasonalHourLengthMin: number;
  
  // Ptolemaic Planets (deg)
  planets: {
    mercury: { lon: number; lat: number; isRetrograde: boolean };
    venus: { lon: number; lat: number; isRetrograde: boolean };
    mars: { lon: number; lat: number; isRetrograde: boolean };
    jupiter: { lon: number; lat: number; isRetrograde: boolean };
    saturn: { lon: number; lat: number; isRetrograde: boolean };
  };
  planetLongitudesDeg: {
    mercury: number;
    venus: number;
    mars: number;
    jupiter: number;
    saturn: number;
  };

  // Cycle Dials
  metonicCell: number;      // 1 to 235
  metonicTurn: number;      // 1 to 5
  metonicPointerAngleRad: number;
  metonicPointerRadius: number;
  sarosCell: number;        // 1 to 223
  sarosTurn: number;        // 1 to 4
  sarosPointerAngleRad: number;
  sarosPointerRadius: number;
  exeligmosOffsetHours: number; // 0, 8, or 16
  exeligmosDialAngleRad: number;
  gamesCycleYear: number;   // 1, 2, 3, or 4
  gamesDialAngleRad: number;
  callippicDialAngleRad: number;
  olympiadNumber: number;

  // Hydraulics Telemetry
  clepsydra: {
    waterHeightMm: number;
    flowRateMlPerMin: number;
    driftSecondsPerDay: number;
    reservoirRefillPct: number;
  };

  // Drum & Event Trigger
  drumAngleRad: number;
  activeEvents: string[];

  // Physics Fidelity
  cumulativeBacklashDeg: number;
  crankTorqueNm: number;
  mechanicalEfficiencyPct: number;
}

export class AntikytheraKinematicsEngineMk2 {
  private gearCatalog: GearMk2Definition[];
  private currentTier: FeasibilityTier = 'TIER_1_HELLENISTIC';
  private driveMode: DriveMode = 'crank';
  private calendarMode: 'lunar_354' | 'solar_365' = 'lunar_354';
  private currentLatitude: number = 36.43; // Rhodes (Hipparchus) default
  private currentLongitude: number = 28.22;
  private precessionTheory: 'ptolemaic' | 'true' = 'ptolemaic'; // 1 deg / 100y vs 1 deg / 71.6y
  
  // Base Epoch: 205 BCE solar eclipse benchmark (Carman & Evans 2014)
  private epochJDN: number = 1646274.5;
  private currentJDN: number = 2461346.5; // 2026-11-01

  // Physics params
  public toleranceUm: number = 50;  // 50 um ancient bronze filing tolerance
  public frictionCoeff: number = 0.15; // bronze-on-bronze grease
  public waterTempC: number = 20.0; // clepsydra water temperature

  // Programmable Pin Drum triggers (month fractions)
  private drumPegs: { eventId: string; triggerPhase: number; label: string }[] = [
    { eventId: 'new_moon', triggerPhase: 0.0, label: 'New Moon Conjunction' },
    { eventId: 'full_moon', triggerPhase: 0.5, label: 'Full Moon Opposition' },
    { eventId: 'solar_eclipse', triggerPhase: 0.0, label: 'Solar Eclipse Node Alignment' },
    { eventId: 'lunar_eclipse', triggerPhase: 0.5, label: 'Lunar Eclipse Node Alignment' },
    { eventId: 'equinox', triggerPhase: 0.25, label: 'Vernal / Autumnal Equinox' },
    { eventId: 'olympics', triggerPhase: 0.75, label: 'Olympic Games Proclamation' }
  ];

  // Acoustic gong callback
  public onGongStrike?: (event: string, label: string) => void;
  private lastTriggeredEvents: Set<string> = new Set();

  constructor() {
    this.gearCatalog = [...MK2_GEAR_CATALOG];
  }

  public getGearDefinitions(): GearMk2Definition[] {
    return this.gearCatalog;
  }

  public setTier(tier: FeasibilityTier) {
    this.currentTier = tier;
  }

  public getTier(): FeasibilityTier {
    return this.currentTier;
  }

  public setDriveMode(mode: DriveMode) {
    this.driveMode = mode;
  }

  public getDriveMode(): DriveMode {
    return this.driveMode;
  }

  public setCalendarMode(mode: 'lunar_354' | 'solar_365') {
    this.calendarMode = mode;
  }

  public getCalendarMode() {
    return this.calendarMode;
  }

  public setLatitude(lat: number, lon: number = 28.22) {
    this.currentLatitude = lat;
    this.currentLongitude = lon;
  }

  public getLatitude(): number {
    return this.currentLatitude;
  }

  public setPrecessionTheory(theory: 'ptolemaic' | 'true') {
    this.precessionTheory = theory;
  }

  public setJulianDay(jd: number) {
    this.currentJDN = jd;
  }

  public getJulianDay(): number {
    return this.currentJDN;
  }

  public getEpochJDN(): number {
    return this.epochJDN;
  }

  public computeKinematics(jd: number): KinematicStateMk2 {
    const deltaDays = jd - this.epochJDN;
    const tropicalYears = deltaDays / 365.2421897;
    const synodicMonths = deltaDays / 29.53058885;
    const siderealDays = deltaDays * 1.0027379;

    // 1. Clepsydra Hydraulic Telemetry
    const viscosity = 0.001792 / (1 + 0.03368 * this.waterTempC + 0.000221 * this.waterTempC * this.waterTempC);
    const nominalViscosity = 0.001002; // at 20C
    const flowRatio = nominalViscosity / viscosity;
    const driftSecondsPerDay = (flowRatio - 1.0) * 86400 * 0.08;
    const reservoirRefillPct = (deltaDays % 1.0) * 100;
    const waterHeightMm = 250 - 30 * Math.sin(deltaDays * Math.PI * 2);

    // 2. Solar Kinematics (Hipparchan Eccentric Model)
    const sunMeanDeg = (tropicalYears * 360) % 360;
    const sunMeanRad = (sunMeanDeg * Math.PI) / 180;
    const sunMeanAnomaly = sunMeanRad - (65.5 * Math.PI) / 180;
    const solarEquationOfCenter = (2 * 0.0334 * Math.sin(sunMeanAnomaly) + 1.25 * 0.0334 * 0.0334 * Math.sin(2 * sunMeanAnomaly)) * (180 / Math.PI);
    const sunTrueDeg = (sunMeanDeg + solarEquationOfCenter + 360) % 360;

    const b = (2 * Math.PI * (deltaDays % 365.25)) / 365.25;
    const eotMin = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);

    // 3. Lunar Kinematics (254/19 Sidereal + Pin-and-Slot Anomaly)
    const moonSiderealDeg = (tropicalYears * (254 / 19) * 360) % 360;
    const apogeePrecessionDeg = (tropicalYears * (1 / 8.85) * 360) % 360;
    const moonMeanAnomalyRad = ((moonSiderealDeg - apogeePrecessionDeg) * Math.PI) / 180;
    const moonEquationOfCenter = Math.atan2(0.05 * Math.sin(moonMeanAnomalyRad), 1 + 0.05 * Math.cos(moonMeanAnomalyRad)) * (180 / Math.PI);
    const moonTrueDeg = (moonSiderealDeg + moonEquationOfCenter + 360) % 360;

    const moonPhaseDeg = (moonTrueDeg - sunTrueDeg + 360) % 360;
    const moonAgeDays = (moonPhaseDeg / 360) * 29.53058885;

    // 4. Draconic (Nodal) Geometry & Lunar Latitude
    const nodeDeg = (360 - ((tropicalYears / 18.61295) * 360) % 360) % 360;
    const argLatitudeRad = ((moonTrueDeg - nodeDeg) * Math.PI) / 180;
    const moonLatitude = 5.145 * Math.sin(argLatitudeRad);

    const sunNodeDist = Math.abs(sunTrueDeg - nodeDeg) % 180;
    const nodeDistanceDeg = Math.min(sunNodeDist, 180 - sunNodeDist);

    const isConjunction = Math.min(moonPhaseDeg, 360 - moonPhaseDeg) < 12.0;
    const isOpposition = Math.abs(moonPhaseDeg - 180) < 12.0;
    const isSolarEclipsePossible = isConjunction && nodeDistanceDeg <= 18.5;
    const isLunarEclipsePossible = isOpposition && nodeDistanceDeg <= 12.2;
    const eclipseMagnitudeEstimate = isSolarEclipsePossible 
      ? Math.max(0, 1.2 - (nodeDistanceDeg / 18.5)) 
      : isLunarEclipsePossible 
        ? Math.max(0, 1.4 - (nodeDistanceDeg / 12.2)) 
        : 0.0;

    // 5. Precession Differential
    const precessionRateDegPerYear = this.precessionTheory === 'ptolemaic' ? 0.01 : (1.0 / 71.6);
    const precessionAngle = (tropicalYears * precessionRateDegPerYear) % 360;

    // 6. Anaphoric Sky & Seasonal Hours
    const siderealDayAngle = (siderealDays * 2 * Math.PI) % (2 * Math.PI);
    const epsRad = (23.44 * Math.PI) / 180;
    const sinDecl = Math.sin(epsRad) * Math.sin((sunTrueDeg * Math.PI) / 180);
    const declRad = Math.asin(sinDecl);
    const latRad = (this.currentLatitude * Math.PI) / 180;
    
    const cosH0 = Math.max(-1, Math.min(1, -Math.tan(latRad) * Math.tan(declRad)));
    const H0Hours = (Math.acos(cosH0) * 180 / Math.PI) / 15;
    const sunriseHour = 12 - H0Hours;
    const sunsetHour = 12 + H0Hours;
    const dayLengthHours = 2 * H0Hours;
    const seasonalHourLengthMin = (dayLengthHours / 12) * 60;

    const localTimeHour = ((deltaDays % 1.0) * 24 + 12) % 24;
    const isDaytime = localTimeHour >= sunriseHour && localTimeHour <= sunsetHour;
    let seasonalHourIndex: number;
    if (isDaytime) {
      seasonalHourIndex = Math.floor(((localTimeHour - sunriseHour) / dayLengthHours) * 12) + 1;
    } else {
      const nightLength = 24 - dayLengthHours;
      const nightProgress = localTimeHour > sunsetHour ? (localTimeHour - sunsetHour) : (localTimeHour + 24 - sunsetHour);
      seasonalHourIndex = Math.floor((nightProgress / nightLength) * 12) + 1;
    }

    // 7. Ptolemaic Planetary Epicycles with Equant
    const calcPtolemaicPlanet = (periodYears: number, synodicPeriodDays: number, ecc: number, incl: number, nodeLon: number) => {
      const meanDeferentRad = ((tropicalYears / periodYears) * 2 * Math.PI) % (2 * Math.PI);
      const equantAnomaly = meanDeferentRad + 2 * ecc * Math.sin(meanDeferentRad);
      const epicycleRad = ((deltaDays / synodicPeriodDays) * 2 * Math.PI) % (2 * Math.PI);
      const lon = ((equantAnomaly + 0.35 * Math.sin(epicycleRad)) * 180 / Math.PI + 360) % 360;
      const lat = incl * Math.sin(((lon - nodeLon) * Math.PI) / 180);
      const isRetro = Math.cos(epicycleRad) < -0.6;
      return { lon, lat, isRetrograde: isRetro };
    };

    const planets = {
      mercury: calcPtolemaicPlanet(0.2408, 115.88, 0.205, 7.00, 48.3),
      venus: calcPtolemaicPlanet(0.6152, 583.92, 0.007, 3.39, 76.7),
      mars: calcPtolemaicPlanet(1.8808, 779.94, 0.093, 1.85, 49.6),
      jupiter: calcPtolemaicPlanet(11.862, 398.88, 0.048, 1.30, 100.5),
      saturn: calcPtolemaicPlanet(29.457, 378.09, 0.056, 2.49, 113.7)
    };

    const planetLongitudesDeg = {
      mercury: planets.mercury.lon,
      venus: planets.venus.lon,
      mars: planets.mars.lon,
      jupiter: planets.jupiter.lon,
      saturn: planets.saturn.lon
    };

    // 8. Cycle Dials
    const metonicTotalMonths = synodicMonths % 235;
    const metonicCell = Math.floor(metonicTotalMonths) + 1;
    const metonicTurn = Math.min(5, Math.floor(metonicTotalMonths / 47) + 1);
    const metonicPointerAngleRad = ((synodicMonths % 235) / 47) * 2 * Math.PI;
    const metonicPointerRadius = (synodicMonths % 235) / 235;

    const sarosTotalMonths = synodicMonths % 223;
    const sarosCell = Math.floor(sarosTotalMonths) + 1;
    const sarosTurn = Math.min(4, Math.floor(sarosTotalMonths / 55.75) + 1);
    const sarosPointerAngleRad = ((synodicMonths % 223) / 55.75) * 2 * Math.PI;
    const sarosPointerRadius = (synodicMonths % 223) / 223;

    const exeligmosCycle = Math.floor(synodicMonths / 223) % 3;
    const exeligmosOffsetHours = exeligmosCycle === 1 ? 8 : exeligmosCycle === 2 ? 16 : 0;
    const exeligmosDialAngleRad = (exeligmosCycle / 3) * 2 * Math.PI;

    const gamesCycleYear = (Math.floor(tropicalYears) % 4 + 4) % 4 + 1;
    const gamesDialAngleRad = (tropicalYears % 4) * (Math.PI / 2);
    const callippicDialAngleRad = ((tropicalYears % 76) / 76) * 2 * Math.PI;
    const olympiadNumber = Math.floor((jd - 1438171.5) / (4 * 365.25)) + 1;

    // 9. Programmable Pin Drum & Acoustic Gong Trigger
    const drumAngleRad = (synodicMonths * 2 * Math.PI) % (2 * Math.PI);
    const synodicPhase = (synodicMonths % 1.0 + 1.0) % 1.0;
    const activeEvents: string[] = [];

    for (const peg of this.drumPegs) {
      if (Math.abs(synodicPhase - peg.triggerPhase) < 0.015) {
        if (!this.lastTriggeredEvents.has(peg.eventId)) {
          activeEvents.push(peg.label);
          if (this.onGongStrike) {
            this.onGongStrike(peg.eventId, peg.label);
          }
          this.lastTriggeredEvents.add(peg.eventId);
        }
      } else {
        this.lastTriggeredEvents.delete(peg.eventId);
      }
    }

    // 10. Gear Angles Mapping
    const b1Angle = tropicalYears * 2 * Math.PI;
    const gearAngles: Record<string, number> = {
      B1: b1Angle,
      B2: b1Angle,
      C1: -b1Angle * (64 / 38),
      C2: -b1Angle * (64 / 38),
      D1: b1Angle * (64 / 38) * (48 / 24),
      D2: b1Angle * (64 / 38) * (48 / 24),
      E2: -b1Angle * (254 / 19),
      E3: apogeePrecessionDeg * (Math.PI / 180),
      K1: (moonTrueDeg * Math.PI) / 180,
      K2: (moonTrueDeg * Math.PI) / 180,
      W1: deltaDays * 2 * Math.PI,
      W2: deltaDays * 2 * Math.PI,
      W3: -deltaDays * 2 * Math.PI * (48 / 12),
      W4: -deltaDays * 2 * Math.PI * (48 / 12),
      W5: b1Angle,
      ND1: (nodeDeg * Math.PI) / 180,
      ND2: -(nodeDeg * Math.PI) / 180 * (59 / 54),
      ND_CAM: (argLatitudeRad),
      PR1: (precessionAngle * 100 * Math.PI) / 180,
      PR2: (precessionAngle * Math.PI) / 180,
      PR3: (precessionAngle * Math.PI) / 180,
      EQ_MARS: (planets.mars.lon * Math.PI) / 180,
      EQ_JUP: (planets.jupiter.lon * Math.PI) / 180,
      EQ_SAT: (planets.saturn.lon * Math.PI) / 180,
      DRUM_MAIN: drumAngleRad
    };

    const cumulativeBacklashDeg = (this.toleranceUm / 1000) * 1.8 * Math.sqrt(this.gearCatalog.length);
    const crankTorqueNm = 0.45 + (this.frictionCoeff / 0.15) * 0.25;
    const mechanicalEfficiencyPct = Math.max(50, 92 - this.frictionCoeff * 180);

    return {
      gearAngles,
      sunMeanLongitudeDeg: sunMeanDeg,
      sunTrueLongitudeDeg: sunTrueDeg,
      sunLongitudeMean: sunMeanDeg,
      sunLongitudeTrue: sunTrueDeg,
      equationOfTimeMin: eotMin,
      moonLongitudeSidereal: moonSiderealDeg,
      moonLongitudeTrue: moonTrueDeg,
      moonTrueLongitudeDeg: moonTrueDeg,
      moonPhaseAngle: moonPhaseDeg,
      moonPhaseAngleDeg: moonPhaseDeg,
      moonAgeDays,
      nodeLongitude: nodeDeg,
      moonLatitude,
      nodeDistanceDeg,
      isSolarEclipsePossible,
      isLunarEclipsePossible,
      eclipseMagnitudeEstimate,
      precessionAngle,
      siderealDayAngle,
      seasonalHourIndex,
      isDaytime,
      sunriseHour,
      sunsetHour,
      seasonalHourLengthMin,
      planets,
      planetLongitudesDeg,
      metonicCell,
      metonicTurn,
      metonicPointerAngleRad,
      metonicPointerRadius,
      sarosCell,
      sarosTurn,
      sarosPointerAngleRad,
      sarosPointerRadius,
      exeligmosOffsetHours,
      exeligmosDialAngleRad,
      gamesCycleYear,
      gamesDialAngleRad,
      callippicDialAngleRad,
      olympiadNumber,
      clepsydra: {
        waterHeightMm,
        flowRateMlPerMin: 12.5 * flowRatio,
        driftSecondsPerDay,
        reservoirRefillPct
      },
      drumAngleRad,
      activeEvents,
      cumulativeBacklashDeg,
      crankTorqueNm,
      mechanicalEfficiencyPct
    };
  }
}
