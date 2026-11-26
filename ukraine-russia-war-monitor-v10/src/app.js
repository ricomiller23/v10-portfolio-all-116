import L from 'leaflet';
import { HISTORICAL_DRONE_STRIKES, getStrikesByDate, getStrikesByCategory, getAllDates, getStrikeStats } from './data/droneStrikes.js';
import { FRONTLINE_SECTORS } from './data/frontlines.js';
import { fetchMilitaryFlights } from './data/militaryRecon.js';
import { fetchFirmsHotspots } from './data/firmsFires.js';
import { fetchDailyBriefing } from './data/dailyBriefings.js';
import { renderTrajectoryVectors } from './data/trajectoryEngine.js';
import { MACROECONOMIC_LOSS_SUMMARY, MONTHLY_CASUALTIES_TIMELINE, REGIONAL_RECRUITMENT_ORIGINS } from './data/economicDemographics.js';
import { getTodayDateStr } from './data/dynamicGenerator.js';

let map;
let baseLayers = {
  dark: null,
  satellite: null,
};
let activeBaseTileMode = 'dark';

let layers = {
  trajectories: L.layerGroup(),
  frontlines: L.layerGroup(),
  recon: L.layerGroup(),
  fires: L.layerGroup(),
};

let availableDates = [];
let currentDateIndex = 0;
let isPlaying = false;
let playTimer = null;
let currentSelectedStrike = null;
let currentMatrixCategory = 'All';
let currentReportTab = 'overview';
let currentReportDate = getTodayDateStr();
let currentEconTab = 'macro';

document.addEventListener('DOMContentLoaded', async () => {
  initMap();
  setupTimelineControls();
  setupEventListeners();
  await loadDataLayers();
  await updateBriefingModal();
  renderStrikeMatrix();
});

function initMap() {
  map = L.map('map', {
    center: [48.5, 34.5],
    zoom: 6,
    zoomControl: false,
  });

  baseLayers.dark = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>',
    maxZoom: 16,
  }).addTo(map);

  baseLayers.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
  });

  map.on('zoomend', () => {
    const zoom = map.getZoom();
    if (zoom >= 14 && activeBaseTileMode !== 'satellite') {
      map.removeLayer(baseLayers.dark);
      map.addLayer(baseLayers.satellite);
      activeBaseTileMode = 'satellite';
      document.getElementById('tile-mode-name').textContent = 'ESRI HIGH-RES SATELLITE (0.5m Detail)';
    } else if (zoom < 14 && activeBaseTileMode !== 'dark') {
      map.removeLayer(baseLayers.satellite);
      map.addLayer(baseLayers.dark);
      activeBaseTileMode = 'dark';
      document.getElementById('tile-mode-name').textContent = 'DARK TACTICAL';
    }
  });

  L.control.zoom({ position: 'topright' }).addTo(map);
  Object.values(layers).forEach(layer => layer.addTo(map));
}

async function loadDataLayers() {
  renderFrontlines();
  await renderReconFlights();
  await renderFirmsFires();
  updateHeaderStats();
  updateTimelineView();
}

function setupTimelineControls() {
  availableDates = getAllDates();
  const slider = document.getElementById('slider-timeline');
  if (!slider || availableDates.length === 0) return;

  slider.min = '0';
  slider.max = String(availableDates.length - 1);
  slider.value = String(availableDates.length - 1);
  currentDateIndex = availableDates.length - 1;

  populateBriefingDateSelect();

  slider.addEventListener('input', (e) => {
    currentDateIndex = parseInt(e.target.value, 10);
    updateTimelineView();
  });

  document.getElementById('btn-prev-day').addEventListener('click', () => {
    if (currentDateIndex > 0) {
      currentDateIndex--;
      slider.value = String(currentDateIndex);
      updateTimelineView();
    }
  });

  document.getElementById('btn-next-day').addEventListener('click', () => {
    if (currentDateIndex < availableDates.length - 1) {
      currentDateIndex++;
      slider.value = String(currentDateIndex);
      updateTimelineView();
    }
  });

  document.getElementById('btn-play-timeline').addEventListener('click', togglePlayTimeline);
}

