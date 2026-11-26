import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { THEATERS, getTheaterBySlug } from '@/lib/theaters';
import { computeEmpiricalBounds } from '@/lib/casualty-guard';
import { ArrowLeft, ExternalLink, ShieldAlert, MapPin, Users, Flame, AlertOctagon, Clock, BookOpen } from 'lucide-react';

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return THEATERS.map(t => ({ slug: t.slug }));
}

export default function TheaterDossierPage({ params }: PageProps) {
  const theater = getTheaterBySlug(params.slug);

  if (!theater) {
    notFound();
  }

  const bounds = computeEmpiricalBounds(theater.casualtyClaims);

  const severityColor =
    theater.severity === 'CRITICAL'
      ? 'bg-red-50 text-red-700 border-red-200'
      : theater.severity === 'HIGH'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-blue-50 text-blue-700 border-blue-200';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back link */}
      <div>
        <Link
          href="/theaters"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All 14 Theaters</span>
        </Link>
      </div>

      {/* Dossier Header */}
      <div className="bg-white border border-[#E4E9F0] rounded-xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{theater.region}</span>
            <span className="text-gray-300">|</span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded border ${severityColor}`}>
              {theater.severity}
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-mono font-medium px-2 py-0.5 bg-gray-100 rounded text-gray-700">
              {theater.status.replace('_', ' ')}
            </span>
          </div>

          <div className="text-xs text-gray-500">
            Last Field Telemetry: <strong className="text-gray-800 font-mono">{theater.lastIncidentDate}</strong>
          </div>
        </div>

        <h1 className="text-3xl font-black text-gray-900 tracking-tight mt-3">
          {theater.name}
        </h1>

        <p className="mt-3 text-sm text-gray-700 leading-relaxed max-w-4xl">
          {theater.summary}
        </p>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#E4E9F0]">
          <div className="p-3 bg-[#F6F8FB] rounded-lg border border-[#E4E9F0]">
            <div className="text-[10px] font-bold uppercase text-gray-400">CFR Contingency Rating</div>
            <div className="text-xs font-bold text-red-600 mt-1">{theater.cfrRiskRating}</div>
          </div>
          <div className="p-3 bg-[#F6F8FB] rounded-lg border border-[#E4E9F0]">
            <div className="text-[10px] font-bold uppercase text-gray-400">Combat Intensity</div>
            <div className="text-xs font-bold text-gray-900 mt-1">{theater.combatIntensity}</div>
          </div>
          <div className="p-3 bg-[#F6F8FB] rounded-lg border border-[#E4E9F0]">
            <div className="text-[10px] font-bold uppercase text-gray-400">Humanitarian Access</div>
            <div className="text-xs font-bold text-amber-700 mt-1">{theater.humanitarianAccess}</div>
          </div>
          <div className="p-3 bg-[#F6F8FB] rounded-lg border border-[#E4E9F0]">
            <div className="text-[10px] font-bold uppercase text-gray-400">Forced Displacement</div>
            <div className="text-xs font-bold text-gray-900 mt-1 truncate">{theater.civilianDisplaced}</div>
          </div>
        </div>
      </div>

      {/* Conflicting Casualty Claims Section (NO AVERAGING INVARIANT) */}
      <div className="bg-white border border-[#E4E9F0] rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E4E9F0]">
          <div>
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Attributed Casualty Claims & Methodology
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Strict Non-Averaging Standard (§11): Agency figures preserved in empirical side-by-side juxtaposition
            </p>
          </div>

          <div className="px-3 py-1 bg-[#F6F8FB] border border-[#E4E9F0] rounded text-xs font-mono font-bold text-gray-800">
            Spread: {bounds.spreadText}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {theater.casualtyClaims.map((claim) => (
            <div
              key={claim.id}
              className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-200 text-gray-700">
                    {claim.category}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">as of {claim.asOfDate}</span>
                </div>

                <div className="mt-3 text-sm font-black text-gray-900">
                  {claim.figureText}
                </div>

                <div className="mt-1 text-xs font-bold text-blue-700">
                  {claim.source}
                </div>

                <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                  {claim.methodologyNote}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#E4E9F0]">
                <a
                  href={claim.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                >
                  <span>Verify Primary Source Record</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Belligerents & Geographic Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-2">
            <Users className="w-4 h-4 text-purple-600" />
            <span>Primary Belligerents & Formations</span>
          </h3>
          <ul className="mt-3 space-y-2 text-xs text-gray-700">
            {theater.primaryActors.map((actor, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span className="font-medium text-gray-900">{actor}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Key Geographic Chokepoints & Nodes</span>
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {theater.keyGeographicNodes.map((node, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded bg-[#F6F8FB] border border-[#E4E9F0] text-xs font-medium text-gray-800"
              >
                {node}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Incidents Timeline */}
      <div className="bg-white border border-[#E4E9F0] rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 tracking-tight flex items-center space-x-2 mb-4">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>Recent Kinetic Engagements & Events</span>
        </h3>

        <div className="space-y-4">
          {theater.recentIncidents.map((incident) => (
            <div
              key={incident.id}
              className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg text-xs space-y-1"
            >
              <div className="flex justify-between items-center text-gray-500">
                <span className="font-mono font-bold text-gray-700">{incident.date}</span>
                <span className="text-[11px] font-semibold text-gray-500">{incident.location}</span>
              </div>
              <div className="text-sm font-bold text-gray-900 pt-0.5">{incident.headline}</div>
              <p className="text-gray-600 leading-relaxed">{incident.description}</p>
              <div className="pt-1 text-[11px] text-gray-400 font-mono">Reported by: {incident.source}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
