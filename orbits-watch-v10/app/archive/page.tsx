import React from 'react';

export default function ArchivePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">24-Month Space Weather Archive</h1>
        <p className="text-sm text-text-muted">Historical storm timeline aligned against Solar Cycle 25 progression curve</p>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm text-sm text-text-muted">
        Archived storm days categorized by G/S/R scale levels alongside solar cycle sunspot progression.
      </div>
    </div>
  );
}