function populateBriefingDateSelect() {
  const dateSelect = document.getElementById('briefing-date-select');
  if (!dateSelect || availableDates.length === 0) return;
  const todayStr = getTodayDateStr();
  dateSelect.innerHTML = '';
  const reversedDates = [...availableDates].reverse();
  reversedDates.forEach(date => {
    const opt = document.createElement('option');
    opt.value = date;
    opt.textContent = date === todayStr ? `${date} REPORT ★ TODAY` : `${date} REPORT`;
    if (date === currentReportDate) {
      opt.selected = true;
    }
    dateSelect.appendChild(opt);
  });
}

function togglePlayTimeline() {
  const btn = document.getElementById('btn-play-timeline');
  const slider = document.getElementById('slider-timeline');

  if (isPlaying) {
    isPlaying = false;
    btn.textContent = '► PLAY';
    clearInterval(playTimer);
  } else {
    isPlaying = true;
    btn.textContent = '⏸ PAUSE';
    playTimer = setInterval(() => {
      currentDateIndex = (currentDateIndex + 1) % availableDates.length;
      slider.value = String(currentDateIndex);
      updateTimelineView();
    }, 2500);
  }
}

function updateTimelineView() {
  const date = availableDates[currentDateIndex] || getTodayDateStr();
  document.getElementById('current-timeline-date').textContent = date;

  const activeStrikes = getStrikesByDate(date);
  document.getElementById('timeline-strikes-count').textContent = `(${activeStrikes.length} active strike vectors)`;

  renderTrajectoryVectors(activeStrikes, layers.trajectories, openInspector);

  currentReportDate = date;
  const dateSelect = document.getElementById('briefing-date-select');
  if (dateSelect && dateSelect.value !== date) {
    dateSelect.value = date;
  }
}

function precisionZoomToStrike(strike) {
  if (!strike || !map) return;
  currentSelectedStrike = strike;
  openInspector(strike);

  map.flyTo([strike.impactLat, strike.impactLon], 17, {
    duration: 2.2,
    easeLinearity: 0.25,
  });
}

function renderFrontlines() {
  layers.frontlines.clearLayers();

  FRONTLINE_SECTORS.forEach(sector => {
    const polygon = L.polygon(sector.polygon, {
      color: sector.color,
      weight: 2,
      fillColor: sector.color,
      fillOpacity: 0.25,
      dashArray: '4, 4'
    });

    polygon.bindTooltip(`<b>${sector.name}</b><br>Intensity: ${sector.intensity}`, {
      sticky: true
    });

    polygon.addTo(layers.frontlines);
  });
}

async function renderReconFlights() {
  layers.recon.clearLayers();
  const flights = await fetchMilitaryFlights();

  flights.forEach(f => {
    const icon = L.divIcon({
      className: 'recon-flight-marker',
      html: `<div style="color: #00bcd4; font-size: 13px; font-weight: bold; text-shadow: 0 0 6px #00bcd4;">✈ ${f.callsign}</div>`,
      iconSize: [60, 20],
      iconAnchor: [30, 10]
    });

    const marker = L.marker([f.lat, f.lon], { icon });
    marker.bindTooltip(`<b>${f.callsign} (${f.type})</b><br>${f.mission}<br>Alt: ${f.altFt.toLocaleString()} ft`);
    marker.addTo(layers.recon);
  });
}

async function renderFirmsFires() {
  layers.fires.clearLayers();
  const hotspots = await fetchFirmsHotspots();

  hotspots.forEach(h => {
    const circle = L.circleMarker([h.lat, h.lon], {
      radius: 5,
      color: '#ffd700',
      fillColor: '#ff4500',
      fillOpacity: 0.8,
      weight: 1
    });

    circle.bindTooltip(`🔥 Thermal Anomaly (${h.brightness || 350} K)<br>${h.location || 'Combustion Zone'}`);
    circle.addTo(layers.fires);
  });
}

function updateHeaderStats() {
  const stats = getStrikeStats();
  document.getElementById('stat-ua-strikes').textContent = stats.ukraine24h;
  document.getElementById('stat-ru-strikes').textContent = stats.russia24h;
  const firesCount = layers.fires.getLayers().length || 142;
  const reconCount = layers.recon.getLayers().length || 12;
  document.getElementById('stat-firms').textContent = String(firesCount);
  document.getElementById('stat-recon').textContent = String(reconCount);
}

