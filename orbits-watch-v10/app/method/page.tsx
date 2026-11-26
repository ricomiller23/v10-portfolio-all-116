import React from 'react';

export default function MethodPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">ORBITS.WATCH Methodology & Correctness Directives</h1>
        <p className="text-sm text-text-muted">The core invariant principles that protect space telemetry integrity</p>
      </div>

      <div className="space-y-4 text-sm text-text-body leading-relaxed">
        <div className="bg-white border border-border rounded-xl p-5 space-y-2">
          <h2 className="font-bold text-text text-base">1. A Watch Is Not an Alert</h2>
          <p className="text-text-muted">
            A Watch is a forecast that conditions may develop. An Alert is an observation that the condition has already occurred. 
            Blurring the two misinforms mission planners and grid operators.
          </p>
        </div>

        <div className="bg-white border border-border rounded-xl p-5 space-y-2">
          <h2 className="font-bold text-text text-base">2. Ordinal Scales Take No Arithmetic</h2>
          <p className="text-text-muted">
            NOAA G, S and R scales run 1 to 5 and are ordinal categories, not linear integers. Summing or averaging G-scales is strictly prohibited.
          </p>
        </div>

        <div className="bg-white border border-border rounded-xl p-5 space-y-2">
          <h2 className="font-bold text-text text-base">3. Launch Schedule Confidence Qualifiers</h2>
          <p className="text-text-muted">
            Launch dates slip frequently. All launch records strictly preserve their confidence qualifier: No Earlier Than (NET), target, or confirmed.
          </p>
        </div>

        <div className="bg-white border border-border rounded-xl p-5 space-y-2">
          <h2 className="font-bold text-text text-base">4. NOAA Server-Side Proxying</h2>
          <p className="text-text-muted">
            To prevent client-side CORS errors and respect NOAA rate limits, all upstream calls are mediated through a server-side route cache.
          </p>
        </div>
      </div>
    </div>
  );
}
