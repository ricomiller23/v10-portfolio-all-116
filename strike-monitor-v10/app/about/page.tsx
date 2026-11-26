import { ViewSwitcher } from "@/components/ViewSwitcher";
import { Shield, ExternalLink } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-4xl mx-auto px-3.5 sm:px-5 py-4 sm:py-8 space-y-6 sm:space-y-8 text-sm leading-relaxed">
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-border shadow-xs space-y-2.5">
          <h1 className="font-display font-extrabold text-xl sm:text-2xl text-text">
            About STRIKE.MONITOR
          </h1>
          <p className="text-text-muted text-xs sm:text-sm">
            &laquo;What was fired, when, at what — and who says so.&raquo; Open-source tracking of strikes and attacks between Ukraine and Russia across a continuous 24-month archive.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl border border-border shadow-xs space-y-3 sm:space-y-4">
          <h2 className="font-display font-bold text-base sm:text-lg text-text flex items-center gap-2">
            <Shield size={18} className="text-brand flex-shrink-0" />
            <span>Safety, Ethics &amp; Legal Guardrails (§16)</span>
          </h2>
          <ul className="space-y-2.5 text-text-body text-xs sm:text-sm">
            <li>
              <strong>1. No Operational Security Violations:</strong> Never publishes real-time troop concentrations, active air-defence positions, warship coordinates, or names of individual military service members. Facility-level reporting is permitted solely when verified in public journalism.
            </li>
            <li>
              <strong>2. Symmetrical Claims Discipline:</strong> Ukrainian Air Force claims and Russian Ministry of Defence claims are quoted and labelled as claims — never averaged, never presented as neutral fact.
            </li>
            <li>
              <strong>3. Independent Corroboration Required for &ldquo;Confirmed&rdquo;:</strong> A statement can only reach <span className="font-bold text-v-confirmed">CONFIRMED</span> status if corroborated by at least two independent international wire services (Reuters, AP, BBC) or satellite/thermal sensor BDA.
            </li>
            <li>
              <strong>4. Civilian Protection &amp; Infrastructure:</strong> Impacts on civil energy infrastructure, power generation, and civilian casualties are tracked as first-class public-interest records.
            </li>
          </ul>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl border border-border shadow-xs space-y-2.5">
          <h2 className="font-display font-bold text-base sm:text-lg text-text">
            Real-Time Energy &amp; Commodity Synchronization
          </h2>
          <p className="text-text-body text-xs sm:text-sm">
            Because long-range strikes directly target fuel production, refining capacity, and power distribution, STRIKE.MONITOR automatically refreshes live market benchmarks on every user visit: Brent Crude, Dutch TTF Natural Gas, Russian Urals Crude discounts, SPIMEX domestic wholesale gasoline, and Ukrainian grid capacity deficits.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl border border-border shadow-xs space-y-3">
          <h2 className="font-display font-bold text-base sm:text-lg text-text">
            Primary Analytical &amp; Research Foundations
          </h2>
          <ul className="space-y-2 text-xs">
            <li>
              <a href="https://understandingwar.org" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-semibold">
                <span>Institute for the Study of War (ISW) Russian Offensive Campaign Assessments</span>
                <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a href="https://feeds.megaphone.fm/warfronts" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-semibold">
                <span>Warfronts Podcast Feed (Simon Whistler) — Long-form strike analysis</span>
                <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a href="https://acleddata.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-semibold">
                <span>Armed Conflict Location &amp; Event Data Project (ACLED)</span>
                <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a href="https://firms.modaps.eosdis.nasa.gov" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-semibold">
                <span>NASA FIRMS VIIRS Thermal Fire Anomaly Sensor System</span>
                <ExternalLink size={12} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
