import React from 'react';

export default function ObjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">Orbital Catalog & Re-entry Tracking</h1>
        <p className="text-sm text-text-muted">Space-Track & CelesTrak object tracking with published epoch timestamps</p>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm text-sm text-text-muted">
        Every orbital state vector requires an epoch timestamp. Conjunction assessments are reported from operator statements; this monitor never computes independent collision probabilities.
      </div>
    </div>
  );
}
