export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle mt-16 py-8 text-xs text-text-muted font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p>
            <strong>SANCTIONS.WATCH</strong> — Designations, amendments and delistings — as published by the authorities that issue them.
          </p>
          <div className="flex items-center space-x-3 text-[11px]">
            <span>Light Theme Invariant</span>
            <span>•</span>
            <span>Listing != Conviction</span>
            <span>•</span>
            <span>Records != People</span>
          </div>
        </div>
        <p className="text-text-faint text-[11px] leading-relaxed">
          <strong>Mandatory Legal Notice:</strong> This site mirrors published sanctions and export-control notices. It is not a substitute for the authority's own official list and it is not legal advice. Counts shown are designation records, not people. A designation is an administrative act, not a criminal conviction. Search results present possible name matches requiring independent validation against the issuing body.
        </p>
      </div>
    </footer>
  );
}
