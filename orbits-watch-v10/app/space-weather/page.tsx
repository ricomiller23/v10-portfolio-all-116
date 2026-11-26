import React from 'react';
import { SEED_SPACE_WEATHER_EVENTS } from '../../lib/fallback-data';

export default function SpaceWeatherPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">NOAA Space Weather Scales (G, S, R)</h1>
        <p className="text-sm text-text-muted">Geomagnetic storms (G1-G5), Solar radiation storms (S1-S5), Radio blackouts (R1-R5)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm space-y-2">
          <h2 className="font-bold text-text text-base">G Scale: Geomagnetic Storms</h2>
          <p className="text-xs text-text-muted">Caused by coronal mass ejections (CMEs) and high-speed streams. Induces GIC in power grids and produces auroral activity.</p>
        </div>
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm space-y-2">
          <h2 className="font-bold text-text text-base">S Scale: Solar Radiation Storms</h2>
          <p className="text-xs text-text-muted">Elevated energetic proton flux. Poses biological radiation hazards to astronauts and passengers on high-latitude polar flights.</p>
        </div>
        <div className="bg-white border border-border rounded-xl p-5 shadow-sm space-y-2">
          <h2 className="font-bold text-text text-base">R Scale: Radio Blackouts</h2>
          <p className="text-xs text-text-muted">Driven by solar X-ray flares. Causes high-frequency (HF) radio degradation and loss of lock on sunlit side of Earth.</p>
        </div>
      </div>
    </div>
  );
}
