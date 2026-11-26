import { TacticalTheaterMap } from "@/components/TacticalTheaterMap";
import React from 'react';
import Link from 'next/link';
import { THEATERS, GLOBAL_CONFLICT_METRICS } from '@/lib/theaters';
import { computeEmpiricalBounds } from '@/lib/casualty-guard';
import { AlertTriangle, ShieldAlert, ArrowUpRight, Flame, Globe2, Users, Radio, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const criticalTheaters = THEATERS.filter(t => t.severity === 'CRITICAL');
  const highTheaters = THEATERS.filter(t => t.severity === 'HIGH');
  const elevatedTheaters = THEATERS.filter(t => t.severity === 'ELEVATED');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Alert */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-red-600 text-white rounded-lg mt-0.5">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-red-950 uppercase tracking-wide">
              Global Escalation Status: 3 Multi-Front Active Warfare Theaters
            </h2>
            <p className="text-xs text-red-800 mt-0.5">
              Ukraine–Russia strategic attrition, Middle East multi-axis missile and ground clashes, and Sudan El Fasher siege.
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono font-bold text-red-700">
          <span className="px-2.5 py-1 bg-white rounded border border-red-200 shadow-sm">
            ACLED 12M: {GLOBAL_CONFLICT_METRICS.acledRolling12MonthEvents.toLocaleString()} Events
          </span>
          <span className="px-2.5 py-1 bg-white rounded border border-red-200 shadow-sm">
            Displaced: {GLOBAL_CONFLICT_METRICS.globalDisplacedPersons}
          </span>
        </div>
      </div>

      <TacticalTheaterMap />

      {/* KPI Headline Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Active Theaters Monitored</span>
            <Globe2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">14</div>
          <div className="mt-1 text-xs text-gray-600">Fixed statutory global coverage</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Critical Severity (Tier 1)</span>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-red-600 font-mono">{criticalTheaters.length}</div>
          <div className="mt-1 text-xs text-gray-600">High-intensity active operations</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Global Conflict Events (12M)</span>
            <Radio className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-gray-900 font-mono">
            {GLOBAL_CONFLICT_METRICS.acledRolling12MonthEvents.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-gray-600">ACLED primary verified registry</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Forced Displacement</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-gray-900 font-mono">
            {GLOBAL_CONFLICT_METRICS.globalDisplacedPersons}
          </div>
          <div className="mt-1 text-xs text-gray-600">UNHCR & IOM verified census</div>
        </div>
      </div>

      {/* No-Averaging Policy Callout */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900 flex items-start space-x-3">
        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <strong className="font-semibold">The Invariant Casualty Standard (§11):</strong>{' '}
          Casualty counts are strictly attributed to official primary records (e.g. UN OCHA, national Ministries of Defence, Red Cross, ACLED). Under no circumstances are differing source numbers averaged, interpolated, or aggregated into synthetic midpoints. Discrepancies are highlighted as verified empirical spreads.
        </div>
      </div>

      {/* 14 Active Theaters Grid */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">The 14 Monitored Theaters</h2>
            <p className="text-xs text-gray-500">Real-time status, empirical casualty bounds, and primary belligerents</p>
          </div>
          <Link
            href="/theaters"
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
          >
            <span>View Full Directory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {THEATERS.map((theater) => {
            const bounds = computeEmpiricalBounds(theater.casualtyClaims);
            const severityColor =
              theater.severity === 'CRITICAL'
                ? 'bg-red-50 text-red-700 border-red-200'
                : theater.severity === 'HIGH'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-blue-50 text-blue-700 border-blue-200';

            return (
              <div
                key={theater.slug}
                className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-5 hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase text-gray-500 tracking-wider">
                      {theater.region}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${severityColor}`}>
                      {theater.severity}
                    </span>
                  </div>

                  <Link href={`/theaters/${theater.slug}`} className="group">
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-red-600 transition">
                      {theater.name}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {theater.summary}
                  </p>

                  {/* Casualty Bounds Box */}
                  <div className="mt-4 p-3 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg">
                    <div className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                      Attributed Casualty Record
                    </div>
                    <div className="mt-1 text-xs font-mono font-bold text-gray-900">
                      {bounds.spreadText}
                    </div>
                    <div className="mt-1 text-[10px] text-gray-500">
                      Sources: {bounds.reportingSources.join(', ')}
                    </div>
                  </div>

                  {/* Displaced / Actors */}
                  <div className="mt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span className="text-gray-400">Displaced:</span>
                      <span className="font-medium text-gray-800 text-right">{theater.civilianDisplaced}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span className="text-gray-400">CFR Rating:</span>
                      <span className="font-semibold text-red-600">{theater.cfrRiskRating}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E4E9F0] flex justify-between items-center text-xs">
                  <span className="text-gray-400 text-[11px]">Updated {theater.lastIncidentDate}</span>
                  <Link
                    href={`/theaters/${theater.slug}`}
                    className="font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <span>Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