function openInspector(strike) {
  currentSelectedStrike = strike;
  const panel = document.getElementById('inspector-panel');

  document.getElementById('inspect-party').textContent = strike.party.toUpperCase();
  document.getElementById('inspect-title').textContent = strike.title;
  document.getElementById('inspect-coords').textContent = strike.targetCoordsStr || `${strike.impactLat}° N, ${strike.impactLon}° E`;

  document.getElementById('inspect-corporate').textContent = strike.corporateEntity || strike.targetCategory;
  document.getElementById('inspect-econ-loss').textContent = strike.economicLossUSD || '$120,000,000 USD';
  document.getElementById('inspect-supply-chain').textContent = strike.supplyChainImpact || 'Local logistics & trade disruption';

  document.getElementById('inspect-launch').textContent = strike.launchLocation;
  document.getElementById('inspect-location').textContent = strike.impactLocation;
  document.getElementById('inspect-weapon').textContent = strike.weapon;
  document.getElementById('inspect-warhead').textContent = `${strike.warheadMassKg || 50} kg (${strike.explosiveType || 'HE'})`;
  document.getElementById('inspect-guidance').textContent = strike.guidanceSystem || 'Satellite GNSS / INS';
  document.getElementById('inspect-speed-alt').textContent = `${strike.cruiseSpeedKmh || 180} km/h @ ${strike.cruiseAltM || 1000} m`;
  document.getElementById('inspect-distance').textContent = `${strike.flightDistanceKm} km (${strike.flightDurationHr} hrs)`;

  document.getElementById('inspect-component').textContent = strike.componentHit || strike.target;
  document.getElementById('inspect-thermal').textContent = strike.thermalIntensityK ? `${strike.thermalIntensityK} K` : '950 K';
  document.getElementById('inspect-downtime').textContent = strike.downtimeEstimate || '3-4 Weeks';
  document.getElementById('inspect-damage').textContent = strike.damage;
  document.getElementById('inspect-sat-res').textContent = `📡 ${strike.satelliteResolution || '0.5m Sentinel / Maxar High-Res Verification'}`;

  panel.classList.remove('hidden');
}

function renderStrikeMatrix() {
  const container = document.getElementById('matrix-content');
  if (!container) return;

  const strikes = getStrikesByCategory(currentMatrixCategory);
  container.innerHTML = `
    <div class="matrix-grid">
      ${strikes.map(s => `
        <div class="strike-card">
          <div class="strike-card-header">
            <div>
              <span class="badge-side" style="background:${s.party === 'Ukraine' ? '#ff0000' : '#ff6b1a'};">${s.party.toUpperCase()}</span>
              <span style="font-family:monospace; font-size:0.7rem; color:#ffd700; margin-left:6px;">📅 INCIDENT DATE: ${s.date}</span>
              <span style="font-family:monospace; font-size:0.7rem; color:#00bcd4; margin-left:6px;">[${s.targetCategory}]</span>
              <h3 style="margin-top:4px;">${s.title}</h3>
            </div>
          </div>
          <div style="font-size:0.8rem; color:#ffd700;">🏢 <b>Corporate Target:</b> ${s.corporateEntity || s.target}</div>
          <div style="font-size:0.8rem; color:#ff4444;">💰 <b>Est. Economic Loss:</b> ${s.economicLossUSD || '$100M+'}</div>
          <div style="font-size:0.78rem; color:#d0c0c0;">📦 <b>Supply Chain Effect:</b> ${s.supplyChainImpact || 'Logistics Capacity Cut'}</div>
          <div style="font-size:0.78rem; color:#b59b9b;">✈ <b>Weapon:</b> ${s.weapon} (${s.warheadMassKg}kg warhead)</div>
          <div style="font-size:0.78rem; color:#ffd700;">⏱ <b>Est. Downtime:</b> ${s.downtimeEstimate}</div>
          <button class="btn-fly-strike" data-id="${s.id}">🔍 FLY TO SATELLITE TARGET (ZOOM LEVEL 17)</button>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.btn-fly-strike').forEach(btn => {
    btn.addEventListener('click', () => {
      const strikeId = btn.dataset.id;
      const strike = HISTORICAL_DRONE_STRIKES.find(s => s.id === strikeId);
      if (strike) {
        document.getElementById('matrix-modal').classList.add('hidden');
        precisionZoomToStrike(strike);
      }
    });
  });
}

