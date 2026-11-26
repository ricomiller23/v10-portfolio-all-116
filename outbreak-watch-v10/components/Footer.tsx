export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle mt-16 py-8 text-xs text-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-mono">
            <strong>OUTBREAK.WATCH</strong> — Active infectious-disease events, as reported by the authorities that track them.
          </p>
          <div className="flex items-center space-x-4">
            <span>Light Theme Invariant (White Canvas)</span>
            <span>•</span>
            <span>Zero Synthetic Jitter</span>
            <span>•</span>
            <span>WCAG 2.2 AA</span>
          </div>
        </div>
        <p className="text-text-faint text-[11px] leading-relaxed">
          <strong>Mandatory Non-Advice Disclaimer:</strong> The product reports. It does not advise. There is no travel advice, no medical guidance, and no risk score presented as a personal recommendation. Every recommendation-adjacent statement is a direct quotation from a designated health authority, cited. Case definitions (confirmed, probable, suspected) are isolated strictly and never aggregated. Cumulative counts are as published by each authority, not modelled or projected by this site.
        </p>
      </div>
    </footer>
  );
}
