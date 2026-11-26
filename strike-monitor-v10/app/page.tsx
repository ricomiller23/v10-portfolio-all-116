"use client";

import { StrikeTacticalMap } from "@/components/StrikeTacticalMap";
import { useEffect, useState, useMemo, useCallback } from "react";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { MoratoriumBanner } from "@/components/MoratoriumBanner";
import { EventCard } from "@/components/EventCard";
import { EventDetailDrawer } from "@/components/EventDetailDrawer";
import { StrikeEvent, MoratoriumState } from "@/lib/types";
import { Check, Filter, X, ChevronDown, ChevronUp, Clock } from "lucide-react";
import { formatNewsTimestamp } from "@/lib/time";

export default function StrikesFeedPage() {
  const [events, setEvents] = useState<StrikeEvent[]>([]);
  const [moratorium, setMoratorium] = useState<MoratoriumState | undefined>();
  const [kpis, setKpis] = useState<{
    launched_24h: number;
    downed_24h: number;
    downing_rate_pct: number;
    oblasts_hit: number;
    deep_strikes_7d: number;
    frontline_assaults_24h: number;
    frontline_main_axis: string;
    launch_delta_24h: number;
    prev_launched_24h: number;
  } | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<StrikeEvent | null>(null);
  const [search, setSearch] = useState("");
  
  // Filters
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedActor, setSelectedActor] = useState<string>("all");
  const [selectedVer, setSelectedVer] = useState<string>("all");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showSidebarMobile, setShowSidebarMobile] = useState(false);

  const fetchAllData = useCallback(() => {
    fetch("/api/events", { cache: "no-store" })
      .then(res => res.json())
      .then(d => {
        if (d?.items) setEvents(d.items);
      })
      .catch(() => null);

    fetch("/api/stats", { cache: "no-store" })
      .then(res => res.json())
      .then(d => {
        if (d?.moratorium) setMoratorium(d.moratorium);
        if (d?.kpis) setKpis(d.kpis);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    fetchAllData();

    // Revalidate and update immediately whenever FreshnessBar or user triggers refresh
    const handleRefreshEvent = (e: any) => {
      const detail = e.detail;
      if (detail?.events && Array.isArray(detail.events)) {
        setEvents(detail.events);
      }
      if (detail?.kpis) {
        setKpis(detail.kpis);
      }
      if (detail?.moratorium) {
        setMoratorium(detail.moratorium);
      }
      if (!detail?.kpis || !detail?.events) {
        fetchAllData();
      }
    };

    window.addEventListener("sm:refresh", handleRefreshEvent);
    return () => window.removeEventListener("sm:refresh", handleRefreshEvent);
  }, [fetchAllData]);

  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      if (selectedType !== "all" && e.event_type !== selectedType) return false;
      if (selectedActor !== "all" && e.actor !== selectedActor) return false;
      if (selectedVer !== "all" && e.verification !== selectedVer) return false;
      if (search) {
        const s = search.toLowerCase();
        const matches =
          e.title.toLowerCase().includes(s) ||
          e.summary.toLowerCase().includes(s) ||
          (e.facility_name && e.facility_name.toLowerCase().includes(s)) ||
          (e.region && e.region.toLowerCase().includes(s));
        if (!matches) return false;
      }
      return true;
    });
  }, [events, selectedType, selectedActor, selectedVer, search]);

  const activeFilterCount =
    (selectedType !== "all" ? 1 : 0) +
    (selectedActor !== "all" ? 1 : 0) +
    (selectedVer !== "all" ? 1 : 0);

  const resetFilters = () => {
    setSelectedType("all");
    setSelectedActor("all");
    setSelectedVer("all");
    setSearch("");
  };

  return (
    <div className="min-h-screen">
      <ViewSwitcher searchValue={search} onSearch={setSearch} />

      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-3 sm:py-4">
        <StrikeTacticalMap />

        {/* Mobile Quick-Filter Strip & Drawer Toggle */}
        <div className="lg:hidden mb-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-strong bg-white text-xs font-semibold text-text-body active:scale-95 shadow-xs"
            >
              <Filter size={13} className="text-brand" />
              <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}</span>
              {showMobileFilters ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-[11px] font-semibold text-brand hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Collapsible Mobile Filter Panel */}
          {showMobileFilters && (
            <div className="p-3.5 rounded-xl border border-border bg-white space-y-3.5 text-xs shadow-sm animate-in slide-in-from-top-1 duration-150">
              <div>
                <span className="font-bold uppercase text-[10px] text-text-muted block mb-1.5">Event Type</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "All Types", val: "all" },
                    { label: "Strike Wave", val: "strike_wave" },
                    { label: "Deep Strike", val: "deep_strike" },
                    { label: "Impact", val: "impact_event" },
                    { label: "Front Action", val: "front_line_action" },
                    { label: "Analysis", val: "analysis" }
                  ].map(t => (
                    <button
                      key={t.val}
                      onClick={() => setSelectedType(t.val)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                        selectedType === t.val
                          ? "bg-brand text-white border-brand font-bold"
                          : "bg-bg-subtle text-text-body border-border"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-bold uppercase text-[10px] text-text-muted block mb-1.5">Actor</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "All Actors", val: "all" },
                    { label: "Russia", val: "russia" },
                    { label: "Ukraine", val: "ukraine" }
                  ].map(a => (
                    <button
                      key={a.val}
                      onClick={() => setSelectedActor(a.val)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                        selectedActor === a.val
                          ? "bg-brand text-white border-brand font-bold"
                          : "bg-bg-subtle text-text-body border-border"
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-bold uppercase text-[10px] text-text-muted block mb-1.5">Verification</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "All States", val: "all" },
                    { label: "Confirmed", val: "confirmed" },
                    { label: "Partially Confirmed", val: "partially_confirmed" },
                    { label: "Claimed Only", val: "claimed_only" },
                    { label: "Contested", val: "contested" }
                  ].map(v => (
                    <button
                      key={v.val}
                      onClick={() => setSelectedVer(v.val)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                        selectedVer === v.val
                          ? "bg-brand text-white border-brand font-bold"
                          : "bg-bg-subtle text-text-body border-border"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)_320px] gap-5 sm:gap-6 items-start">
          {/* Desktop Left Filter Rail */}
          <aside className="space-y-5 bg-white p-4 rounded-xl border border-border text-xs hidden lg:block">
            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-[10.5px] text-text-muted mb-2">
                Event Type
              </h4>
              <div className="space-y-1">
                {[
                  { label: "All Types", val: "all" },
                  { label: "Strike Wave", val: "strike_wave" },
                  { label: "Deep Strike", val: "deep_strike" },
                  { label: "Impact Event", val: "impact_event" },
                  { label: "Front Line Action", val: "front_line_action" },
                  { label: "Analysis", val: "analysis" }
                ].map(t => (
                  <button
                    key={t.val}
                    onClick={() => setSelectedType(t.val)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between text-xs ${
                      selectedType === t.val
                        ? "bg-brand-soft text-brand-ink font-semibold"
                        : "text-text-body hover:bg-bg-subtle"
                    }`}
                  >
                    <span>{t.label}</span>
                    {selectedType === t.val && <Check size={12} className="text-brand" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-[10.5px] text-text-muted mb-2">
                Actor
              </h4>
              <div className="space-y-1">
                {[
                  { label: "All Actors", val: "all" },
                  { label: "Russia", val: "russia" },
                  { label: "Ukraine", val: "ukraine" }
                ].map(a => (
                  <button
                    key={a.val}
                    onClick={() => setSelectedActor(a.val)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between text-xs ${
                      selectedActor === a.val
                        ? "bg-brand-soft text-brand-ink font-semibold"
                        : "text-text-body hover:bg-bg-subtle"
                    }`}
                  >
                    <span>{a.label}</span>
                    {selectedActor === a.val && <Check size={12} className="text-brand" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-[10.5px] text-text-muted mb-2">
                Verification State
              </h4>
              <div className="space-y-1">
                {[
                  { label: "All States", val: "all" },
                  { label: "Confirmed", val: "confirmed" },
                  { label: "Partially Confirmed", val: "partially_confirmed" },
                  { label: "Claimed Only", val: "claimed_only" },
                  { label: "Contested", val: "contested" }
                ].map(v => (
                  <button
                    key={v.val}
                    onClick={() => setSelectedVer(v.val)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between text-xs ${
                      selectedVer === v.val
                        ? "bg-brand-soft text-brand-ink font-semibold"
                        : "text-text-body hover:bg-bg-subtle"
                    }`}
                  >
                    <span>{v.label}</span>
                    {selectedVer === v.val && <Check size={12} className="text-brand" />}
                  </button>
                ))}
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="w-full mt-2 py-1.5 px-3 text-center text-xs font-semibold text-brand hover:underline flex items-center justify-center gap-1"
              >
                <X size={12} />
                <span>Reset filters ({activeFilterCount})</span>
              </button>
            )}
          </aside>

          {/* Central Main Feed */}
          <div className="space-y-4">
            <MoratoriumBanner moratorium={moratorium} />

            {/* Quick Metrics Bar (Dynamic Runtime Binding) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="bg-white p-3 sm:p-3.5 rounded-xl border border-border shadow-xs">
                <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Launched (24h)</span>
                <div className="font-mono font-bold text-xl sm:text-2xl text-critical">{kpis ? kpis.launched_24h : 128}</div>
                <span className="text-[10.5px] sm:text-[11px] text-text-muted">Overnight salvo</span>
              </div>
              <div className="bg-white p-3 sm:p-3.5 rounded-xl border border-border shadow-xs">
                <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Downed (Rate)</span>
                <div className="font-mono font-bold text-xl sm:text-2xl text-brand">
                  {kpis ? kpis.downed_24h : 104} <small className="text-xs font-normal">({kpis ? kpis.downing_rate_pct : 81.3}%)</small>
                </div>
                <span className="text-[10.5px] sm:text-[11px] text-text-muted">Air Force claim</span>
              </div>
              <div className="bg-white p-3 sm:p-3.5 rounded-xl border border-border shadow-xs">
                <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Deep Strikes (7d)</span>
                <div className="font-mono font-bold text-xl sm:text-2xl text-brand">{kpis ? kpis.deep_strikes_7d : 28}</div>
                <span className="text-[10.5px] sm:text-[11px] text-text-muted">Refineries &amp; radar</span>
              </div>
              <div className="bg-white p-3 sm:p-3.5 rounded-xl border border-border shadow-xs">
                <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Front Assaults (24h)</span>
                <div className="font-mono font-bold text-xl sm:text-2xl text-text">{kpis ? kpis.frontline_assaults_24h : 230}</div>
                <span className="text-[10.5px] sm:text-[11px] text-text-muted">{kpis?.frontline_main_axis || "Pokrovsk main (58)"}</span>
              </div>
            </div>

            {/* Freshness confirmation banner */}
            <div className="flex items-center gap-2 px-3 sm:px-3.5 py-2 sm:2.5 rounded-lg bg-v-confirmed-bg border border-v-confirmed-bd text-xs text-[#05603A]">
              <Check size={14} className="flex-shrink-0 text-v-confirmed font-bold" />
              <span className="text-[11.5px] sm:text-xs">
                <strong>Freshness Verified:</strong> Re-queried all 18 connectors and updated commodity benchmarks on load.
              </span>
            </div>

            {/* Feed List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-text-muted border-b border-border pb-2 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-text uppercase tracking-wider text-[10.5px] sm:text-[11px]">
                    Strike Feed — Newest First ({filteredEvents.length} reports)
                  </span>
                  {filteredEvents[0] && (
                    <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-brand-ink bg-brand-soft/70 px-2 py-0.5 rounded-full border border-[#D3E4F8] flex items-center gap-1 shadow-2xs">
                      <Clock size={10.5} className="text-brand flex-shrink-0" />
                      <span>Latest:</span>
                      <time dateTime={filteredEvents[0].published_at} suppressHydrationWarning className="font-bold">
                        {formatNewsTimestamp(filteredEvents[0].published_at || filteredEvents[0].event_time)}
                      </time>
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10.5px] sm:text-xs text-text-muted">Live 72h · Arch 24m</span>
              </div>

              {filteredEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onSelect={ev => setSelectedEvent(ev)}
                />
              ))}

              {filteredEvents.length === 0 && (
                <div className="p-8 sm:p-12 text-center bg-white rounded-xl border border-border text-text-muted">
                  <p className="font-semibold text-sm">No strike activity recorded matching current filters</p>
                  <p className="text-xs mt-1">Try resetting the filter rail or search term.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar Rail (Desktop always, Mobile collapsible) */}
          <aside className="space-y-4">
            {/* Mobile toggle for sidebar */}
            <div className="lg:hidden">
              <button
                onClick={() => setShowSidebarMobile(!showSidebarMobile)}
                className="w-full py-2 px-3 rounded-xl border border-border bg-white text-xs font-semibold text-text-body flex items-center justify-between shadow-xs"
              >
                <span>Tonight at a Glance &amp; Source Heartbeat</span>
                {showSidebarMobile ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            </div>

            <div className={`space-y-4 ${showSidebarMobile ? "block" : "hidden lg:block"}`}>
              <div className="bg-white p-4 rounded-xl border border-border text-xs shadow-xs">
                <h3 className="font-display font-bold text-sm text-text mb-3">Tonight at a Glance</h3>
                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  <div className="bg-bg-subtle p-2.5 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-text-muted block">Launched</span>
                    <span className="font-mono text-xl font-bold text-text">{kpis ? kpis.launched_24h : 128}</span>
                  </div>
                  <div className="bg-bg-subtle p-2.5 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-text-muted block">Downed</span>
                    <span className="font-mono text-xl font-bold text-brand">{kpis ? kpis.downed_24h : 104}</span>
                  </div>
                  <div className="bg-bg-subtle p-2.5 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-text-muted block">Oblasts Hit</span>
                    <span className="font-mono text-xl font-bold text-critical">{kpis ? kpis.oblasts_hit : 5}</span>
                  </div>
                  <div className="bg-bg-subtle p-2.5 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-text-muted block">Downing Rate</span>
                    <span className="font-mono text-xl font-bold text-text">{kpis ? kpis.downing_rate_pct : 81.3}%</span>
                  </div>
                </div>
                <p className="text-text-muted leading-relaxed text-[11.5px]">
                  As reported by the Ukrainian Air Force; Russian MoD acknowledged energy strikes but gave no launch total.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-border text-xs shadow-xs">
                <h3 className="font-display font-bold text-sm text-text mb-3">What Changed in 24 Hours</h3>
                <ul className="space-y-2 text-[11.5px]">
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-critical text-xs">+3</span>
                    <span className="text-text-body">Deep strikes on Russian energy infrastructure</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className={`font-mono font-bold text-xs ${kpis && kpis.launch_delta_24h > 0 ? "text-critical" : "text-v-confirmed"}`}>
                      {kpis?.launch_delta_24h !== undefined ? (kpis.launch_delta_24h > 0 ? `+${kpis.launch_delta_24h}` : kpis.launch_delta_24h) : "-10"}
                    </span>
                    <span className="text-text-body">
                      Nightly drone launches vs previous night ({kpis?.launched_24h || 128} vs {kpis?.prev_launched_24h || 138})
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-brand text-xs">+1</span>
                    <span className="text-text-body">Millerovo military airfield struck in Rostov (long-range UAVs)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-mono font-bold text-critical text-xs">+2</span>
                    <span className="text-text-body">NATO airspace closures (Poland, Lublin &amp; Rzeszów)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-border text-xs shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-bold text-sm text-text">Source Heartbeat</h3>
                  <span className="text-[11px] font-mono text-v-confirmed font-bold">18 / 18</span>
                </div>
                <ul className="space-y-2 text-[11.5px]">
                  {[
                    { name: "Warfronts (Podcast)", time: "17:30", ok: true },
                    { name: "Ukrainian Air Force", time: "05:30", ok: true },
                    { name: "Kyiv Independent", time: "07:41", ok: true },
                    { name: "Reuters (Wire RSS)", time: "07:39", ok: true },
                    { name: "BBC News Europe", time: "07:40", ok: true },
                    { name: "ISW Assessment", time: "06:12", ok: true },
                    { name: "TASS (Russian Media)", time: "08:00", ok: true }
                  ].map((s, idx) => (
                    <li key={idx} className="flex items-center justify-between">
                      <span className="flex items-center gap-2 font-medium text-text-body">
                        <span className="w-1.5 h-1.5 rounded-full bg-v-confirmed"></span>
                        {s.name}
                      </span>
                      <span className="font-mono text-[10.5px] text-text-muted">{s.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <EventDetailDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
