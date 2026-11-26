import { AntikytheraKinematicsEngineMk2, KinematicStateMk2, DriveMode } from '../kinematics/gearGraphMk2.ts';
import { AntikytheraSceneMk2 } from '../scene/AntikytheraSceneMk2.ts';
import { GearMk2Definition, FeasibilityTier } from '../data/gearsMk2.ts';
import { GearTrainFoundry, CandidateTrain } from '../foundry/gearFoundry.ts';
import { AntiqueBronzeGongSynthesizer } from '../audio/gongAudio.ts';
import { ANCIENT_LATITUDE_PRESETS } from '../data/starCatalog.ts';
import { HISTORICAL_ECLIPSES } from '../data/eclipseCatalog.ts';
import { computeOlympiad } from '../data/panhellenicGames.ts';
import { MODERN_COMET_OVERLAYS } from '../data/comets.ts';

export class AntikytheraDashboardMk2 {
  private container: HTMLElement;
  private kinematics: AntikytheraKinematicsEngineMk2;
  private scene: AntikytheraSceneMk2;
  private gong: AntiqueBronzeGongSynthesizer;

  // Transport state
  private isPlaying: boolean = false;
  private playbackDirection: number = 1;
  private playbackSpeedDaysPerSec: number = 10;
  private lastTimestamp: number = 0;
  private activeTab: string = 'sky';
  private synthesizedCandidates: CandidateTrain[] = [];

  constructor(
    container: HTMLElement,
    kinematics: AntikytheraKinematicsEngineMk2,
    scene: AntikytheraSceneMk2,
    gong: AntiqueBronzeGongSynthesizer
  ) {
    this.container = container;
    this.kinematics = kinematics;
    this.scene = scene;
    this.gong = gong;

    // Attach acoustic strike
    this.kinematics.onGongStrike = (eventId, label) => {
      this.gong.strike(312, 2.5);
      this.flashEventAlert(label);
    };

    // Attach gear inspector
    this.scene.onGearSelect = (gear) => {
      this.renderGearInspector(gear);
    };

    this.render();
    this.attachEventListeners();
  }

  private flashEventAlert(label: string) {
    const alertEl = document.getElementById('event-banner');
    if (alertEl) {
      alertEl.innerText = `🔔 GONG STRUCK: ${label}`;
      alertEl.classList.remove('opacity-0');
      alertEl.classList.add('opacity-100');
      setTimeout(() => {
        alertEl.classList.remove('opacity-100');
        alertEl.classList.add('opacity-0');
      }, 3500);
    }
  }

  public tick(timestamp: number) {
    if (this.isPlaying) {
      if (this.lastTimestamp === 0) this.lastTimestamp = timestamp;
      const deltaSec = (timestamp - this.lastTimestamp) / 1000;
      this.lastTimestamp = timestamp;

      const deltaDays = deltaSec * this.playbackSpeedDaysPerSec * this.playbackDirection;
      const newJD = this.kinematics.getJulianDay() + deltaDays;
      this.kinematics.setJulianDay(newJD);
      this.updateDisplays();
    } else {
      this.lastTimestamp = 0;
    }
  }