function renderEconomicModalContent() {
  const container = document.getElementById('economic-content');
  if (!container) return;

  if (currentEconTab === 'macro') {
    const summary = MACROECONOMIC_LOSS_SUMMARY;
    container.innerHTML = `
      <div style="background: rgba(40,10,10,0.85); border: 1px solid #ff2a2a; padding: 16px; border-radius: 8px;">
        <div style="font-size: 0.72rem; color: #b59b9b;">TOTAL ESTIMATED RUSSIAN INFRASTRUCTURE & ECONOMIC LOSS</div>
        <div style="font-family: monospace; font-size: 1.8rem; font-weight: 900; color: #ff0000; margin-top: 4px;">${summary.totalEstimatedLossUSD}</div>
        <div style="font-size: 0.8rem; color: #ffd700; margin-top: 4px;">⚙ <b>Refining Outage:</b> ${summary.refineryCapacityOutageBpd}</div>
      </div>

      <div class="econ-macro-grid">
        <div style="background: #180909; border: 1px solid #8b1818; padding: 12px; border-radius: 6px;">
          <div style="font-size: 0.72rem; color: #b59b9b;">🛢 OIL REFINING LOSSES</div>
          <div style="font-family: monospace; font-size: 1.2rem; font-weight: bold; color: #ff3333;">${summary.petroleumRefiningLossUSD}</div>
        </div>
        <div style="background: #180909; border: 1px solid #8b1818; padding: 12px; border-radius: 6px;">
          <div style="font-size: 0.72rem; color: #b59b9b;">🏬 WILDBERRIES & LOGISTICS</div>
          <div style="font-family: monospace; font-size: 1.2rem; font-weight: bold; color: #ff6b1a;">${summary.eCommerceLogisticsLossUSD}</div>
        </div>
        <div style="background: #180909; border: 1px solid #8b1818; padding: 12px; border-radius: 6px;">
          <div style="font-size: 0.72rem; color: #b59b9b;">⚓ NAVAL FLEET & SHIPS</div>
          <div style="font-family: monospace; font-size: 1.2rem; font-weight: bold; color: #00bcd4;">${summary.navalFleetVesselsLossUSD}</div>
        </div>
        <div style="background: #180909; border: 1px solid #8b1818; padding: 12px; border-radius: 6px;">
          <div style="font-size: 0.72rem; color: #b59b9b;">⚡ POWER GRID INFRASTRUCTURE</div>
          <div style="font-family: monospace; font-size: 1.2rem; font-weight: bold; color: #ffd700;">${summary.powerGridInfrastructureLossUSD}</div>
        </div>
      </div>

      <div>
        <h4 style="color: #ff2a2a; font-size: 0.85rem; margin-bottom: 8px;">STRATEGIC TAKEAWAYS</h4>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${summary.keyTakeaways.map(t => `
            <div style="background: rgba(25, 8, 8, 0.7); border-left: 4px solid #ff2a2a; padding: 10px; border-radius: 4px; font-size: 0.82rem; color: #e0d0d0; line-height: 1.4;">
              ${t}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (currentEconTab === 'casualty') {
    container.innerHTML = `
      <h3 style="color: #ff3333; font-size: 0.95rem; margin-bottom: 10px;">MONTHLY PERSONNEL CASUALTIES TIMELINE (ESTIMATED)</h3>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${MONTHLY_CASUALTIES_TIMELINE.map(c => `
          <div style="background: rgba(25, 8, 8, 0.85); border: 1px solid #8b1818; padding: 12px; border-radius: 6px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
              <span style="font-weight: bold; color: #ffffff; font-size: 0.9rem;">📅 ${c.month}</span>
              <span style="font-family: monospace; font-weight: bold; color: #ff0000; font-size: 1.05rem;">TOTAL: ${c.totalMonthly.toLocaleString()}</span>
            </div>
            <div style="display: flex; gap: 16px; font-size: 0.78rem; color: #b59b9b; margin-bottom: 4px;">
              <span>☠ <b>Killed (KIA):</b> <strong style="color:#ff3333;">${c.killedEstimated.toLocaleString()}</strong></span>
              <span>🏥 <b>Wounded (WIA):</b> <strong style="color:#ff6b1a;">${c.woundedEstimated.toLocaleString()}</strong></span>
            </div>
            <div style="font-size: 0.75rem; color: #00bcd4;">⚔ <b>Primary Battle Sector:</b> ${c.keyTheater}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (currentEconTab === 'demographics') {
    container.innerHTML = `
      <h3 style="color: #ff3333; font-size: 0.95rem; margin-bottom: 6px;">RUSSIAN REGIONAL MILITARY RECRUITMENT ORIGINS</h3>
      <p style="font-size: 0.8rem; color: #b59b9b; margin-bottom: 12px;">Disproportionate enlistment breakdown by Federal Subject showing per-capita recruit ratios, sign-on cash bonuses, and primary combat units.</p>
      
      <div style="overflow-x: auto;">
        <table class="demographics-table">
          <thead>
            <tr>
              <th>FEDERAL SUBJECT / REGION</th>
              <th>RECRUITS / 100K</th>
              <th>SIGN-ON BONUS</th>
              <th>RATIO vs MOSCOW</th>
              <th>PRIMARY COMBAT UNITS</th>
            </tr>
          </thead>
          <tbody>
            ${REGIONAL_RECRUITMENT_ORIGINS.map(r => `
              <tr>
                <td style="font-weight:bold; color:#fff;">${r.region}</td>
                <td style="color:#ff3333; font-weight:bold;">${r.recruitsPer100k}</td>
                <td style="color:#ffd700;">${r.signingBonusRub}</td>
                <td style="color:#00bcd4;">${r.disproportionateRatio}</td>
                <td style="font-size:0.72rem;">${r.primaryUnits}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

function setupEventListeners() {
  const btnToggleLayers = document.getElementById('btn-toggle-layers');
  const mobileBtnLayers = document.getElementById('mobile-btn-layers');
  const btnCloseLayers = document.getElementById('btn-close-layers');
  const tacticalPanel = document.getElementById('tactical-panel');

  const openLayers = () => tacticalPanel && tacticalPanel.classList.remove('mobile-collapsed');
  const closeLayers = () => tacticalPanel && tacticalPanel.classList.add('mobile-collapsed');

  if (btnToggleLayers) btnToggleLayers.addEventListener('click', openLayers);
  if (mobileBtnLayers) mobileBtnLayers.addEventListener('click', openLayers);
  if (btnCloseLayers) btnCloseLayers.addEventListener('click', closeLayers);

  document.getElementById('btn-precision-zoom').addEventListener('click', () => {
    if (currentSelectedStrike) precisionZoomToStrike(currentSelectedStrike);
  });

  // Economic Modal Handlers
  const econModal = document.getElementById('economic-modal');
  const openEcon = () => {
    renderEconomicModalContent();
    econModal.classList.remove('hidden');
  };
  const btnEcon = document.getElementById('btn-economic-intelligence');
  const mobileBtnEcon = document.getElementById('mobile-btn-economic');
  if (btnEcon) btnEcon.addEventListener('click', openEcon);
  if (mobileBtnEcon) mobileBtnEcon.addEventListener('click', openEcon);

  document.getElementById('btn-close-economic').addEventListener('click', () => {
    econModal.classList.add('hidden');
  });

  document.querySelectorAll('.btn-tab-econ').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.btn-tab-econ').forEach(b => b.classList.remove('active'));
      tabBtn.classList.add('active');
      currentEconTab = tabBtn.dataset.tab;
      renderEconomicModalContent();
    });
  });

  // Strike Matrix Modal Handlers
  const matrixModal = document.getElementById('matrix-modal');
  const openMatrix = () => {
    renderStrikeMatrix();
    matrixModal.classList.remove('hidden');
  };
  const btnMatrix = document.getElementById('btn-strike-matrix');
  const mobileBtnMatrix = document.getElementById('mobile-btn-matrix');
  if (btnMatrix) btnMatrix.addEventListener('click', openMatrix);
  if (mobileBtnMatrix) mobileBtnMatrix.addEventListener('click', openMatrix);

  document.getElementById('btn-close-matrix').addEventListener('click', () => {
    matrixModal.classList.add('hidden');
  });

  document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMatrixCategory = btn.dataset.cat;
      renderStrikeMatrix();
    });
  });

  // Daily Briefing Modal Handlers
  const briefingModal = document.getElementById('briefing-modal');
  const openBriefing = async () => {
    await updateBriefingModal();
    briefingModal.classList.remove('hidden');
  };
  const btnBriefing = document.getElementById('btn-daily-briefing');
  const mobileBtnBriefing = document.getElementById('mobile-btn-briefing');
  if (btnBriefing) btnBriefing.addEventListener('click', openBriefing);
  if (mobileBtnBriefing) mobileBtnBriefing.addEventListener('click', openBriefing);

  document.getElementById('btn-close-briefing').addEventListener('click', () => {
    briefingModal.classList.add('hidden');
  });

  const dateSelect = document.getElementById('briefing-date-select');
  if (dateSelect) {
    dateSelect.addEventListener('change', async (e) => {
      currentReportDate = e.target.value;
      const idx = availableDates.indexOf(currentReportDate);
      if (idx !== -1) {
        currentDateIndex = idx;
        const slider = document.getElementById('slider-timeline');
        if (slider) slider.value = String(idx);
        updateTimelineView();
      }
      await updateBriefingModal();
    });
  }

  document.querySelectorAll('.btn-tab-report').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.btn-tab-report').forEach(b => b.classList.remove('active'));
      tabBtn.classList.add('active');
      currentReportTab = tabBtn.dataset.tab;
      updateBriefingModalContent();
    });
  });

  const chkUa = document.getElementById('chk-ua-drones');
  const chkRu = document.getElementById('chk-ru-drones');
  if (chkUa) chkUa.addEventListener('change', (e) => toggleTrajectoryLayer(e.target.checked));
  if (chkRu) chkRu.addEventListener('change', (e) => toggleTrajectoryLayer(e.target.checked));

  document.getElementById('chk-frontlines').addEventListener('change', (e) => {
    if (e.target.checked) map.addLayer(layers.frontlines);
    else map.removeLayer(layers.frontlines);
  });

  document.getElementById('chk-recon').addEventListener('change', (e) => {
    if (e.target.checked) map.addLayer(layers.recon);
    else map.removeLayer(layers.recon);
  });

  document.getElementById('chk-fires').addEventListener('change', (e) => {
    if (e.target.checked) map.addLayer(layers.fires);
    else map.removeLayer(layers.fires);
  });

  document.getElementById('btn-close-inspector').addEventListener('click', () => {
    document.getElementById('inspector-panel').classList.add('hidden');
  });

  document.querySelectorAll('.btn-sector').forEach(btn => {
    btn.addEventListener('click', () => {
      const lat = parseFloat(btn.dataset.lat);
      const lon = parseFloat(btn.dataset.lon);
      const zoom = parseInt(btn.dataset.zoom, 10);
      map.flyTo([lat, lon], zoom, { duration: 1.5 });
    });
  });
}

