export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle mt-16 py-8 text-xs text-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 font-mono">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p>
            <strong>FIRELINE</strong> — Where the world is burning — active fires, season totals, smoke, in the agencies' own units.
          </p>
          <div className="flex items-center space-x-3 text-[11px]">
            <span>Light Theme Invariant</span>
            <span>•</span>
            <span>Hotspots ≠ Fires</span>
            <span>•</span>
            <span>1 ha = 2.47105 acres</span>
          </div>
        </div>
        <p className="text-text-faint text-[11px] leading-relaxed">
          <strong>Mandatory Non-Advice Disclaimer:</strong> This index sorts the board. It is not a safety assessment — follow your local fire authority. Quote and link official evacuation notices; never summarise them as personal guidance. Air quality readings are presented strictly in the published scale of each monitoring network; scales are not interchangeable.
        </p>
      </div>
    </footer>
  );
}