  public render() {
    this.container.innerHTML = `
      <div class="flex flex-col h-full bg-slate-900/95 text-slate-100 select-none overflow-hidden font-sans border-l border-slate-800">
        <!-- HEADER & EPIGRAPHIC TITLE -->
        <div class="p-4 border-b border-slate-800 bg-slate-950/80">
          <div class="flex items-center justify-between">
            <div>
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                <h1 class="text-lg font-bold tracking-wider font-display text-amber-300">ANTIKYTHERA MK II</h1>
                <span class="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-950/60 text-amber-400 border border-amber-800/60">Speculative Extrapolation</span>
              </div>
              <p class="text-xs text-slate-400 mt-0.5 font-mono">Autonomous Hellenistic Astronomical Computer & Gear Foundry</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button id="btn-gong-mute" class="px-2 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-mono border border-slate-700" title="Toggle Gong Sound">🔔 Chime: ON</button>
              <button id="btn-reset-now" class="px-2 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono border border-slate-700">Set: Now</button>
            </div>
          </div>

          <!-- EVENT BANNER -->
          <div id="event-banner" class="mt-2 text-xs font-mono text-center py-1 px-2 rounded bg-amber-900/40 border border-amber-700/50 text-amber-300 transition-opacity duration-300 opacity-0">
            🔔 GONG STRUCK: Ready
          </div>

          <!-- DRIVE & TIER SELECTORS -->
          <div class="grid grid-cols-2 gap-2 mt-3 text-xs font-mono">
            <div>
              <label class="text-slate-400 block mb-1">Drive Source:</label>
              <select id="drive-select" class="w-full bg-slate-800 text-amber-400 border border-slate-700 rounded px-2 py-1 focus:outline-none">
                <option value="crank">Hand Crank (Axle B1)</option>
                <option value="clepsydra">Ctesibian Water Clock (Axle W1)</option>
              </select>
            </div>
            <div>
              <label class="text-slate-400 block mb-1">Feasibility Tier:</label>
              <select id="tier-select" class="w-full bg-slate-800 text-cyan-400 border border-slate-700 rounded px-2 py-1 focus:outline-none">
                <option value="TIER_1_HELLENISTIC">Tier 1: Hellenistic-Feasible (c. 100 BCE)</option>
                <option value="TIER_2_MEDIEVAL">Tier 2: Late-Antique Extrapolation</option>
                <option value="TIER_3_IDEAL">Tier 3: Ideal Kepler Benchmark</option>
              </select>
            </div>
          </div>

          <!-- LATITUDE & HORIZON SELECTOR -->
          <div class="mt-2 text-xs font-mono flex items-center justify-between bg-slate-900/70 p-1.5 rounded border border-slate-800">
            <span class="text-slate-400">Observer Horizon:</span>
            <select id="latitude-select" class="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2 py-0.5">
              ${ANCIENT_LATITUDE_PRESETS.map(p => `<option value="${p.latitude}" ${p.id === 'rhodes' ? 'selected' : ''}>${p.name} (${p.latitude}°N)</option>`).join('')}
            </select>
          </div>

          <!-- CRANK TRANSPORT BAR -->
          <div class="mt-3 flex items-center gap-2 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
            <button id="btn-reverse" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold">◄ Rev</button>
            <button id="btn-play" class="flex-1 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-mono font-bold uppercase transition-colors">▶ Play Crank</button>
            <button id="btn-forward" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold">Fwd ►</button>

            <select id="speed-select" class="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2 py-1 text-xs font-mono">
              <option value="1">1 d/s</option>
              <option value="10" selected>10 d/s</option>
              <option value="30">1 m/s</option>
              <option value="365">1 y/s</option>
              <option value="3652">10 y/s</option>
            </select>
          </div>

          <!-- DATE & TIME DISPLAY -->
          <div class="mt-2 flex items-center justify-between text-xs font-mono text-slate-300 bg-slate-950/60 px-2 py-1 rounded">
            <span>Date: <strong id="date-display" class="text-amber-400">Loading...</strong></span>
            <span>JDN: <strong id="jdn-display" class="text-cyan-400">Loading...</strong></span>
          </div>
        </div>

        <!-- NAVIGATION TABS -->
        <div class="flex overflow-x-auto border-b border-slate-800 bg-slate-950/50 text-xs font-mono scrollbar-none">
          <button data-tab="sky" class="tab-btn px-3 py-2 border-b-2 border-amber-500 text-amber-400 whitespace-nowrap">Sky & Horizon</button>
          <button data-tab="eclipses" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Eclipses</button>
          <button data-tab="planets" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Planets</button>
          <button data-tab="sunmoon" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Sun & Moon</button>
          <button data-tab="clepsydra" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Hydraulics</button>
          <button data-tab="pindrum" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Pin Drum</button>
          <button data-tab="foundry" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Foundry</button>
          <button data-tab="cycles" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Cycles & Games</button>
          <button data-tab="physics" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Physics</button>
          <button data-tab="comets" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Comets (Modern)</button>
          <button data-tab="research" class="tab-btn px-3 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap">Provenance</button>
        </div>

        <!-- SCROLLABLE TAB CONTENT -->
        <div id="tab-content-area" class="flex-1 overflow-y-auto p-4 space-y-4"></div>

        <!-- GEAR INSPECTOR DRAWER -->
        <div id="gear-inspector-drawer" class="border-t border-slate-800 bg-slate-950 p-3 text-xs font-mono">
          <div class="text-slate-400 flex items-center justify-between">
            <span>INSPECTOR: Click any gear or module in 3D to view provenance</span>
            <span class="text-emerald-400">✓ KINEMATICS VERIFIED</span>
          </div>
        </div>
      </div>
    `;

    this.updateTabContent();
    this.updateDisplays();
  }

