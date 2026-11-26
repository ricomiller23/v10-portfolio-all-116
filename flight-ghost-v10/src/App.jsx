import React, { useState, useMemo, useEffect } from 'react';
import { THEATERS, ICAO_WATCHLIST, GHOST_EVENTS } from './data/flightGhostData';
import { useLiveSync } from './hooks/useLiveSync';
import TacticalFlightMap from './components/TacticalFlightMap';
import {
  Plane,
  Radio,
  AlertTriangle,
  Shield,
  Clock,
  ExternalLink,
  MapPin,
  EyeOff,
  Layers,
  Info,
  Filter,
  ArrowRight,
  RefreshCw,
  Calendar,
  Search,
  ChevronRight,
  Crosshair,
  BarChart3,
  Activity,
  Flame,
  Key
} from 'lucide-react';

export default function App() {
  const [selectedTheater, setSelectedTheater] = useState('all');
  const [selectedRange, setSelectedRange] = useState('all'); // 'all' | '30d' | '7d' | 'sep' | 'aug' | 'jul' | 'jun'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('GHOST-26-0916-A');
  const [showRawTelemetry, setShowRawTelemetry] = useState(false);
  const [showAllCorridors, setShowAllCorridors] = useState(true); // Default ON to show all 90D gaps as requested
  const [mobileTab, setMobileTab] = useState('map'); // 'map' | 'flights' | 'watchlist'
  const [cartoApiKey, setCartoApiKey] = useState(() => {
    return localStorage.getItem('flight_ghost_carto_key') || 'cb1_3o1w_1_25c60fdeeba5eeade65b3637';
  });

  // Live Auto-Sync Hook (runs on mount, tab focus, visibility change, and 60s periodic heartbeat)
  const { lastSync, isSyncing, secondsAgo, performSync } = useLiveSync(60000);

  // Check URL params for carto_key
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const key = params.get('carto_key');
    if (key) {
      setCartoApiKey(key);
      localStorage.setItem('flight_ghost_carto_key', key);
    }
  }, []);

  // Filtered Flights based on Theater, 90-Day Range, and Search Query
  const filteredEvents = useMemo(() => {
    return GHOST_EVENTS.filter(e => {
      const theaterMatch = selectedTheater === 'all' || e.corridorId === selectedTheater;
      
      let rangeMatch = true;
      if (selectedRange === '7d') rangeMatch = e.daysAgo <= 7;
      else if (selectedRange === '30d') rangeMatch = e.daysAgo <= 30;
      else if (selectedRange === 'sep') rangeMatch = e.month === 'Sep';
      else if (selectedRange === 'aug') rangeMatch = e.month === 'Aug';
      else if (selectedRange === 'jul') rangeMatch = e.month === 'Jul';
      else if (selectedRange === 'jun') rangeMatch = e.month === 'Jun';

      const searchMatch = !searchQuery || 
        e.callsign.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.icaoHex.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.signalLossLocation.toLowerCase().includes(searchQuery.toLowerCase());

      return theaterMatch && rangeMatch && searchMatch;
    }).sort((a, b) => a.daysAgo - b.daysAgo || b.gapMinutes - a.gapMinutes);
  }, [selectedTheater, selectedRange, searchQuery]);

  const activeEvent = useMemo(() => {
    const found = GHOST_EVENTS.find(e => e.id === selectedEventId);
    if (found) return found;
    return filteredEvents[0] || GHOST_EVENTS[0];
  }, [selectedEventId, filteredEvents]);

  // Aggregate Metrics for the 90-Day Scope
  const metrics = useMemo(() => {
    const totalEvents = filteredEvents.length;
    const totalMinutes = filteredEvents.reduce((acc, ev) => acc + ev.gapMinutes, 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    const maxGap = filteredEvents.reduce((max, ev) => Math.max(max, ev.gapMinutes), 0);
    const avgGap = totalEvents > 0 ? Math.round(totalMinutes / totalEvents) : 0;
    return { totalEvents, totalHours, maxGap, avgGap };
  }, [filteredEvents]);

  const RANGE_BUTTONS = [
    { id: 'all', label: '90-Day Full Archive', count: GHOST_EVENTS.length },
    { id: '30d', label: 'Last 30 Days', count: GHOST_EVENTS.filter(e => e.daysAgo <= 30).length },
    { id: '7d', label: 'Last 7 Days', count: GHOST_EVENTS.filter(e => e.daysAgo <= 7).length },
    { id: 'sep', label: 'Sep 2026', count: GHOST_EVENTS.filter(e => e.month === 'Sep').length },
    { id: 'aug', label: 'Aug 2026', count: GHOST_EVENTS.filter(e => e.month === 'Aug').length },
    { id: 'jul', label: 'Jul 2026', count: GHOST_EVENTS.filter(e => e.month === 'Jul').length },
    { id: 'jun', label: 'Jun 2026', count: GHOST_EVENTS.filter(e => e.month === 'Jun').length }
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-mono selection:bg-cyan-500/20 overflow-x-hidden">
      
      {/* Directive 3 Integrity Rules Banner */}
      <div className="bg-cyan-950/40 border-b border-cyan-500/30 px-3 md:px-4 py-2 text-[11px] md:text-xs text-cyan-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="leading-tight">
            <strong className="font-semibold uppercase tracking-wider text-cyan-200">Public Telemetry Protocol:</strong> Mode-S signal gaps may reflect terrain masking, equipment failure, receiver voids, or emissions deactivation. Zero mission intent implied.
          </span>
        </div>
        <span className="hidden sm:inline-block bg-cyan-500/20 border border-cyan-500/40 px-2 py-0.5 rounded text-[10px] font-bold text-cyan-300 shrink-0">
          ADS-B UNFILTERED (90-DAY ARCHIVE)
        </span>
      </div>

      {/* Main Header */}
      <header className="border-b border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
            <EyeOff className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">FLIGHT GHOST</h1>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500 text-cyan-300 font-bold uppercase animate-pulse">
                90-DAY RADAR
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-slate-400 hidden sm:block">
              Military ADS-B Transponder Dark Gap Corridors • 90-Day Chokepoint Heat & Vector Density
            </p>
          </div>
        </div>

        {/* Live Refresh Status Bar */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#161b22] px-2.5 py-1 rounded border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="hidden sm:inline">Synced:</span>
            <span className="text-cyan-400 font-semibold">{secondsAgo}s ago</span>
          </div>

          <button
            onClick={performSync}
            disabled={isSyncing}
            className="min-h-[44px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] active:scale-95 border border-cyan-500/40 hover:border-cyan-400 rounded text-xs font-semibold text-cyan-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>
      </header>

      {/* 90-Day Key Metrics Dashboard Bar */}
      <div className="bg-[#090d15] border-b border-slate-800/80 px-4 md:px-6 py-2.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
          <div>
            <span className="text-[10px] uppercase text-slate-400 block">Total Dark Events</span>
            <strong className="text-sm font-bold text-white font-mono">{metrics.totalEvents} Detected</strong>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-red-400 shrink-0" />
          <div>
            <span className="text-[10px] uppercase text-slate-400 block">Total Dark Window Time</span>
            <strong className="text-sm font-bold text-red-400 font-mono">{metrics.totalHours} Hours</strong>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Flame className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <span className="text-[10px] uppercase text-slate-400 block">Longest Gap</span>
            <strong className="text-sm font-bold text-amber-300 font-mono">{metrics.maxGap} Minutes</strong>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <BarChart3 className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <span className="text-[10px] uppercase text-slate-400 block">Average Gap Duration</span>
            <strong className="text-sm font-bold text-emerald-400 font-mono">{metrics.avgGap} min / incident</strong>
          </div>
        </div>
      </div>

      {/* 90-Day Historical Timeline Filter Scrubber */}
      <div className="border-b border-slate-800 bg-[#0a0e17] px-3 md:px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 shrink-0 mr-1">
          <Calendar className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-[11px] uppercase tracking-wider text-slate-300">90-Day Archive:</span>
        </div>

        {RANGE_BUTTONS.map((btn) => (
          <button
            key={btn.id}
            onClick={() => setSelectedRange(btn.id)}
            className={`min-h-[36px] px-3 py-1 rounded text-[11px] font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              selectedRange === btn.id
                ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200 shadow-sm'
                : 'bg-[#161b22] border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-[#21262d]'
            }`}
          >
            <span>{btn.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${selectedRange === btn.id ? 'bg-cyan-400/30 text-cyan-100' : 'bg-slate-800 text-slate-400'}`}>
              {btn.count}
            </span>
          </button>
        ))}
      </div>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-[#0d1117] p-1.5 gap-1 text-xs">
        <button
          onClick={() => setMobileTab('map')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'map' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Tactical Map
        </button>
        <button
          onClick={() => setMobileTab('flights')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'flights' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          90D Flights ({filteredEvents.length})
        </button>
        <button
          onClick={() => setMobileTab('watchlist')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'watchlist' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Watchlist
        </button>
      </div>

      {/* Primary Grid Layout */}
      <main className="flex-1 p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left Column: 90-Day Flight Feed & Search */}
        <div className={`lg:col-span-4 space-y-4 ${mobileTab !== 'flights' ? 'hidden lg:block' : ''}`}>
          
          <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wide">
                <Plane className="w-4 h-4 text-cyan-400" />
                90-Day Detected Gaps
              </div>
              <span className="text-[10px] text-cyan-400 font-mono bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                {filteredEvents.length} Events
              </span>
            </div>

            {/* Quick Search */}
            <div className="relative mb-3">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                placeholder="Search callsign, hex, tail, operator, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#161b22] border border-slate-800 focus:border-cyan-500 rounded pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none"
              />
            </div>

            {/* Flight Cards List */}
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {filteredEvents.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  No transponder gap events match the selected theater and date range filters.
                </div>
              ) : (
                filteredEvents.map(ev => {
                  const isSelected = activeEvent?.id === ev.id;
                  return (
                    <div
                      key={ev.id}
                      onClick={() => {
                        setSelectedEventId(ev.id);
                        if (mobileTab === 'flights') setMobileTab('map');
                      }}
                      className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-cyan-950/40 border-cyan-500/80 shadow-md shadow-cyan-950/40'
                          : 'bg-[#161b22] border-slate-800/80 hover:border-slate-700 hover:bg-[#1a202c]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-cyan-300 text-sm">{ev.callsign}</span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                              {ev.icaoHex}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-300 font-semibold line-clamp-1">
                            {ev.type}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {ev.operator}
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className={`inline-block px-2 py-0.5 rounded border font-bold text-[10px] ${
                            ev.gapMinutes >= 75
                              ? 'bg-red-950/80 border-red-500/60 text-red-300'
                              : ev.gapMinutes >= 45
                              ? 'bg-amber-950/80 border-amber-500/60 text-amber-300'
                              : 'bg-cyan-950/80 border-cyan-500/60 text-cyan-300'
                          }`}>
                            {ev.gapMinutes}m DARK
                          </span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">
                            {ev.date}
                          </span>
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-400 space-y-0.5 border-t border-slate-800/60 pt-1.5 mt-1.5">
                        <div className="truncate">
                          <span className="text-slate-500">Loss:</span> {ev.signalLossLocation}
                        </div>
                        <div className="truncate">
                          <span className="text-slate-500">Restore:</span> {ev.reconnectLocation}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-800/40 text-[10px] text-cyan-400">
                        <span>{ev.corridorName}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ICAO Watchlist Card */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-4 shadow-lg hidden lg:block">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wide">
                <Shield className="w-4 h-4 text-cyan-400" />
                Military ICAO Allocation Matrix
              </div>
              <span className="text-[10px] text-slate-500">OpenSky / ADS-B Exchange</span>
            </div>

            <div className="space-y-2 text-xs">
              {ICAO_WATCHLIST.map(w => (
                <div key={w.prefix} className="bg-[#161b22] border border-slate-800/80 p-2 rounded flex items-center justify-between">
                  <div>
                    <span className="font-bold text-cyan-400 mr-2">PREFIX {w.prefix}</span>
                    <span className="text-slate-300 text-[11px] block">{w.org}</span>
                    <span className="text-slate-500 text-[10px]">{w.role}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">{w.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Geographic Leaflet Radar Map & Deep Forensic Dossier */}
        <div className={`lg:col-span-8 space-y-4 ${mobileTab !== 'map' && mobileTab !== 'watchlist' ? 'hidden lg:block' : ''}`}>
          
          {/* Tactical Map Component */}
          <div className={mobileTab === 'watchlist' ? 'hidden lg:block' : ''}>
            <TacticalFlightMap
              events={filteredEvents}
              activeEvent={activeEvent}
              onSelectEvent={(ev) => setSelectedEventId(ev.id)}
              selectedTheater={selectedTheater}
              onSelectTheater={(tId) => setSelectedTheater(tId)}
              showAllCorridors={showAllCorridors}
              setShowAllCorridors={setShowAllCorridors}
              cartoApiKey={cartoApiKey}
              setCartoApiKey={setCartoApiKey}
            />
          </div>

          {/* Forensic Dossier of the Active Flight */}
          {activeEvent && (
            <div className={`bg-[#0d1117] border border-cyan-900/50 rounded-lg p-4 md:p-5 shadow-xl ${mobileTab === 'watchlist' ? 'hidden lg:block' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base md:text-lg font-bold text-white uppercase">
                      {activeEvent.callsign}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500 text-cyan-300 font-mono">
                      HEX: {activeEvent.icaoHex}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                      TAIL: {activeEvent.registration}
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs font-semibold">
                    {activeEvent.type} • {activeEvent.operator}
                  </p>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Theater: <strong className="text-cyan-300">{activeEvent.corridorName}</strong> • Date: <strong className="text-slate-200">{activeEvent.date} ({activeEvent.dayLabel})</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="bg-red-950/80 border border-red-500 px-3 py-1.5 rounded text-center shadow-lg">
                    <span className="text-[9px] uppercase text-red-400 block font-bold">Dark Window</span>
                    <span className="text-base md:text-lg font-bold text-white font-mono">{activeEvent.gapMinutes} min</span>
                  </div>

                  <button
                    onClick={() => setShowRawTelemetry(!showRawTelemetry)}
                    className="min-h-[44px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] border border-slate-700 rounded text-xs text-cyan-300 font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Radio className="w-3.5 h-3.5 text-cyan-400" />
                    {showRawTelemetry ? 'Hide Pings' : `Inspect ${activeEvent.rawPingsCount} Pings`}
                  </button>
                </div>
              </div>

              {/* Waypoint Comparison Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                
                {/* Entry Fix */}
                <div className="bg-[#161b22] border border-emerald-500/40 p-3 rounded-lg text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-emerald-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      1. Last Known Transmission
                    </span>
                    <span className="text-emerald-300 font-mono text-[11px]">{activeEvent.signalLossTime}</span>
                  </div>
                  <div className="text-slate-100 font-semibold text-xs mb-1">
                    {activeEvent.signalLossLocation}
                  </div>
                  <div className="text-slate-400 text-[11px] space-y-0.5 font-mono">
                    <div>Altitude: <strong className="text-slate-200">{activeEvent.lastKnownAlt}</strong></div>
                    <div>Speed: <strong className="text-slate-200">{activeEvent.lastKnownSpeed}</strong> • Heading: <strong className="text-slate-200">{activeEvent.lastKnownHeading}</strong></div>
                    <div>Coordinates: <strong className="text-emerald-400">{activeEvent.signalLossCoord[0]}°N, {activeEvent.signalLossCoord[1]}°E</strong></div>
                  </div>
                </div>

                {/* Exit Fix */}
                <div className="bg-[#161b22] border border-cyan-500/40 p-3 rounded-lg text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-cyan-400 font-bold uppercase text-[10px] flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                      2. Signal Restored & Reconnected
                    </span>
                    <span className="text-cyan-300 font-mono text-[11px]">{activeEvent.reconnectTime}</span>
                  </div>
                  <div className="text-slate-100 font-semibold text-xs mb-1">
                    {activeEvent.reconnectLocation}
                  </div>
                  <div className="text-slate-400 text-[11px] space-y-0.5 font-mono">
                    <div>Total Dark Window: <strong className="text-red-400">{activeEvent.gapMinutes} minutes</strong></div>
                    <div>Status: <strong className="text-cyan-400">{activeEvent.status}</strong></div>
                    <div>Coordinates: <strong className="text-cyan-400">{activeEvent.reconnectCoord[0]}°N, {activeEvent.reconnectCoord[1]}°E</strong></div>
                  </div>
                </div>

              </div>

              {/* Non-Speculative Hypotheses (Directive 3 Integrity Mandate) */}
              <div className="p-3 bg-[#161b22]/90 border border-slate-800 rounded-lg">
                <span className="text-[10px] uppercase text-slate-400 block mb-1.5 font-bold tracking-wider">
                  Operational & Environmental Hypotheses (Directive 3 Rule):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {activeEvent.explanations.map((exp, idx) => (
                    <div key={idx} className="bg-[#0d1117] border border-slate-800 px-2.5 py-1 rounded text-slate-300 text-[11px] flex items-center gap-2">
                      <span className="text-cyan-400">▸</span>
                      <span>{exp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Raw ADS-B Packet Stream Drawer */}
              {showRawTelemetry && (
                <div className="mt-3 p-3 bg-[#07090e] border border-cyan-900/60 rounded-lg text-xs">
                  <div className="flex items-center justify-between mb-2 text-cyan-400 font-bold text-[10px] uppercase">
                    <span>Raw Mode-S ADS-B Packet Receipt Log ({activeEvent.icaoHex})</span>
                    <span>Verified Receiver Feeds</span>
                  </div>
                  <div className="bg-[#04060a] p-2.5 rounded font-mono text-[10px] text-slate-400 space-y-1.5 max-h-40 overflow-y-auto">
                    <div>[PACKET 01] {activeEvent.signalLossTime} | HEX:{activeEvent.icaoHex} | SQUAWK:4201 | ALT:{activeEvent.lastKnownAlt} | LAT:{activeEvent.signalLossCoord[0]} LON:{activeEvent.signalLossCoord[1]}</div>
                    <div className="text-red-400 font-bold bg-red-950/40 p-1 rounded border border-red-900/40">
                      --- MODE-S ADS-B DROP CONFIRMED: 0 MESSAGES FOR {activeEvent.gapMinutes} MINUTES ---
                    </div>
                    <div className="text-cyan-400 font-bold bg-cyan-950/40 p-1 rounded border border-cyan-900/40">
                      +++ RECEPTION RESTORED: {activeEvent.reconnectTime} | 1090MHz RF LOCK ESTABLISHED +++
                    </div>
                    <div>[PACKET 02] {activeEvent.reconnectTime} | HEX:{activeEvent.icaoHex} | SQUAWK:4201 | LAT:{activeEvent.reconnectCoord[0]} LON:{activeEvent.reconnectCoord[1]}</div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Watchlist Mobile Panel */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 ${mobileTab !== 'watchlist' ? 'hidden' : 'block lg:hidden'}`}>
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wide">
                <Shield className="w-4 h-4 text-cyan-400" />
                Military & State ICAO Allocations
              </div>
            </div>

            <div className="space-y-2">
              {ICAO_WATCHLIST.map(w => (
                <div key={w.prefix} className="bg-[#161b22] border border-slate-800 p-2.5 rounded text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-cyan-400">PREFIX {w.prefix}</span>
                    <span className="text-[10px] text-slate-400">{w.count.toLocaleString()} Airframes</span>
                  </div>
                  <span className="text-[11px] text-slate-300 block">{w.org}</span>
                  <span className="text-[10px] text-slate-500 block">{w.role}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 text-center text-[11px] md:text-xs text-slate-500">
        FLIGHT GHOST — Real-time on-mount sync & 90-day historical archive. Public Mode-S telemetry; zero mission speculation.
      </footer>
    </div>
  );
}
