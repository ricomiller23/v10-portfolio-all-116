import React from 'react';
import Link from 'next/link';
import { BookOpen, AlertCircle, ShieldCheck, CheckCircle2, Layers } from 'lucide-react';

export default function TapeMethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-gray-800">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Accounting & Return Definitions</span>
        </div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mt-1">
          TAPE Methodology & Definition Guards
        </h1>
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          The mathematical principles safeguarding financial market telemetry against false equivalencies.
        </p>
      </div>

      {/* Definition Guards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-blue-600" />
          <span>The Three Definition Guards (§11 Invariant)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">1. Return Basis Guard</h3>
            <p className="text-gray-600 leading-relaxed">
              <strong>Price Return</strong> tracks nominal price changes. <strong>Total Return</strong> includes dividend reinvestment. Summing or comparing them without conversion raises `DefinitionMismatchError`.
            </p>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">2. Flow Type Guard</h3>
            <p className="text-gray-600 leading-relaxed">
              <strong>Gross Inflows</strong> measure raw capital injections without deducting redemptions. <strong>Net Flows</strong> deduct capital liquidations. They are mathematically incompatible.
            </p>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">3. Event Stage Guard</h3>
            <p className="text-gray-600 leading-relaxed">
              Capital markets underwriting is tracked across <strong>Announced</strong>, <strong>Priced</strong>, and <strong>Settled</strong> stages. Volumes from different stages are strictly segregated.
            </p>
          </div>
        </div>
      </div>

      {/* Programmatic Enforcement */}
      <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs space-y-2 text-emerald-950">
        <div className="font-bold text-sm text-emerald-900 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Programmatic Assertion via `assertSameReturnBasis()`, `assertSameFlowType()`, `assertSameEventStage()`</span>
        </div>
        <p className="leading-relaxed">
          Any computation attempting to combine divergent definition types will fail unit assertion testing and halt compilation.
        </p>
      </div>
    </div>
  );
}