  private updateTabContent() {
    const area = document.getElementById('tab-content-area');
    if (!area) return;

    const jd = this.kinematics.getJulianDay();
    const state = this.kinematics.computeKinematics(jd);

    switch (this.activeTab) {
      case 'sky':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-300 font-display">Anaphoric Sky & Latitude Horizon</h3>
            <p class="text-xs text-slate-300">Rotating stereographic celestial rete with Greek constellations and bronze horizon plate for ${this.kinematics.getLatitude().toFixed(1)}°N.</p>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Diurnal Status:</span>
                <div class="font-bold text-amber-400">${state.isDaytime ? '☀️ DAYTIME' : '🌙 NIGHT'} (Hour ${state.seasonalHourIndex} of 12)</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Seasonal Hour Length:</span>
                <div class="font-bold text-slate-200">${state.seasonalHourLengthMin.toFixed(1)} minutes</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Local Sunrise:</span>
                <div class="font-bold text-slate-200">${state.sunriseHour.toFixed(2)}h</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Local Sunset:</span>
                <div class="font-bold text-slate-200">${state.sunsetHour.toFixed(2)}h</div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'eclipses':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-pink-400 font-display">Geometry-Derived Eclipse Stage</h3>
            <p class="text-xs text-slate-300">Predicted geometrically from lunar node proximity rather than static tables.</p>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Node Distance (Sun to Node):</span>
                <div class="font-bold ${state.nodeDistanceDeg < 18.5 ? 'text-pink-400' : 'text-slate-200'}">${state.nodeDistanceDeg.toFixed(2)}°</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Lunar Latitude:</span>
                <div class="font-bold text-slate-200">${state.moonLatitude.toFixed(2)}°</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Solar Eclipse Possible:</span>
                <div class="font-bold ${state.isSolarEclipsePossible ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}">${state.isSolarEclipsePossible ? 'YES (Near Node)' : 'NO'}</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Lunar Eclipse Possible:</span>
                <div class="font-bold ${state.isLunarEclipsePossible ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}">${state.isLunarEclipsePossible ? 'YES (At Opposition)' : 'NO'}</div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'planets':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-emerald-400 font-display">Ptolemaic Equant & Planetary Latitudes</h3>
            <p class="text-xs text-slate-300">True longitudes solved via double pin-and-slot eccentric armatures with 2e equants.</p>
            <div class="space-y-1.5 pt-1 text-xs font-mono">
              ${Object.entries(state.planets).map(([name, p]) => `
                <div class="flex items-center justify-between bg-slate-900/60 px-2 py-1.5 rounded">
                  <span class="capitalize text-slate-300 font-bold">${name}:</span>
                  <span class="text-slate-200">Lon: ${p.lon.toFixed(1)}° | Lat: ${p.lat.toFixed(1)}°</span>
                  <span class="px-1.5 py-0.5 rounded ${p.isRetrograde ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-slate-800 text-slate-400'}">${p.isRetrograde ? 'RETRO' : 'DIR'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        break;

      case 'sunmoon':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-400 font-display">Solar & Lunar Kinematics</h3>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Sun True Longitude:</span>
                <div class="font-bold text-amber-300">${state.sunLongitudeTrue.toFixed(2)}°</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Equation of Time:</span>
                <div class="font-bold text-slate-200">${state.equationOfTimeMin.toFixed(1)} min</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Moon True Longitude:</span>
                <div class="font-bold text-slate-200">${state.moonLongitudeTrue.toFixed(2)}°</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Moon Phase Angle:</span>
                <div class="font-bold text-slate-200">${state.moonPhaseAngle.toFixed(1)}° (${state.moonAgeDays.toFixed(1)} d)</div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'clepsydra':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-cyan-400 font-display">Ctesibian Clepsydra Hydraulics</h3>
            <p class="text-xs text-slate-300">Regulated float valve maintains constant Torricelli head; vertical float rack drives diurnal arbor W1.</p>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Water Head Level:</span>
                <div class="font-bold text-cyan-300">${state.clepsydra.waterHeightMm.toFixed(1)} mm</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Orifice Flow Rate:</span>
                <div class="font-bold text-slate-200">${state.clepsydra.flowRateMlPerMin.toFixed(2)} mL/min</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Temperature Drift:</span>
                <div class="font-bold text-amber-400">${state.clepsydra.driftSecondsPerDay.toFixed(1)} s/day</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Siphon Cycle Progress:</span>
                <div class="font-bold text-slate-200">${state.clepsydra.reservoirRefillPct.toFixed(0)}%</div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'pindrum':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-300 font-display">Heron / al-Jazari Programmable Pin Drum</h3>
            <p class="text-xs text-slate-300">12-track bronze barrel trips an articulated hammer striking the antique tin-bronze gong.</p>
            <div class="flex items-center justify-between pt-1">
              <button id="btn-manual-gong" class="px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs font-mono">🔔 Strike Gong Manually</button>
              <button id="btn-export-pegs" class="px-2 py-1 rounded bg-slate-800 text-slate-300 hover:text-white text-xs font-mono">Export Pegs JSON</button>
            </div>
            <div class="space-y-1 pt-2 text-xs font-mono">
              <div class="text-slate-400">Configured Trip Events:</div>
              <div class="bg-slate-900/60 p-1.5 rounded">1. New Moon Conjunction (Phase 0.00)</div>
              <div class="bg-slate-900/60 p-1.5 rounded">2. Full Moon Opposition (Phase 0.50)</div>
              <div class="bg-slate-900/60 p-1.5 rounded">3. Solar Eclipse Node Alignment (Phase 0.00 & Node ≤ 18.5°)</div>
              <div class="bg-slate-900/60 p-1.5 rounded">4. Lunar Eclipse Node Alignment (Phase 0.50 & Node ≤ 12.2°)</div>
              <div class="bg-slate-900/60 p-1.5 rounded">5. Panhellenic Olympic Year Proclamation</div>
            </div>
          </div>
        `;
        setTimeout(() => {
          document.getElementById('btn-manual-gong')?.addEventListener('click', () => {
            this.gong.strike(312, 2.5);
            this.flashEventAlert('Manual Test Strike');
          });
        }, 50);
        break;

      case 'foundry':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-300 font-display">Gear-Train Foundry (Synthesizer Engine)</h3>
            <p class="text-xs text-slate-300">Enter a target ratio or period relation to solve buildable tooth counts via continued fractions & Stern-Brocot search.</p>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div>
                <label class="text-slate-400 block mb-0.5">Target Ratio:</label>
                <input id="foundry-ratio-input" type="number" step="0.0001" value="12.3684" class="w-full bg-slate-900 text-amber-300 px-2 py-1 rounded border border-slate-700" />
              </div>
              <div>
                <label class="text-slate-400 block mb-0.5">Max Teeth:</label>
                <input id="foundry-max-teeth" type="number" value="140" class="w-full bg-slate-900 text-slate-200 px-2 py-1 rounded border border-slate-700" />
              </div>
            </div>
            <button id="btn-foundry-solve" class="w-full py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs font-mono rounded mt-2">Synthesize Candidate Gear Trains</button>
            <div id="foundry-candidates-list" class="space-y-1.5 pt-2 text-xs font-mono">
              <div class="text-slate-400">Click "Synthesize Candidate Gear Trains" to generate fabrication options.</div>
            </div>
          </div>
        `;
        setTimeout(() => {
          document.getElementById('btn-foundry-solve')?.addEventListener('click', () => {
            this.runFoundrySynthesis();
          });
        }, 50);
        break;

      case 'cycles':
        const games = computeOlympiad(Math.floor((jd - 1721425.5) / 365.2422));
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-300 font-display">Calendars, Cycles & Panhellenic Games</h3>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Metonic Cell:</span>
                <div class="font-bold text-amber-400">${state.metonicCell} of 235 (Turn ${state.metonicTurn})</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Saros Cell:</span>
                <div class="font-bold text-pink-400">${state.sarosCell} of 223 (Turn ${state.sarosTurn})</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Exeligmos Subdial:</span>
                <div class="font-bold text-slate-200">+${state.exeligmosOffsetHours} hours</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Olympiad:</span>
                <div class="font-bold text-slate-200">Olympiad ${state.olympiadNumber}, Yr ${state.gamesCycleYear}</div>
              </div>
            </div>
            <div class="bg-slate-900/60 p-2 rounded text-xs font-mono mt-2">
              <span class="text-slate-400 block mb-1">Active Panhellenic Games:</span>
              <div class="text-amber-300 font-bold">${games.gamesThisYear.map(f => f.name).join(', ') || 'Intercalary Year'}</div>
            </div>
          </div>
        `;
        break;

      case 'physics':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <h3 class="text-sm font-bold text-amber-300 font-display">Physics Fidelity, Backlash & Torque</h3>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Cumulative Backlash:</span>
                <div class="font-bold text-amber-400">${state.cumulativeBacklashDeg.toFixed(2)}° on dial</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Crank Torque:</span>
                <div class="font-bold text-slate-200">${state.crankTorqueNm.toFixed(2)} N·m</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Mechanical Efficiency:</span>
                <div class="font-bold text-emerald-400">${state.mechanicalEfficiencyPct.toFixed(0)}%</div>
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-slate-400">Filing Tolerance:</span>
                <div class="font-bold text-slate-200">${this.kinematics.toleranceUm} µm</div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'comets':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-cyan-400 font-display">Modern Overlay: Comets</h3>
              <label class="flex items-center gap-1.5 text-xs font-mono text-slate-300 cursor-pointer">
                <input id="toggle-comets-vis" type="checkbox" class="accent-cyan-500" />
                <span>Show 3D Tracks</span>
              </label>
            </div>
            <div class="p-2 rounded bg-amber-950/40 border border-amber-800/60 text-[11px] font-mono text-amber-300">
              ⚠️ <strong>Historical Disclaimer:</strong> The Antikythera Mechanism contains zero evidence of tracking comets. This module is an independent modern educational overlay using JPL Keplerian orbits.
            </div>
            <div class="space-y-1.5 pt-1 text-xs font-mono">
              ${MODERN_COMET_OVERLAYS.map((c: any) => `
                <div class="bg-slate-900/60 p-2 rounded flex justify-between">
                  <span class="font-bold text-slate-200">${c.name}</span>
                  <span class="text-slate-400">Period: ${c.periodYears}y | Inc: ${c.inclinationDeg}°</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        setTimeout(() => {
          const chk = document.getElementById('toggle-comets-vis') as HTMLInputElement;
          if (chk) {
            chk.checked = this.scene.comets.group.visible;
            chk.addEventListener('change', () => {
              this.scene.comets.group.visible = chk.checked;
            });
          }
        }, 50);
        break;

      case 'research':
        area.innerHTML = `
          <div class="bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 space-y-2 text-xs font-mono">
            <h3 class="text-sm font-bold text-amber-300 font-display">Historical Provenance & Feasibility Ratings</h3>
            <div class="space-y-1.5 pt-1">
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-emerald-400 font-bold block">1. ATTESTED (Historical Artifact)</span>
                Gears B1-B2, C1-C2, D1-D2, E1-E6, pin-and-slot K1-K2. Physical bronze in Athens National Archaeological Museum.
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-cyan-400 font-bold block">2. INFERRED (Inscriptions & Gearing)</span>
                Metonic 235 dial, Games 4-year cycle (Jones 2016 readings), Saros 223 eclipse glyphs, Callippic 76y subdial.
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-amber-400 font-bold block">3. CONJECTURAL (Freeth 2021 Planetary Train)</span>
                462-year Venus period and 442-year Saturn period from Fragment 19 front cover inscriptions.
              </div>
              <div class="bg-slate-900/60 p-2 rounded">
                <span class="text-pink-400 font-bold block">4. SPECULATIVE-NEW (Mk II Extrapolations)</span>
                Ctesibian float clepsydra (Vitruvius IX.8), draconic nodal train (Ptolemy Almagest IV.6), anaphoric star rete, Heron programmable pin drum.
              </div>
            </div>
          </div>
        `;
        break;
    }
  }

  private runFoundrySynthesis() {
    const ratioInput = document.getElementById('foundry-ratio-input') as HTMLInputElement;
    const maxTeethInput = document.getElementById('foundry-max-teeth') as HTMLInputElement;
    const listArea = document.getElementById('foundry-candidates-list');
    if (!ratioInput || !listArea) return;

    const ratio = parseFloat(ratioInput.value) || (235 / 19);
    const maxTeeth = parseInt(maxTeethInput?.value) || 140;

    this.synthesizedCandidates = GearTrainFoundry.solveTargetRatio(ratio, 12, maxTeeth, 1.0, 2);

    if (this.synthesizedCandidates.length === 0) {
      listArea.innerHTML = `<div class="text-rose-400">No candidate trains found within tooth bounds.</div>`;
      return;
    }

    listArea.innerHTML = this.synthesizedCandidates.map((c, idx) => `
      <div class="bg-slate-900/80 p-2 rounded border border-slate-700/60 space-y-1">
        <div class="flex items-center justify-between font-bold">
          <span class="text-amber-300">${c.name}</span>
          <span class="text-emerald-400">Err: ${c.errorPercentage.toFixed(4)}%</span>
        </div>
        <div class="text-[11px] text-slate-300">
          Ratio: ${c.actualRatio.toFixed(6)} | Drift: ${c.errorDaysPerCentury.toFixed(2)} d/century
        </div>
        <div class="flex items-center gap-1 pt-1">
          <button data-cand="${idx}" data-action="svg" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]">SVG</button>
          <button data-cand="${idx}" data-action="dxf" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]">DXF</button>
          <button data-cand="${idx}" data-action="stl" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]">STL</button>
          <button data-cand="${idx}" data-action="bom" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]">BOM CSV</button>
        </div>
      </div>
    `).join('');

    // Wire candidate download actions
    listArea.querySelectorAll('[data-cand]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        const cIdx = parseInt(target.dataset.cand || '0');
        const action = target.dataset.action;
        const cand = this.synthesizedCandidates[cIdx];
        if (!cand) return;

        if (action === 'svg') {
          const svg = GearTrainFoundry.exportSVG(cand.toothCounts[0]);
          this.downloadFile(`gear_${cand.toothCounts[0]}t.svg`, svg, 'image/svg+xml');
        } else if (action === 'dxf') {
          const dxf = GearTrainFoundry.exportDXF(cand.toothCounts[0]);
          this.downloadFile(`gear_${cand.toothCounts[0]}t.dxf`, dxf, 'application/dxf');
        } else if (action === 'stl') {
          const stl = GearTrainFoundry.exportSTL(cand.toothCounts[0]);
          this.downloadFile(`gear_${cand.toothCounts[0]}t.stl`, stl, 'application/sla');
        } else if (action === 'bom') {
          const bom = GearTrainFoundry.exportBOM(cand);
          this.downloadFile(`bom_train_${cand.id}.csv`, bom, 'text/csv');
        }
      });
    });
  }

  private downloadFile(filename: string, content: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  private renderGearInspector(gear: GearMk2Definition | null) {
    const drawer = document.getElementById('gear-inspector-drawer');
    if (!drawer) return;

    if (!gear) {
      drawer.innerHTML = `
        <div class="text-slate-400 flex items-center justify-between">
          <span>INSPECTOR: Click any gear or module in 3D to view provenance</span>
          <span class="text-emerald-400">✓ KINEMATICS VERIFIED</span>
        </div>
      `;
      return;
    }

    drawer.innerHTML = `
      <div class="space-y-1">
        <div class="flex items-center justify-between font-bold">
          <span class="text-amber-300 font-display text-sm">${gear.name} (${gear.id})</span>
          <span class="px-2 py-0.5 rounded text-[10px] font-mono ${
            gear.status === 'ATTESTED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
            gear.status === 'INFERRED' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800' :
            gear.status === 'CONJECTURAL' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
            'bg-pink-950 text-pink-400 border border-pink-800'
          }">${gear.status}</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-slate-300 pt-0.5">
          <div>Teeth: <strong class="text-white">${gear.teeth}T</strong></div>
          <div>Pitch Radius: <strong class="text-white">${gear.pitchRadius} mm</strong></div>
          <div>Axle: <strong class="text-white">${gear.axle}</strong></div>
        </div>
        <div class="text-slate-300 pt-0.5">
          Precedent: <span class="text-amber-200">${gear.precedent}</span> (${gear.feasibilityRating})
        </div>
        <p class="text-slate-400 text-[11px] pt-0.5">${gear.description}</p>
      </div>
    `;
  }

  public updateDisplays() {
    const jd = this.kinematics.getJulianDay();
    const dateDisp = document.getElementById('date-display');
    const jdnDisp = document.getElementById('jdn-display');

    if (dateDisp && jdnDisp) {
      // JDN to Gregorian / Julian approximation
      const z = Math.floor(jd + 0.5);
      const a = Math.floor((z - 1867216.25) / 36524.25);
      const b = z + 1 + a - Math.floor(a / 4);
      const c = b + 1524;
      const d = Math.floor((c - 122.1) / 365.25);
      const e = Math.floor(365.25 * d);
      const g = Math.floor((c - e) / 30.6001);
      const day = c - e - Math.floor(30.6001 * g);
      const month = g < 14 ? g - 1 : g - 13;
      const year = month > 2 ? d - 4716 : d - 4715;

      const era = year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
      dateDisp.innerText = `${era}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      jdnDisp.innerText = jd.toFixed(2);
    }

