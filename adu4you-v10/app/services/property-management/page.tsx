import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { LeadForm } from "@/components/LeadForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { TrustStrip } from "@/components/TrustStrip";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Rental Property ADU Construction | KustomXworks",
  description:
    "Build backyard homes and garage conversions to double your rental portfolio income. Full turnkey ADU construction with guaranteed pricing and high rental ROI.",
  alternates: { canonical: `${BUSINESS.website}/services/property-management` },
};

const investmentModels = [
  { model: "Garage Conversion (Studio)", cost: "$140,000+", rent: "$1,600/mo", roi: "15% – 18%" },
  { model: "Junior ADU (JADU Studio)", cost: "$80,000+", rent: "$1,200/mo", roi: "18% – 22%" },
  { model: "Attached ADU (1-Bedroom)", cost: "$180,000+", rent: "$1,900/mo", roi: "13% – 15%" },
  { model: "Detached ADU (2-Bedroom)", cost: "$220,000+", rent: "$2,400/mo", roi: "12% – 14%" },
];

const faqs = [
  {
    question: "Why should landlords build an ADU?",
    answer: "Building an ADU allows landlords to add a second rental income stream on an existing lot without the high cost of buying additional land. This significantly boosts cash flow, increases overall property value, and offers a higher cap rate than traditional multi-family acquisitions.",
  },
  {
    question: "How does CA Senate Bill 9 (SB 9) affect rental properties?",
    answer: "California laws make it highly favorable to build ADUs. In most single-family zones, you can build a detached ADU up to 1,200 sq ft and a Junior ADU up to 500 sq ft, regardless of local lot coverage limits or HOA rules.",
  },
  {
    question: "Will building an ADU trigger a reassessment of my main house property tax?",
    answer: "No. The county will only assess the value of the new construction (the ADU itself), which is added to your existing tax bill. Your primary residence will not be reassessed to current market values.",
  },
  {
    question: "Do you offer construction guarantees?",
    answer: "Yes. We offer fully permitted, turnkey builds with locked-in contract pricing. Once the contract is signed, the price of your build is guaranteed against material cost spikes.",
  },
];

export default function PropertyManagementPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-14 px-6"
        style={{ background: "linear-gradient(135deg, #1A1008 0%, #2A211A 100%)" }}
        aria-labelledby="pm-h1"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="breadcrumb mb-4">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/services">Services</Link><span>/</span>
            <span aria-current="page">Rental Investments</span>
          </nav>
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-sm font-bold bg-rust text-white">
            🏢 B2B — Maximize Rental Yields
          </span>
          <h1 id="pm-h1" className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            ADU Construction for Landlords &amp; Investors
          </h1>
          <p className="text-orange-100/70 text-lg max-w-2xl mb-6">
            Unlock hidden equity in your existing rental properties. We build high-ROI backyard homes and garage conversions starting at $140,000.
          </p>
          <Link href="/book?service=Property+Management" className="btn-rust">
            Get a Rental Yield Analysis
          </Link>
        </div>
      </section>

      <TrustStrip />

      <section className="section bg-cream">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-heading font-black text-2xl md:text-3xl text-espresso mb-4">
                  Double Your Rental Income on a Single Lot
                </h2>
                
                {/* Embed the beautiful garage conversion photo */}
                <div className="my-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                  <img
                    src="/garage-conversion.png"
                    alt="Modern garage conversion ADU exterior with patio and outdoor seating"
                    className="w-full h-auto object-cover max-h-[400px]"
                  />
                </div>

                <p className="text-[#6B5E52] leading-relaxed mb-4">
                  Perris, Moreno Valley, and Inland Empire property owners are facing high acquisition costs for new multi-family assets. Building an ADU is a highly efficient alternative. By converting garages or adding backyard cottages, you bypass land purchase costs, minimize property tax impacts, and leverage existing utility connections to generate high yields.
                </p>
                <p className="text-[#6B5E52] leading-relaxed">
                  KustomXworks provides turnkey design, permit filing, and construction services. We build durable, low-maintenance rental units that withstand tenant wear while commanding premium rents.
                </p>
              </div>

              {/* Investment Menu */}
              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-2">Estimated ADU Investment Metrics</h2>
                <p className="text-sm text-[#6B5E52] mb-6">
                  Approximate construction costs and projected monthly rental yields in the Inland Empire.
                </p>
                <div className="card overflow-hidden bg-white shadow-warm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-espresso text-espresso-text" style={{ backgroundColor: "#2A211A" }}>
                          <th className="p-4 font-heading font-bold text-sm">ADU Build Model</th>
                          <th className="p-4 font-heading font-bold text-sm">Est. Turnkey Cost</th>
                          <th className="p-4 font-heading font-bold text-sm">Est. Monthly Rent</th>
                          <th className="p-4 font-heading font-bold text-sm">Projected ROI</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {investmentModels.map((item) => (
                          <tr key={item.model} className="hover:bg-gray-50/50">
                            <td className="p-4 font-bold text-espresso text-sm">{item.model}</td>
                            <td className="p-4 text-[#6B5E52] text-sm">{item.cost}</td>
                            <td className="p-4 text-[#6B5E52] text-sm font-semibold">{item.rent}</td>
                            <td className="p-4 text-rust text-sm font-black">{item.roi}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-6">FAQ</h2>
                <FAQAccordion faqs={faqs} />
              </div>
            </div>

            <aside className="space-y-6">
              <LeadForm
                variant="compact"
                preselectedService="Property Management"
                title="Request an Investor Consult"
                subtitle="We'll analyze your rental property lot size, setbacks, and local zoning policies."
              />
            </aside>
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to Double Your Cash Flow?"
        subheading="Schedule a free investment and zoning analysis today."
      />
    </>
  );
}
