/**
 * Vercel Serverless Function Proxy & Dynamic Intel Gateway for UKRAINE-RUSSIA War Monitor
 * Route: /api/*
 */

import {
  generateBriefingForDate,
  generateStrikesForDate,
  generateFirmsHotspotsForDate,
  getTodayDateStr,
  getDatesUpToToday,
  getSyncCycleInfo
} from '../src/data/dynamicGenerator.js';

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.replace(/^\/api/, '');

  try {
    // 1. Military Flight Stream (adsb.lol military feed)
    if (pathname.startsWith('/adsblol/mil')) {
      try {
        const upstream = await fetch('https://api.adsb.lol/v2/mil', {
          headers: { 'User-Agent': 'UkraineRussiaWarMonitor/1.0' },
          signal: AbortSignal.timeout(7000),
        });
        if (upstream.ok) {
          const data = await upstream.json();
          return res.status(200).json(data);
        }
      } catch (e) {
        console.warn('[War Monitor Proxy] Military flights fetch failed:', e.message);
      }
      return res.status(200).json({ ac: [], total: 0, ctime: Date.now() });
    }

    // 2. FIRMS Thermal Anomalies Proxy / Dynamic Hotspots
    if (pathname.startsWith('/firms')) {
      const key = process.env.FIRMS_MAP_KEY;
      if (key) {
        try {
          const upstream = await fetch(`https://firms.modaps.eosdis.nasa.gov/api/area/csv/${key}/VIIRS_SNPP_NRT/world/1`, {
            signal: AbortSignal.timeout(8000),
          });
          if (upstream.ok) {
            const csvText = await upstream.text();
            return res.status(200).send(csvText);
          }
        } catch (e) {
          console.warn('[War Monitor Proxy] FIRMS fetch failed:', e.message);
        }
      }
      // Dynamic fallback based on current date
      const today = getTodayDateStr();
      const dynamicHotspots = generateFirmsHotspotsForDate(today);
      return res.status(200).json({ count: dynamicHotspots.length, fires: dynamicHotspots });
    }

    // 3. Dynamic Daily Situation Report API Endpoint
    if (pathname.startsWith('/daily-briefing')) {
      const requestedDate = url.searchParams.get('date') || getTodayDateStr();
      const briefing = generateBriefingForDate(requestedDate);
      return res.status(200).json({
        ...briefing,
        syncCycle: getSyncCycleInfo()
      });
    }

    // 4. Dynamic Daily Strikes API Endpoint
    if (pathname.startsWith('/strikes')) {
      const requestedDate = url.searchParams.get('date') || getTodayDateStr();
      const strikes = generateStrikesForDate(requestedDate);
      return res.status(200).json({
        date: requestedDate,
        total: strikes.length,
        strikes,
        syncCycle: getSyncCycleInfo()
      });
    }

    // 5. Dynamic Dates List API Endpoint
    if (pathname.startsWith('/dates')) {
      const dates = getDatesUpToToday('2026-08-01');
      return res.status(200).json({
        dates,
        today: getTodayDateStr(),
        count: dates.length,
        syncCycle: getSyncCycleInfo()
      });
    }

    // Default Fallback Response
    return res.status(200).json({ ok: true, app: "UKRAINE-RUSSIA War Monitor Gateway", path: pathname, today: getTodayDateStr() });
  } catch (error) {
    console.error('[War Monitor Proxy Error]:', error);
    return res.status(200).json({ ok: false, error: error.message });
  }
}
