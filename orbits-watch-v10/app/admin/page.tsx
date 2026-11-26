'use client';
import React from 'react';

export default function AdminPage() {
  const feeds = [
    { id: 'noaa-swpc-alerts', name: 'NOAA SWPC Alerts/Watches', tier: 'A', cadence: '1 min', status: 'Healthy', items: 30 },
    { id: 'noaa-swpc-kp', name: 'NOAA Planetary K-Index', tier: 'A', cadence: '1 min', status: 'Healthy', items: 1440 },
    { id: 'noaa-solar-wind', name: 'NOAA DSCOVR Solar Wind', tier: 'A', cadence: '1 min', status: 'Healthy', items: 1440 },
    { id: 'launch-library-2', name: 'Launch Library 2', tier: 'B', cadence: '1 hr', status: 'Healthy', items: 45 },
    { id: 'celestrak-gp', name: 'CelesTrak Orbital Ephemeris', tier: 'B', cadence: 'Daily', status: 'Healthy', items: 2500 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">ORBITS.WATCH Admin & Telemetry Feeds</h1>
        <p className="text-sm text-text-muted">Heartbeat monitoring for minute-cadence space feeds</p>
      </div>

      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-subtle border-b border-border text-xs font-semibold text-text-muted">
            <tr>
              <th className="p-4">SOURCE</th>
              <th className="p-4">TIER</th>
              <th className="p-4">CADENCE</th>
              <th className="p-4">STATUS</th>
              <th className="p-4">INGESTED</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono text-xs">
            {feeds.map((f) => (
              <tr key={f.id} className="hover:bg-bg-subtle/50">
                <td className="p-4 font-bold font-ui text-text">{f.name}</td>
                <td className="p-4"><span className="bg-brand-soft text-brand-ink px-1.5 py-0.5 rounded">{f.tier}</span></td>
                <td className="p-4 text-text-body">{f.cadence}</td>
                <td className="p-4 text-live font-bold">{f.status}</td>
                <td className="p-4 text-text-body">{f.items}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
