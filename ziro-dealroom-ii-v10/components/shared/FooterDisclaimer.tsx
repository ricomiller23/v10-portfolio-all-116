export default function FooterDisclaimer() {
  return (
    <footer className="w-full border-t border-[rgba(245,211,120,0.2)] bg-[rgba(5,8,14,0.96)] backdrop-blur-md py-6 px-4 md:px-8 mt-16 text-center text-xs text-stone-400">
      <div className="max-w-5xl mx-auto space-y-2">
        <p className="font-medium text-stone-200">
          Confidential. For discussion with accredited investors only. Not an offer to sell or a solicitation of an offer to buy securities. Forward-looking figures are management plans, not guarantees.
        </p>
        <p className="text-[11px] text-stone-400 font-mono">
          ZIRO Health (f/k/a Tristar Wellness Solutions, OTC: TWSI) &bull; Corporate Data Room &bull; Version controlled. The document on this site is the most recent version.
        </p>
      </div>
    </footer>
  );
}
