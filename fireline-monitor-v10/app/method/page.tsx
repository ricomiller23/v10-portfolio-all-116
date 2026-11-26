export default function MethodPage() {
  return (
    <div className="space-y-6 max-w-4xl font-mono text-xs leading-relaxed">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">FIRELINE Methodology & Unit Guards</h1>
        <p className="text-text-muted mt-1">
          Four traps in wildfire public reporting and the strict engineering rules used to prevent them.
        </p>
      </div>

      <div className="bg-white border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-display font-bold text-text uppercase">1. Hotspots Are Not Fires</h2>
        <p className="text-text-muted">
          A satellite thermal detection is a 375m sensor pixel (VIIRS or MODIS) registering abnormal mid-infrared heat. A single large wildfire can produce hundreds or thousands of hotspot detections in a single satellite overpass. Summing hotspots and calling them &quot;fires&quot; inflates the count by orders of magnitude. Hotspots and named fires are kept in separate tables.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">2. The Unit Invariant: Acres vs Hectares</h2>
        <p className="text-text-muted">
          1 hectare = 2.47105 acres (1 acre = 0.404686 ha). The United States reports exclusively in acres; Europe reports in hectares. The system implements branded types in TypeScript and an execution assertion that throws if raw numbers are combined across units without canonical conversion.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">3. Provisional Active Estimates</h2>
        <p className="text-text-muted">
          Perimeters mapped during active suppression are provisional estimates that shift with wind and infrared penetration. All active-fire figures carry the visible <strong>Provisional</strong> chip until a post-incident final survey is completed.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">4. Air Quality Scales</h2>
        <p className="text-text-muted">
          US EPA AQI (0–500), the European Air Quality Index (1–5 scale), and raw PM2.5 concentrations (µg/m³) are fundamentally different scales. Presenting them without explicit scale attribution is prohibited.
        </p>
      </div>
    </div>
  );
}
