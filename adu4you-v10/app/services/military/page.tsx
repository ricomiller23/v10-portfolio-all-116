import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { LeadForm } from "@/components/LeadForm";
import { TrustStrip } from "@/components/TrustStrip";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Military Family ADU Program | KustomXworks — $2,000 Veteran Design Credit",
  description:
    "$2,000 custom ADU design credit for active duty military & veterans. KustomXworks proudly builds backyard homes and garage conversions near March ARB and across the Inland Empire.",
  alternates: { canonical: `${BUSINESS.website}/services/military` },
};

export default function MilitaryPage() {
  return (
    <>
      <section
        className="py-14 px-6"
        style={{ background: "linear-gradient(135deg, #1A1008 0%, #2A211A 100%)" }}
        aria-labelledby="mil-h1"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="breadcrumb mb-4">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/services">Services</Link><span>/</span>
            <span aria-current="page">Military Program</span>
          </nav>
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-sm font-bold bg-rust text-white">
            🎖️ Active Duty &amp; Veteran Program
          </span>
          <h1 id="mil-h1" className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            Military Family ADU Program
          </h1>
          <p className="text-orange-100/70 text-lg max-w-2xl mb-6">
            Proudly serving those who serve. We offer active duty, veterans, and military families a $2,000 custom design credit toward building backyard guest houses and rental units.
          </p>
          <Link href="/book?service=Military+Package" className="btn-rust">
            Apply for Military ADU Credit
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
                  Building Stability and Value for Military Families
                </h2>
                
                {/* Embed the beautiful cottage ADU photo */}
                <div className="my-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                  <img
                    src="/hero-adu.png"
                    alt="Cottage style backyard ADU with porch roof and columns"
                    className="w-full h-auto object-cover max-h-[400px]"
                  />
                </div>

                <p className="text-[#6B5E52] leading-relaxed mb-4">
                  Whether you are settling down after service or looking to build passive income while stationed near March Air Reserve Base, an ADU is one of the smartest investments a military family can make. By building a backyard home or converting a garage, you create an independent living space that can house parents, return high monthly rental yields, or serve as a guest retreat.
                </p>
                <p className="text-[#6B5E52] leading-relaxed">
                  KustomXworks is committed to providing absolute transparency and priority scheduling. We handle the entire process — from zoning analysis to city permitting and turnkey construction — allowing you to focus on your family.
                </p>
              </div>

              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-5">Military Program Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: "💵", title: "$2,000 Design Credit", desc: "Applied directly to reduce the cost of custom blueprints, architectural layout, and city submittal." },
                    { icon: "🛡️", title: "General Contractor Vetted", desc: "Fully licensed, bonded, and insured CSLB general contracting team." },
                    { icon: "📅", title: "Permit Fast-Tracking", desc: "Priority filing with city building departments to secure permits as quickly as possible." },
                    { icon: "🏠", title: "Turnkey Project Delivery", desc: "No coordinating subcontractors — we handle foundation, framing, plumbing, electrical, and finish trades." },
                    { icon: "📊", title: "VA Refinance Options", desc: "We coordinate with military-friendly lenders to assist in financing your ADU through VA loans or cash-out refis." },
                    { icon: "📞", title: "Dedicated Advisor", desc: "Direct cell access to your project supervisor for updates, scheduling, and remote project tracking." },
                  ].map((f) => (
                    <div key={f.title} className="card p-5 flex gap-4 bg-white">
                      <div className="text-2xl" aria-hidden="true">{f.icon}</div>
                      <div>
                        <h3 className="font-heading font-bold text-espresso mb-1">{f.title}</h3>
                        <p className="text-sm text-[#6B5E52]">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 border-l-4 bg-white" style={{ borderColor: "#C1502E" }}>
                <h3 className="font-heading font-bold text-xl text-espresso mb-2">March ARB &amp; Moreno Valley</h3>
                <p className="text-[#6B5E52] text-sm leading-relaxed">
                  We specialize in building ADUs in the Moreno Valley, Riverside, and March Air Reserve Base corridors. Our team is expert in local lot sizes, setback rules, and utilities connections unique to these communities.
                </p>
                <Link href="/adu-builder/moreno-valley" className="text-rust font-bold text-sm mt-3 inline-block">
                  View Moreno Valley ADU Guide →
                </Link>
              </div>
            </div>

            <aside className="space-y-6">
              <LeadForm
                variant="compact"
                preselectedService="Military Package"
                title="Apply for ADU Program"
                subtitle="Provide your address for a free lot setback and utility feasibility check."
              />
            </aside>
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to Secure Your Family's Future?"
        subheading="Book a free backyard site analysis and claim your $2,000 design credit."
      />
    </>
  );
}