    this.updateTabContent();
  }

  private attachEventListeners() {
    // Play / Pause
    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        this.isPlaying = !this.isPlaying;
        btnPlay.innerText = this.isPlaying ? '❚❚ Pause Crank' : '▶ Play Crank';
        btnPlay.classList.toggle('bg-amber-600', !this.isPlaying);
        btnPlay.classList.toggle('bg-emerald-600', this.isPlaying);
      });
    }

    // Direction buttons
    const btnRev = document.getElementById('btn-reverse');
    const btnFwd = document.getElementById('btn-forward');
    if (btnRev) btnRev.addEventListener('click', () => { this.playbackDirection = -1; });
    if (btnFwd) btnFwd.addEventListener('click', () => { this.playbackDirection = 1; });

    // Speed select
    const speedSelect = document.getElementById('speed-select') as HTMLSelectElement;
    if (speedSelect) {
      speedSelect.addEventListener('change', () => {
        this.playbackSpeedDaysPerSec = parseFloat(speedSelect.value) || 10;
      });
    }

    // Reset to now
    const btnNow = document.getElementById('btn-reset-now');
    if (btnNow) {
      btnNow.addEventListener('click', () => {
        this.kinematics.setJulianDay(2461346.5); // 2026-11-01
        this.updateDisplays();
      });
    }

    // Drive selector
    const driveSelect = document.getElementById('drive-select') as HTMLSelectElement;
    if (driveSelect) {
      driveSelect.addEventListener('change', () => {
        this.kinematics.setDriveMode(driveSelect.value as DriveMode);
      });
    }

    // Tier selector
    const tierSelect = document.getElementById('tier-select') as HTMLSelectElement;
    if (tierSelect) {
      tierSelect.addEventListener('change', () => {
        this.kinematics.setTier(tierSelect.value as FeasibilityTier);
      });
    }

    // Latitude selector
    const latSelect = document.getElementById('latitude-select') as HTMLSelectElement;
    if (latSelect) {
      latSelect.addEventListener('change', () => {
        const lat = parseFloat(latSelect.value) || 36.43;
        this.kinematics.setLatitude(lat);
        this.updateDisplays();
      });
    }

    // Gong mute
    const btnGongMute = document.getElementById('btn-gong-mute');
    if (btnGongMute) {
      btnGongMute.addEventListener('click', () => {
        this.gong.enabled = !this.gong.enabled;
        btnGongMute.innerText = this.gong.enabled ? '🔔 Chime: ON' : '🔕 Chime: OFF';
      });
    }

    // Tabs
    this.container.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('.tab-btn').forEach(b => {
          b.classList.remove('border-amber-500', 'text-amber-400');
          b.classList.add('border-transparent', 'text-slate-400');
        });
        btn.classList.add('border-amber-500', 'text-amber-400');
        btn.classList.remove('border-transparent', 'text-slate-400');
        this.activeTab = (btn as HTMLElement).dataset.tab || 'sky';
        this.updateTabContent();
      });
    });
  }
}
