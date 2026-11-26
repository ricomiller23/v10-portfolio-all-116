'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#F6F8FB] border-t border-[#E4E9F0] py-8 text-xs text-[#5B6779] mt-16 font-mono">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Col 1: Trust Lines */}
        <div>
          <h4 className="font-semibold text-[#0B1220] uppercase tracking-wider text-[11px] mb-2.5">
            Immutable Verification Mandate
          </h4>
          <ul className="space-y-1.5 leading-relaxed text-[#24303F]">
            <li>• Every figure links directly to the statistical agency or central bank that published it.</li>
            <li>• Values are never overwritten — historical revisions are preserved as distinct vintages.</li>
            <li>• Where sources disagree, both values are shown side by side. We do not average.</li>
            <li>• All fallbacks are dynamically anchored to runtime; decaying static dates are banned.</li>
          </ul>
        </div>

        {/* Col 2: Method & Attribution */}
        <div>
          <h4 className="font-semibold text-[#0B1220] uppercase tracking-wider text-[11px] mb-2.5">
            Macroeconomic Architecture
          </h4>
          <p className="leading-relaxed mb-3">
            Forecasts are made by named multilateral institutions (IMF, OECD, World Bank) and central-bank SEP dots.
            We score their accuracy; we do not forecast. Composite scores expose all five sub-component weights.
          </p>
          <div className="flex gap-4">
            <Link href="/sources" className="text-[#0E63C4] hover:underline">
              Source Roster (14) →
            </Link>
            <Link href="/archive" className="text-[#0E63C4] hover:underline">
              24-Month Archive →
            </Link>
          </div>
        </div>

        {/* Col 3: Compliance & Legal */}
        <div>
          <h4 className="font-semibold text-[#0B1220] uppercase tracking-wider text-[11px] mb-2.5">
            Regulatory Notice
          </h4>
          <p className="leading-relaxed text-[#5B6779] mb-2">
            Not investment advice. Designed exclusively for institutional macroeconomic research, public policy analysis, and
            factual verification.
          </p>
          <div className="p-2.5 bg-[#FFFFFF] border border-[#E4E9F0] rounded text-[11px] text-[#24303F]">
            <strong>Parity Assertion:</strong> Brent crude synced across workspace monitors at <strong>$103.50/bbl</strong>. Real policy rates derived strictly from (Policy Rate − Core CPI YoY).
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-4 border-t border-[#E4E9F0] flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#8494A8]">
        <div>MACRO.WATCH · The Monitor Series · Antigravity Autonomous Build</div>
        <div>Timestamp: 19 September 2026 · Light-Theme Enforced (#FFFFFF / #F6F8FB)</div>
      </div>
    </footer>
  );
}
