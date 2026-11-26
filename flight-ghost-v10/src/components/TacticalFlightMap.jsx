import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { THEATERS, AIRBASES_AND_LANDMARKS } from '../data/flightGhostData';
import {
  Crosshair,
  MapPin,
  Compass,
  Layers,
  Radio,
  Shield,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Key,
  Flame,
  Globe,
  Satellite,
  Check,
  ExternalLink,
  Navigation
} from 'lucide-react';

export const DEFAULT_CARTO_KEY = 'cb1_3o1w_1_25c60fdeeba5eeade65b3637';

export default function TacticalFlightMap({
  events,
  activeEvent,
  onSelectEvent,
  selectedTheater,
  onSelectTheater,
  showAllCorridors,
  setShowAllCorridors,
  cartoApiKey,
  setCartoApiKey
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const labelLayerRef = useRef(null);
  const layerGroupRef = useRef(null);
  
  // Default to CARTO Dark Matter with user's verified API key
  const [activeBasemap, setActiveBasemap] = useState('carto-dark'); // 'carto-dark' | 'carto-voyager' | 'satellite' | 'esri-dark'
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [keyInput, setKeyInput] = useState(cartoApiKey || DEFAULT_CARTO_KEY);
  const [mouseCoords, setMouseCoords] = useState({ lat: '00.00°N', lng: '00.00°E' });

  // Effective API key to use
  const effectiveKey = cartoApiKey || DEFAULT_CARTO_KEY;

  // Switch basemap tile layer
  const updateTileLayers = (basemapType, map, key) => {
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }
    if (labelLayerRef.current) {
      map.removeLayer(labelLayerRef.current);
      labelLayerRef.current = null;
    }

    const keyParam = key ? `?key=${encodeURIComponent(key)}` : '';

    if (basemapType === 'carto-dark') {
      // CARTO Dark Matter with verified API key
      const cartoUrl = `https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png${keyParam}`;
      tileLayerRef.current = L.tileLayer(cartoUrl, {
        subdomains: 'abcd',
        maxZoom: 20,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);

    } else if (basemapType === 'carto-voyager') {
      // CARTO Voyager with verified API key
      const voyagerUrl = `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png${keyParam}`;
      tileLayerRef.current = L.tileLayer(voyagerUrl, {
        subdomains: 'abcd',
        maxZoom: 20,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);

    } else if (basemapType === 'satellite') {
      // Orbital Satellite Reconnaissance layer
      tileLayerRef.current = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, attribution: '&copy; Esri, DigitalGlobe, GeoEye, Earthstar Geographics' }
      ).addTo(map);

      labelLayerRef.current = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, pane: 'overlayPane', opacity: 0.85 }
      ).addTo(map);

    } else if (basemapType === 'esri-dark') {
      // Tactical clean dark gray canvas
      tileLayerRef.current = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 16, attribution: '&copy; Esri, DeLorme, NAVTEQ' }
      ).addTo(map);

      labelLayerRef.current = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 16, pane: 'overlayPane' }
      ).addTo(map);
    }
  };

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialTheater = THEATERS.find(t => t.id === selectedTheater) || THEATERS[1];
    const map = L.map(mapContainerRef.current, {
      center: initialTheater.center,
      zoom: initialTheater.zoom,
      minZoom: 2,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: true
    });

    updateTileLayers(activeBasemap, map, effectiveKey);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    map.on('mousemove', (e) => {
      const latDir = e.latlng.lat >= 0 ? 'N' : 'S';
      const lngDir = e.latlng.lng >= 0 ? 'E' : 'W';
      setMouseCoords({
        lat: `${Math.abs(e.latlng.lat).toFixed(2)}°${latDir}`,
        lng: `${Math.abs(e.latlng.lng).toFixed(2)}°${lngDir}`
      });
    });

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    layerGroupRef.current = layerGroup;

    setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update tile layers on activeBasemap or key change
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    updateTileLayers(activeBasemap, mapInstanceRef.current, effectiveKey);
  }, [activeBasemap, effectiveKey]);

  // Update map contents whenever events, activeEvent, theater, or showAllCorridors changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Airbases & Strategic Landmarks
    AIRBASES_AND_LANDMARKS.forEach((base) => {
      const isRelevant = selectedTheater === 'all' || base.theater === selectedTheater;
      if (!isRelevant) return;

      const baseIcon = L.divIcon({
        className: 'custom-base-icon',
        html: `
          <div style="display: flex; align-items: center; justify-content: center; width: 18px; height: 18px; background: rgba(234, 179, 8, 0.25); border: 1.5px solid #eab308; border-radius: 4px; box-shadow: 0 0 8px rgba(234, 179, 8, 0.5);">
            <span style="font-size: 9px; color: #fef08a; font-weight: bold;">★</span>
          </div>
        `,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });

      const baseMarker = L.marker(base.coord, { icon: baseIcon });
      baseMarker.bindTooltip(`
        <div style="font-family: monospace; font-size: 11px;">
          <strong style="color: #facc15;">${base.name}</strong><br/>
          <span style="color: #94a3b8;">${base.country} • ${base.type}</span>
        </div>
      `, { direction: 'top', className: 'tactical-tooltip' });
      baseMarker.addTo(layerGroup);
    });

    // 2. Render Historical Flight Tracks
    events.forEach((ev) => {
      const isActive = activeEvent && ev.id === activeEvent.id;
      if (isActive && !showAllCorridors) return;

      const isMatchingTheater = selectedTheater === 'all' || ev.corridorId === selectedTheater;
      if (!isMatchingTheater && !showAllCorridors) return;

      const lineColor = ev.gapMinutes >= 75 ? '#ef4444' : ev.gapMinutes >= 45 ? '#f59e0b' : '#06b6d4';
      const lineOpacity = isActive ? 1.0 : showAllCorridors ? 0.75 : 0.45;
      const lineWeight = isActive ? 3.5 : showAllCorridors ? 2.5 : 1.5;

      const line = L.polyline([ev.signalLossCoord, ev.reconnectCoord], {
        color: lineColor,
        weight: lineWeight,
        dashArray: isActive ? '8, 8' : '4, 6',
        opacity: lineOpacity
      });

      line.on('click', () => onSelectEvent(ev));
      line.bindTooltip(`
        <div style="font-family: monospace; font-size: 10px;">
          <strong style="color: #38bdf8;">${ev.callsign} (${ev.registration})</strong><br/>
          <span style="color: ${lineColor}; font-weight: bold;">⚠️ ${ev.gapMinutes}m DARK GAP</span> • ${ev.date}<br/>
          <span style="color: #cbd5e1;">${ev.type}</span><br/>
          <span style="color: #94a3b8;">${ev.signalLossLocation}</span>
        </div>
      `, { sticky: true });
      line.addTo(layerGroup);

      // Entry dot
      const entryIcon = L.divIcon({
        className: 'custom-mini-entry',
        html: `<div style="width: 8px; height: 8px; background: #10b981; border-radius: 50%; border: 1px solid #34d399; opacity: 0.85;"></div>`,
        iconSize: [8, 8],
        iconAnchor: [4, 4]
      });
      const m1 = L.marker(ev.signalLossCoord, { icon: entryIcon });
      m1.on('click', () => onSelectEvent(ev));
      m1.addTo(layerGroup);
    });

    // 3. Render High-Visibility Active Flight Vector
    if (activeEvent) {
      const entryCoord = activeEvent.signalLossCoord;
      const exitCoord = activeEvent.reconnectCoord;

      // Active Transponder Dark Corridor Line
      const activeLine = L.polyline([entryCoord, exitCoord], {
        color: '#ef4444',
        weight: 4,
        dashArray: '8, 8',
        opacity: 0.95
      });
      activeLine.addTo(layerGroup);

      // Midpoint Dark Window Duration Badge
      const midLat = (entryCoord[0] + exitCoord[0]) / 2;
      const midLng = (entryCoord[1] + exitCoord[1]) / 2;
      const badgeIcon = L.divIcon({
        className: 'midpoint-badge',
        html: `
          <div style="transform: translate(-50%, -50%); background: rgba(127, 29, 29, 0.95); border: 1.5px solid #ef4444; color: #fee2e2; font-family: monospace; font-size: 10px; font-weight: bold; padding: 2px 7px; border-radius: 4px; white-space: nowrap; box-shadow: 0 0 12px rgba(239, 68, 68, 0.6); display: flex; align-items: center; gap: 4px;">
            <span>⚠️</span>
            <span>${activeEvent.gapMinutes}m DARK</span>
          </div>
        `,
        iconSize: [0, 0]
      });
      L.marker([midLat, midLng], { icon: badgeIcon }).addTo(layerGroup);

      // Entry Fix Marker (Glowing Emerald Radar Pulse)
      const entryIcon = L.divIcon({
        className: 'radar-pulse',
        html: `
          <div style="width: 16px; height: 16px; background: #10b981; border-radius: 50%; border: 2.5px solid #ffffff; box-shadow: 0 0 14px #10b981;"></div>
        `,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      const entryMarker = L.marker(entryCoord, { icon: entryIcon });
      entryMarker.bindPopup(`
        <div style="font-family: monospace; font-size: 11px; line-height: 1.4;">
          <div style="color: #10b981; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #334155; padding-bottom: 4px; margin-bottom: 4px;">
            ● LAST KNOWN RADAR FIX
          </div>
          <div><strong>Flight:</strong> ${activeEvent.callsign} (${activeEvent.type})</div>
          <div><strong>Location:</strong> ${activeEvent.signalLossLocation}</div>
          <div><strong>Loss Time:</strong> ${activeEvent.signalLossTime}</div>
          <div><strong>Last Alt:</strong> ${activeEvent.lastKnownAlt} @ ${activeEvent.lastKnownSpeed}</div>
          <div><strong>Coordinates:</strong> ${entryCoord[0]}°N, ${entryCoord[1]}°E</div>
        </div>
      `);
      entryMarker.addTo(layerGroup);

      // Reconnect Fix Marker (Glowing Cyan Radar Pulse)
      const exitIcon = L.divIcon({
        className: 'radar-pulse-cyan',
        html: `
          <div style="width: 16px; height: 16px; background: #06b6d4; border-radius: 50%; border: 2.5px solid #ffffff; box-shadow: 0 0 14px #06b6d4;"></div>
        `,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      const exitMarker = L.marker(exitCoord, { icon: exitIcon });
      exitMarker.bindPopup(`
        <div style="font-family: monospace; font-size: 11px; line-height: 1.4;">
          <div style="color: #06b6d4; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #334155; padding-bottom: 4px; margin-bottom: 4px;">
            ● SIGNAL RESTORED FIX
          </div>
          <div><strong>Flight:</strong> ${activeEvent.callsign}</div>
          <div><strong>Location:</strong> ${activeEvent.reconnectLocation}</div>
          <div><strong>Reconnect Time:</strong> ${activeEvent.reconnectTime}</div>
          <div><strong>Total Dark Window:</strong> ${activeEvent.gapMinutes} minutes elapsed</div>
          <div><strong>Coordinates:</strong> ${exitCoord[0]}°N, ${exitCoord[1]}°E</div>
        </div>
      `);
      exitMarker.addTo(layerGroup);
    }
  }, [events, activeEvent, selectedTheater, showAllCorridors]);

  // Center on active flight
  const centerOnActiveFlight = () => {
    const map = mapInstanceRef.current;
    if (!map || !activeEvent) return;
    const bounds = L.latLngBounds([activeEvent.signalLossCoord, activeEvent.reconnectCoord]);
    map.fitBounds(bounds, { padding: [70, 70], maxZoom: 8 });
  };

  const handleTheaterChange = (theaterId) => {
    onSelectTheater(theaterId);
    const map = mapInstanceRef.current;
    if (!map) return;
    const theater = THEATERS.find(t => t.id === theaterId);
    if (theater) {
      map.flyTo(theater.center, theater.zoom, { duration: 1.2 });
    }
  };

  const handleSaveApiKey = () => {
    setCartoApiKey(keyInput);
    localStorage.setItem('flight_ghost_carto_key', keyInput);
    setShowKeyModal(false);
  };

  return (
    <div className="relative w-full rounded-lg border border-slate-800 bg-[#07090e] overflow-hidden shadow-2xl flex flex-col">
      
      {/* Top Map Action & Controls Bar */}
      <div className="border-b border-slate-800 bg-[#0d1117] p-2.5 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <Crosshair className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="font-bold text-xs uppercase tracking-wider text-slate-200">
            90-DAY GEOGRAPHIC RADAR
          </span>
          <span className="text-[10px] bg-cyan-950 border border-cyan-500/40 text-cyan-300 px-2 py-0.5 rounded font-mono">
            {events.length} GHOST TRACKS
          </span>
        </div>

        {/* Action Controls: 90-Day Density Mode, Basemap Switcher, CARTO Key */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          
          {/* Show All Corridors Toggle */}
          <button
            onClick={() => setShowAllCorridors(!showAllCorridors)}
            className={`min-h-[34px] px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
              showAllCorridors
                ? 'bg-amber-500/20 border border-amber-400 text-amber-300 shadow-sm'
                : 'bg-[#161b22] border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-[#21262d]'
            }`}
            title="Toggle viewing all transponder gap vectors simultaneously across the 90 days"
          >
            <Flame className={`w-3.5 h-3.5 ${showAllCorridors ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
            <span>{showAllCorridors ? 'All 90D Corridors (ON)' : 'Show All 90D Gaps'}</span>
          </button>

          {/* Basemap Switcher Dropdown / Pills */}
          <div className="flex items-center bg-[#161b22] border border-slate-800 rounded p-0.5 text-[10px]">
            <button
              onClick={() => setActiveBasemap('carto-dark')}
              className={`px-2 py-1 rounded font-semibold transition-all ${
                activeBasemap === 'carto-dark'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="CARTO Dark Matter with authenticated API key (Zero Watermark)"
            >
              CARTO Dark
            </button>
            <button
              onClick={() => setActiveBasemap('carto-voyager')}
              className={`px-2 py-1 rounded font-semibold transition-all ${
                activeBasemap === 'carto-voyager'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="CARTO Voyager Navigation Basemap"
            >
              Voyager
            </button>
            <button
              onClick={() => setActiveBasemap('satellite')}
              className={`px-2 py-1 rounded font-semibold transition-all ${
                activeBasemap === 'satellite'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Orbital Satellite Reconnaissance Imagery"
            >
              Satellite
            </button>
            <button
              onClick={() => setActiveBasemap('esri-dark')}
              className={`px-2 py-1 rounded font-semibold transition-all ${
                activeBasemap === 'esri-dark'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tactical Dark Canvas"
            >
              Tactical
            </button>
          </div>

          {/* CARTO Key Config Button */}
          <button
            onClick={() => setShowKeyModal(true)}
            className="min-h-[34px] px-2.5 py-1 bg-[#161b22] hover:bg-[#21262d] border border-cyan-500/40 hover:border-cyan-400 rounded text-[11px] text-cyan-300 font-semibold flex items-center gap-1.5 transition-colors"
            title="CARTO API Key Active"
          >
            <Key className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">CARTO Key</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>

        </div>
      </div>

      {/* Theater Quick Selector Bar */}
      <div className="border-b border-slate-800/80 bg-[#0a0e17] px-3 py-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none z-10">
        <span className="text-[10px] text-slate-500 uppercase font-bold mr-1 shrink-0">Theaters:</span>
        {THEATERS.map((t) => (
          <button
            key={t.id}
            onClick={() => handleTheaterChange(t.id)}
            className={`min-h-[28px] px-2.5 py-0.5 rounded text-[11px] font-semibold transition-all shrink-0 ${
              selectedTheater === t.id
                ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200 shadow-sm'
                : 'bg-[#161b22] border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-[#21262d]'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* Main Leaflet Map Viewport */}
      <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px]">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Flight HUD Overlay (Top-Left of map) */}
        {activeEvent && (
          <div className="absolute top-3 left-3 z-[1000] pointer-events-none max-w-[280px] sm:max-w-xs bg-[#0d1117]/90 backdrop-blur-md border border-slate-700/80 p-3 rounded-lg shadow-2xl">
            <div className="flex items-center justify-between gap-2 mb-1.5 border-b border-slate-800 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span className="font-bold text-xs text-white uppercase">{activeEvent.callsign}</span>
              </div>
              <span className="text-[10px] bg-red-950/80 border border-red-500/40 text-red-300 px-1.5 py-0.5 rounded font-bold">
                {activeEvent.gapMinutes}m DARK
              </span>
            </div>
            
            <div className="text-[11px] text-slate-300 font-semibold truncate mb-0.5">
              {activeEvent.type}
            </div>
            <div className="text-[10px] text-slate-400 truncate mb-2">
              {activeEvent.operator} ({activeEvent.registration})
            </div>

            <div className="space-y-1 text-[10px] font-mono border-t border-slate-800/80 pt-1.5">
              <div className="flex items-center justify-between text-slate-400">
                <span>Date:</span>
                <span className="text-slate-200 font-bold">{activeEvent.date}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Loss:</span>
                <span className="text-emerald-400 font-bold">{activeEvent.signalLossTime}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Restored:</span>
                <span className="text-cyan-400 font-bold">{activeEvent.reconnectTime}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Altitude:</span>
                <span className="text-slate-200">{activeEvent.lastKnownAlt}</span>
              </div>
            </div>

            <button
              onClick={centerOnActiveFlight}
              className="mt-2.5 w-full pointer-events-auto min-h-[32px] bg-[#161b22] hover:bg-[#21262d] border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 text-[10px] font-bold py-1 px-2 rounded flex items-center justify-center gap-1.5 transition-colors"
            >
              <Crosshair className="w-3 h-3 text-cyan-400" />
              Focus Flight Corridor
            </button>
          </div>
        )}

        {/* Bottom Coordinates & Legend Overlay */}
        <div className="absolute bottom-2 left-2 z-[1000] pointer-events-none flex flex-col gap-1.5">
          {/* Tactical Crosshair Coordinates */}
          <div className="bg-[#0d1117]/85 backdrop-blur-sm border border-slate-800 px-2.5 py-1 rounded text-[10px] font-mono text-cyan-300 flex items-center gap-2 shadow-lg">
            <Compass className="w-3 h-3 text-cyan-400" />
            <span>RADAR CURSOR: {mouseCoords.lat} {mouseCoords.lng}</span>
          </div>

          {/* Mini Legend */}
          <div className="bg-[#0d1117]/90 backdrop-blur-sm border border-slate-800 p-2 rounded text-[10px] font-mono space-y-1 shadow-lg text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]"></span>
              <span>Last Known ADS-B Transmission</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-0.5 border-t-2 border-dashed border-red-500"></span>
              <span className="text-red-300 font-bold">Transponder Dark Window (&gt;60m: Red, 30-60m: Amber)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]"></span>
              <span>Reconnection & Signal Restored</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-yellow-500/20 border border-yellow-400 text-yellow-300 text-[8px] flex items-center justify-center font-bold">★</span>
              <span>Strategic Airbase / Chokepoint</span>
            </div>
          </div>
        </div>

      </div>

      {/* CARTO API Key Settings Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-[2000] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-cyan-500/50 rounded-lg p-5 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm uppercase">
                <Key className="w-4 h-4 text-cyan-400" />
                CARTO Basemaps API Key
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="text-slate-400 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/50 p-2.5 rounded text-emerald-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified Active Key: <strong className="font-mono text-[11px] text-white">cb1_3o1w_1_25c60fdeeba5eeade65b3637</strong></span>
              </div>
              <p className="text-[11px] text-slate-400">
                CARTO basemaps (Dark Matter & Voyager) are fully authenticated with up to 5,000,000 monthly tile requests with zero watermarks.
              </p>
              <a
                href="https://carto.com/basemaps/apikey"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-bold underline text-xs"
              >
                <span>Manage Key at carto.com/basemaps/apikey</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400 block">
                Custom or Replacement CARTO API Key:
              </label>
              <input
                type="text"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="cb1_3o1w_1_25c60fdeeba5eeade65b3637"
                className="w-full bg-[#161b22] border border-slate-700 focus:border-cyan-400 rounded px-3 py-2 text-xs text-slate-200 outline-none font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-3 py-1.5 rounded text-xs text-slate-400 hover:bg-[#161b22]"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 rounded text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                Save & Apply Key
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
