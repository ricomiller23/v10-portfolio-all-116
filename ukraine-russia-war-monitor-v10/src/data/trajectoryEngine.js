/**
 * Trajectory Vector Arc & Flight Path Generator for High-Density Swarms
 */

/**
 * Generate a curved Bezier arc between two geographic points for realistic flight visualization
 * @param {[number, number]} start [lat, lon]
 * @param {[number, number]} end [lat, lon]
 * @param {number} numPoints Number of interpolated points
 * @returns {Array<[number, number]>} Curve coordinates
 */
export function generateTrajectoryArc(start, end, numPoints = 40) {
  const [lat1, lon1] = start;
  const [lat2, lon2] = end;

  const midLat = (lat1 + lat2) / 2;
  const midLon = (lon1 + lon2) / 2;

  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  const dist = Math.sqrt(dLat * dLat + dLon * dLon);
  const curvature = Math.min(1.5, dist * 0.15);

  const controlLat = midLat + curvature * (-dLon / (dist || 1));
  const controlLon = midLon + curvature * (dLat / (dist || 1));

  const points = [];
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * controlLat + t * t * lat2;
    const lon = (1 - t) * (1 - t) * lon1 + 2 * (1 - t) * t * controlLon + t * t * lon2;
    points.push([lat, lon]);
  }
  return points;
}

/**
 * Render trajectory flight vector arcs, launch markers, air defense intercepts, and impact bursts
 * @param {Array} strikes Strike objects
 * @param {object} layerGroup Target Leaflet layer group
 * @param {Function} onSelectStrike Callback when vector or detonation is clicked
 */
export function renderTrajectoryVectors(strikes, layerGroup, onSelectStrike) {
  if (typeof window === 'undefined' || !layerGroup || typeof layerGroup.clearLayers !== 'function') {
    return;
  }

  const L = window.L || (typeof window !== 'undefined' ? window.L : null);
  if (!L) return;

  layerGroup.clearLayers();

  strikes.forEach(strike => {
    const isUA = strike.party === 'Ukraine';
    const isIntercepted = strike.intercepted === true;
    const isFPV = strike.targetCategory === 'Frontline Combat';

    let color = isUA ? '#ff0000' : '#ff6b1a';
    if (isIntercepted) color = '#ffd700';

    // Category-specific trajectory colors for UA strikes
    if (isUA && !isIntercepted) {
      const cat = strike.targetCategory || '';
      if (cat === 'E-Commerce & Warehouses') color = '#ff6b1a';       // Wildberries — orange
      if (cat === 'Refinery' || cat === 'Fuel Depots & Storage') color = '#ffd700'; // Oil — yellow
      if (cat === 'Maritime & Naval Ships') color = '#00bcd4';        // Naval — cyan
      if (cat === 'LNG & Export Terminals') color = '#00ff88';        // LNG — green
      if (cat === 'Frontline Combat') color = '#ff0000';              // FPV — red
    }

    const start = [strike.launchLat, strike.launchLon];
    const end = [strike.impactLat, strike.impactLon];
    const arcPoints = generateTrajectoryArc(start, end, isFPV ? 15 : 40);

    // 1. Flight Trajectory Arc Polyline
    const polyline = L.polyline(arcPoints, {
      color: color,
      weight: isFPV ? 1.5 : (isIntercepted ? 2 : 3),
      opacity: isFPV ? 0.6 : 0.85,
      dashArray: isIntercepted ? '4, 4' : '6, 6',
      className: isUA ? 'trajectory-arc-ua' : 'trajectory-arc-ru'
    });

    polyline.on('click', () => {
      if (onSelectStrike) onSelectStrike(strike);
    });

    const statusBadge = isIntercepted
      ? `<span style="color:#ffd700; font-weight:bold;">🛡️ INTERCEPTED BY ${strike.interceptorType || 'AIR DEFENSE'}</span>`
      : `<span style="color:#ff2a2a; font-weight:bold;">💥 IMPACT / DETONATION</span>`;

    polyline.bindTooltip(`<b>✈ ${strike.weapon}</b> (${strike.party})<br>${statusBadge}<br>${strike.launchLocation} ➔ ${strike.impactLocation}<br>Distance: ${strike.flightDistanceKm} km`, {
      sticky: true
    });

    polyline.addTo(layerGroup);

    // 2. Launch Origin Marker (Only for non-FPV or major strikes to prevent clutter)
    if (!isFPV) {
      const launchIcon = L.divIcon({
        className: 'launch-site-marker',
        html: `<div style="background: rgba(10,10,10,0.85); border: 1px solid ${color}; color: #fff; font-size: 10px; padding: 2px 5px; border-radius: 4px; font-weight: bold; white-space: nowrap;">🛫 LAUNCH: ${strike.party}</div>`,
        iconSize: [110, 20],
        iconAnchor: [55, 10]
      });
      const launchMarker = L.marker(start, { icon: launchIcon });
      launchMarker.on('click', () => onSelectStrike && onSelectStrike(strike));
      launchMarker.addTo(layerGroup);
    }

    // 3. Impact Point vs Air Defense Intercept Marker
    if (isIntercepted) {
      const interceptIcon = L.divIcon({
        className: 'intercept-marker',
        html: `<div style="background: rgba(40,30,0,0.9); border: 1px solid #ffd700; color: #ffd700; font-size: 11px; padding: 2px 6px; border-radius: 10px; font-weight: bold;">🛡️ DOWNED</div>`,
        iconSize: [65, 20],
        iconAnchor: [32, 10]
      });
      const interceptMarker = L.marker(end, { icon: interceptIcon });
      interceptMarker.on('click', () => onSelectStrike && onSelectStrike(strike));
      interceptMarker.bindTooltip(`<b>🛡️ AIR DEFENSE INTERCEPTION</b><br>${strike.interceptorType}<br>Drone neutralized over ${strike.impactLocation}`);
      interceptMarker.addTo(layerGroup);
    } else {
      const impactIconClass = isUA ? 'strike-marker-ukraine' : 'strike-marker-russia';
      const impactIcon = L.divIcon({
        className: impactIconClass,
        iconSize: isFPV ? [10, 10] : [18, 18],
        iconAnchor: isFPV ? [5, 5] : [9, 9]
      });
      const impactMarker = L.marker(end, { icon: impactIcon });
      impactMarker.on('click', () => onSelectStrike && onSelectStrike(strike));
      impactMarker.bindTooltip(`<b>💥 DETONATION</b><br>${strike.title}<br>${strike.impactLocation}`);
      impactMarker.addTo(layerGroup);
    }
  });
}
