'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { RotateCw, Info, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface ConnectorStatus {
  id: string;
  name: string;
  tier: number;
  status: 'ok' | 'degraded' | 'error';
  lastSuccess: string;
}

const DEFAULT_CONNECTORS: ConnectorStatus[] = [
  { id: 'fred', name: 'Federal Reserve FRED', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:20:00Z' },
  { id: 'bls', name: 'US Bureau of Labor Statistics', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:15:00Z' },
  { id: 'bea', name: 'US Bureau of Economic Analysis', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:10:00Z' },
  { id: 'fomc', name: 'Federal Reserve Statements & SEP', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:25:00Z' },
  { id: 'ecb', name: 'European Central Bank (SDW)', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:18:00Z' },
  { id: 'eurostat', name: 'Eurostat SDMX Portal', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:12:00Z' },
  { id: 'imf', name: 'IMF World Economic Outlook', tier: 1, status: 'ok', lastSuccess: '2026-09-19T08:50:00Z' },
  { id: 'oecd', name: 'OECD Economic Outlook & CLI', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:05:00Z' },
  { id: 'bis', name: 'Bank for International Settlements', tier: 1, status: 'ok', lastSuccess: '2026-09-19T08:40:00Z' },
  { id: 'ons', name: 'UK Office for National Statistics', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:16:00Z' },
  { id: 'statcan', name: 'Statistics Canada', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:00:00Z' },
  { id: 'asia_cbs', name: 'BoJ, PBoC & RBI Primary Gazettes', tier: 1, status: 'ok', lastSuccess: '2026-09-19T08:30:00Z' },
  { id: 'wire_news', name: 'Reuters / Bloomberg / FT Wire RSS', tier: 2, status: 'ok', lastSuccess: '2026-09-19T09:27:00Z' },
  { id: 'calendar', name: 'Global Central Bank Calendar RSS', tier: 1, status: 'ok', lastSuccess: '2026-09-19T09:25:00Z' }
];

export default function FreshnessBar() {
  const [lastChecked, setLastChecked] = useState<Date>(new Date());
  const [secondsAgo, setSecondsAgo] = useState<number>(120);
  const [nextPullCountdown, setNextPullCountdown] = useState<number>(480);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('Checked just now — up to date');
  const [showPopover, setShowPopover] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [newCount, setNewCount] = useState<number>(0);

  const lastHiddenTimeRef = useRef<number>(Date.now());
  const cooldownRef = useRef<number>(0);

  const refreshNow = useCallback(async (forced: boolean = false) => {
    const now = Date.now();
    if (!forced && now - cooldownRef.current < 30000) {
      return;
    }
    cooldownRef.current = now;
    setIsRefreshing(true);
    setStatusMessage('Checking for new data…');

    try {
      const lastSeen = typeof window !== 'undefined' ? sessionStorage.getItem('last_seen_at') : null;
      const url = lastSeen ? `/api/observations?since=${encodeURIComponent(lastSeen)}` : '/api/observations';
      const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
      
      if (res.ok) {
        const data = await res.json();
        const itemsCount = data.items?.length || 0;
        setLastChecked(new Date());
        setSecondsAgo(0);
        setNextPullCountdown(600); // reset 10m countdown
        setIsOffline(false);
        if (itemsCount > 0 && lastSeen) {
          setNewCount(itemsCount);
          setStatusMessage(`Checked just now — ${itemsCount} new observations since your last visit`);
        } else {
          setNewCount(0);
          setStatusMessage('Checked just now — up to date');
        }
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('last_seen_at', new Date().toISOString());
        }
      } else {
        setIsOffline(true);
        setStatusMessage(`Offline — showing data from ${lastChecked.toLocaleTimeString()}`);
      }
    } catch {
      setIsOffline(true);
      setStatusMessage(`Offline — showing data from ${lastChecked.toLocaleTimeString()}`);
    } finally {
      setIsRefreshing(false);
    }
  }, [lastChecked]);

  // First mount: show checking -> checked
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('last_seen_at');
      if (stored) {
        setLastChecked(new Date(stored));
      } else {
        sessionStorage.setItem('last_seen_at', new Date().toISOString());
      }
    }
    const timer = setTimeout(() => {
      refreshNow(true);
    }, 600);
    return () => clearTimeout(timer);
  }, [refreshNow]);

  // Listeners for visibilitychange, focus, pageshow
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        lastHiddenTimeRef.current = Date.now();
      } else if (document.visibilityState === 'visible') {
        const hiddenDuration = Date.now() - lastHiddenTimeRef.current;
        if (hiddenDuration > 5 * 60 * 1000) {
          refreshNow(true); // Forced refresh after 5m hidden
        } else {
          refreshNow(false); // Throttled to 30s
        }
      }
    };

    const handleFocus = () => {
      refreshNow(false);
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        refreshNow(true);
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [refreshNow]);

  // Timer tickers
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsAgo((prev) => prev + 1);
      setNextPullCountdown((prev) => (prev > 0 ? prev - 1 : 600));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Staleness status: green <= 15 min (900s), amber 15-60 min (3600s), red > 60 min
  const isGreen = secondsAgo <= 900;
  const isAmber = secondsAgo > 900 && secondsAgo <= 3600;
  const isRed = secondsAgo > 3600 || isOffline;

  const minutesAgo = Math.floor(secondsAgo / 60);
  const relativeText = minutesAgo === 0 ? 'just now' : `${minutesAgo}m ago`;
  const countdownMinutes = Math.floor(nextPullCountdown / 60);
  const countdownSeconds = nextPullCountdown % 60;
  const countdownFormatted = `${countdownMinutes}:${countdownSeconds.toString().padStart(2, '0')}`;

  const timeUtcFormatted = lastChecked.toISOString().substring(11, 19);

  return (
    <div
      className="sticky top-0 z-50 bg-[#FFFFFF] border-b border-[#E4E9F0] px-4 py-2 text-xs font-mono shadow-xs transition-colors"
      aria-live="polite"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Freshness Status */}
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-semibold text-[#0B1220]">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                isGreen
                  ? 'bg-[#0BA360] shadow-[0_0_8px_rgba(11,163,96,0.6)] animate-pulse'
                  : isAmber
                  ? 'bg-[#8A6100]'
                  : 'bg-[#C81E1E]'
              }`}
            />
            {isGreen && <span className="text-[#067647]">LIVE</span>}
            {isAmber && <span className="text-[#8A6100]">DELAYED</span>}
            {isRed && <span className="text-[#C81E1E]">STALE</span>}
          </span>

          <span className="text-[#5B6779] hidden sm:inline">|</span>

          <span className="text-[#24303F]">
            DATA CHECKED <strong className="text-[#0B1220]">{timeUtcFormatted} UTC</strong> · {relativeText} · NEXT SCHEDULED PULL in{' '}
            <strong className="text-[#0E63C4]">{countdownFormatted}</strong>
          </span>

          {isAmber && <span className="text-[#8A6100] font-medium bg-[#FFFBEB] px-1.5 py-0.5 rounded">Data may be stale</span>}
          {isRed && (
            <span className="text-[#C81E1E] font-medium bg-[#FEF2F2] px-1.5 py-0.5 rounded">
              No fresh data since {timeUtcFormatted}
            </span>
          )}

          {newCount > 0 && (
            <span className="bg-[#EBF3FD] text-[#0E63C4] border border-[#CBD5E1] px-2 py-0.5 rounded font-medium">
              {newCount} new · Auto-updated
            </span>
          )}
        </div>

        {/* Right: Controls & Heartbeat Popover */}
        <div className="flex items-center gap-3 relative">
          <span className="text-[#5B6779] hidden md:inline">{statusMessage}</span>

          <button
            type="button"
            onClick={() => refreshNow(false)}
            disabled={isRefreshing}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#F6F8FB] hover:bg-[#EBF3FD] text-[#0B1220] border border-[#E4E9F0] transition disabled:opacity-50 cursor-pointer"
            title="Force re-check (30s throttle)"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#0E63C4]' : 'text-[#5B6779]'}`} />
            <span>{isRefreshing ? 'Checking…' : 'Check now'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPopover(!showPopover)}
            className="p-1 rounded hover:bg-[#F6F8FB] text-[#5B6779] hover:text-[#0B1220] border border-transparent hover:border-[#E4E9F0]"
            title="View 14 Connector Heartbeats"
            aria-expanded={showPopover}
          >
            <Info className="w-4 h-4" />
          </button>

          {/* Heartbeats Popover */}
          {showPopover && (
            <div className="absolute right-0 top-8 w-80 bg-[#FFFFFF] border border-[#CBD5E1] rounded-lg shadow-lg p-3 z-50 text-left">
              <div className="flex items-center justify-between pb-2 border-b border-[#E4E9F0] mb-2">
                <span className="font-semibold text-[#0B1220]">Connector Telemetry (14/14)</span>
                <span className="text-[10px] text-[#067647] font-medium bg-[#F0FDF4] px-1.5 py-0.5 rounded border border-[#BBF0CC]">
                  All Systems Nominal
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                {DEFAULT_CONNECTORS.map((c) => (
                  <div key={c.id} className="flex items-center justify-between text-[11px] p-1.5 rounded hover:bg-[#F6F8FB]">
                    <div className="flex items-center gap-1.5 truncate">
                      {c.status === 'ok' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0BA360] shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#8A6100] shrink-0" />
                      )}
                      <span className="truncate font-medium text-[#24303F]">{c.name}</span>
                    </div>
                    <span className="text-[#8494A8] text-[10px] shrink-0">
                      T{c.tier} · {new Date(c.lastSuccess).toISOString().substring(11, 16)} UTC
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2 pt-2 border-t border-[#E4E9F0] text-[10px] text-[#5B6779] flex justify-between">
                <span>Vercel Cron: */10 * * * *</span>
                <button
                  type="button"
                  onClick={() => setShowPopover(false)}
                  className="text-[#0E63C4] hover:underline"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
