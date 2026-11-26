export default function MethodPage() {
  return (
    <div className="space-y-6 max-w-4xl font-mono text-xs leading-relaxed">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">SANCTIONS.WATCH Editorial & Invariant Rules</h1>
        <p className="text-text-muted mt-1">Preventing data distortion across export controls and asset freeze lists.</p>
      </div>

      <div className="bg-white border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-display font-bold text-text uppercase">1. Different Legal Instruments</h2>
        <p className="text-text-muted">
          An OFAC SDN designation blocks property and prohibits US persons from dealing with the subject. A BIS Entity List designation imposes an export licensing requirement under the EAR. They are not interchangeable and are never described as cumulative severity scores.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">2. Listing Is Not a Conviction</h2>
        <p className="text-text-muted">
          Designations are administrative executive actions. The product never uses criminal terminology (&quot;convicted&quot;, &quot;found guilty&quot;) to describe listed parties.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">3. Records, Not People</h2>
        <p className="text-text-muted">
          One person or entity often appears across multiple lists and programmes. Stating the total number of designation records as &quot;sanctioned people&quot; would multiply the true count.
        </p>
      </div>
    </div>
  );
}
