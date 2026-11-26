import React from 'react';

export default function AuroraPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">Aurora Visibility Outlook</h1>
        <p className="text-sm text-text-muted">Modelled OVATION probability bands with Bz orientation dependencies</p>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-text">Textual Probability Equivalents by Latitude Band</h2>
        <div className="divide-y divide-border text-sm">
          <div className="py-2 flex justify-between">
            <span className="font-mono">Lat &gt; 65° N/S (High Arctic/Antarctic)</span>
            <span className="text-live font-bold font-mono">80-100% Probability</span>
          </div>
          <div className="py-2 flex justify-between">
            <span className="font-mono">Lat 55° - 65° (Canada, Scandinavia, Alaska)</span>
            <span className="text-g3 font-bold font-mono">40-70% Probability</span>
          </div>
          <div className="py-2 flex justify-between">
            <span className="font-mono">Lat 45° - 55° (Northern US, UK, Central Europe)</span>
            <span className="text-g4 font-bold font-mono">10-30% (Requires sustained southward Bz)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