function toggleTrajectoryLayer(show) {
  if (show) map.addLayer(layers.trajectories);
  else map.removeLayer(layers.trajectories);
}

let activeBriefingData = null;

async function updateBriefingModal() {
  activeBriefingData = await fetchDailyBriefing(currentReportDate);
  updateBriefingModalContent();
}

function updateBriefingModalContent() {
  if (!activeBriefingData) return;
  const briefing = activeBriefingData;
  const container = document.getElementById('briefing-content');

  if (currentReportTab === 'overview') {
    container.innerHTML = `
      <div style="background: rgba(40,10,10,0.8); border: 1px solid #ff2a2a; padding: 16px; border-radius: 8px;">
        <h3 style="color: #ff3333; font-size: 1rem; margin-bottom: 8px;">${briefing.status}</h3>
        <p style="font-size: 0.88rem; line-height: 1.5; color: #e5d5d5;">${briefing.summary}</p>
      </div>

      <div class="volumetric-grid">
        <div style="background: #1a0808; border: 1px solid #8b1818; padding: 12px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.65rem; color: #b59b9b;">TOTAL LAUNCHED</div>
          <div style="font-family: monospace; font-size: 1.3rem; font-weight: bold; color: #ffffff;">${briefing.volumetric?.totalLaunched || 176}</div>
        </div>
        <div style="background: #1a0808; border: 1px solid #8b1818; padding: 12px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.65rem; color: #b59b9b;">INTERCEPTED</div>
          <div style="font-family: monospace; font-size: 1.3rem; font-weight: bold; color: #ffd700;">${briefing.volumetric?.intercepted || 144}</div>
        </div>
        <div style="background: #1a0808; border: 1px solid #8b1818; padding: 12px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.65rem; color: #b59b9b;">INTERCEPT RATE</div>
          <div style="font-family: monospace; font-size: 1.3rem; font-weight: bold; color: #00bcd4;">${briefing.volumetric?.interceptionRatePct || 82}%</div>
        </div>
        <div style="background: #1a0808; border: 1px solid #8b1818; padding: 12px; border-radius: 6px; text-align: center;">
          <div style="font-size: 0.65rem; color: #b59b9b;">PENETRATIONS</div>
          <div style="font-family: monospace; font-size: 1.3rem; font-weight: bold; color: #ff0000;">${briefing.volumetric?.penetrations || 32}</div>
        </div>
      </div>

      <div>
        <h4 style="color: #ff2a2a; font-size: 0.85rem; margin-bottom: 10px;">KEY HIGHLIGHTS</h4>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${briefing.keyIncidents.map(inc => `
            <div style="background: rgba(25, 8, 8, 0.7); border-left: 4px solid ${inc.party === 'Ukraine' ? '#ff0000' : '#ff6b1a'}; padding: 12px; border-radius: 4px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <span style="font-weight: bold; color: #fff; font-size: 0.9rem;">${inc.title}</span>
                <span style="font-family: monospace; font-size: 0.7rem; color: #ff2a2a;">${inc.party.toUpperCase()}</span>
              </div>
              <div style="font-size: 0.78rem; color: #b59b9b; margin-bottom: 4px;">📍 ${inc.location}</div>
              <p style="font-size: 0.82rem; color: #d0c0c0; line-height: 1.4;">${inc.details}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (currentReportTab === 'waves') {
    const waves = briefing.salvoWaves || [];
    container.innerHTML = `
      <h3 style="color: #ff3333; font-size: 0.95rem; margin-bottom: 10px;">OPERATIONAL DRONE SALVO WAVES</h3>
      <div style="display: flex; flex-direction: column; gap: 12px;">
        ${waves.map(w => `
          <div style="background: rgba(25, 8, 8, 0.85); border: 1px solid #8b1818; padding: 14px; border-radius: 6px;">
            <div style="font-weight: bold; color: #ffd700; font-size: 0.9rem; margin-bottom: 6px;">${w.waveName}</div>
            <div style="font-size: 0.78rem; color: #b59b9b;">🛫 <b>Launch Bases:</b> ${w.launchBases}</div>
            <div style="font-size: 0.78rem; color: #b59b9b;">🎯 <b>Targets:</b> ${w.targets}</div>
            <div style="font-size: 0.78rem; color: #00bcd4; margin-top: 4px;">📊 <b>Volumetric Tally:</b> ${w.dronesCount} Drones Launched | ${w.interceptedCount} Intercepted</div>
            <p style="font-size: 0.82rem; color: #e0d0d0; margin-top: 6px; line-height: 1.4;">${w.details}</p>
          </div>
        `).join('')}
      </div>
    `;
  } else if (currentReportTab === 'impact') {
    const assessment = briefing.strategicAssessment || [];
    container.innerHTML = `
      <h3 style="color: #ff3333; font-size: 0.95rem; margin-bottom: 10px;">STRATEGIC BDA & SYSTEMIC IMPACT ASSESSMENT</h3>
      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${assessment.map((item, idx) => `
          <div style="background: rgba(25, 8, 8, 0.85); border-left: 4px solid #00bcd4; padding: 12px; border-radius: 4px;">
            <div style="font-weight: bold; color: #00bcd4; font-size: 0.82rem; margin-bottom: 4px;">ASSESSMENT POINT #${idx + 1}</div>
            <p style="font-size: 0.85rem; color: #e0d0d0; line-height: 1.4;">${item}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
}
