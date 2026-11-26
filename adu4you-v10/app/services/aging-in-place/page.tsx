import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { LeadForm } from "@/components/LeadForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { TrustStrip } from "@/components/TrustStrip";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Senior-Friendly ADUs & Mother-in-Law Suites | KustomXworks",
  description:
    "Custom, fully accessible backyard ADUs and mother-in-law suites featuring zero-step entry, wide doors, curbless showers, and open layouts in the Inland Empire.",
  alternates: { canonical: `${BUSINESS.website}/services/aging-in-place` },
};

const modifications = [
  { icon: "♿", name: "No-Step Entryways", desc: "Zero-threshold entries and subtle ramps to allow smooth walker or wheelchair access." },
  { icon: "🚪", name: "Wide Doorways & Halls", desc: "36-inch wide doors and spacious hallways for easy mobility throughout the unit." },
  { icon: "🚿", name: "Curbless Showers", desc: "Roll-in, barrier-free showers equipped with custom grab bars and bench seating options." },
  { icon: "🍳", name: "Accessible Kitchens", desc: "Lowered countertops, pull-out shelving, and easily reachable appliances for independent cooking." },
  { icon: "🏠", name: "Single-Story Layouts", desc: "All essential living areas (bedroom, bath, kitchen) designed on one level with no stairs." },
  { icon: "👟", name: "Slip-Resistant Flooring", desc: "High-traction, durable luxury vinyl plank flooring that prevents slips and falls." },
  { icon: "💡", name: "Smart Lighting & Safety", desc: "Motion-activated nightlights, smart thermostat integration, and emergency pull cords." },
  { icon: "📐", name: "Zoning & Compliance", desc: "We handle CA Senate Bill 9 / ADU law compliance to secure permits quickly." },
];

const faqs = [
  {
    question: "What makes an ADU senior-friendly?",
    answer: "Senior-friendly ADUs incorporate Universal Design principles: zero-step entries, 36-inch wide doorways, roll-in curbless showers with grab bars, lever-style handles, slip-resistant flooring, and open-concept layouts that allow for easy navigation and wheelchair turning radiuses.",
  },
  {
    question: "Can we build a senior ADU close to the main house?",
    answer: "Yes. In California, detached ADUs can be built in your backyard, often as close as 4 feet to the property lines and within a short walk of the primary residence, allowing you to keep aging parents close by while maintaining privacy.",
  },
  {
    question: "How long does it take to build an accessible ADU?",
    answer: "Typically, the entire process takes 6–9 months: 2–3 months for custom design, engineering, and city permitting, followed by 4–6 months of physical construction. We manage the entire process from start to finish.",
  },
  {
    question: "Do you offer financing for senior ADUs?",
    answer: "Yes, we work with leading lenders to offer custom ADU financing options, including home equity lines of credit (HELOC), construction loans, and specialized senior housing finance options.",
  },
  {
    question: "What is the $2,000 credit for senior ADUs?",
    answer: "We offer a $2,000 design credit to help seniors and veterans cover the cost of customizing their ADU blueprints for accessibility. Mention this credit when you schedule your consultation.",
  },
];

export default function AgingInPlacePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Senior-Friendly ADUs & Mother-in-Law Suites",
    provider: { "@type": "HomeAndConstructionBusiness", name: BUSINESS.name },
    description: "Custom accessible backyard ADUs, guest houses, and mother-in-law suites for seniors.",
    areaServed: ["Hemet, CA", "Palm Springs, CA", "Corona, CA", "Temecula, CA", "Inland Empire, CA"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section
        className="py-14 px-6"
        style={{ background: "linear-gradient(135deg, #1A1008 0%, #2A211A 100%)" }}
        aria-labelledby="aip-h1"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="breadcrumb mb-4">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/services">Services</Link><span>/</span>
            <span aria-current="page">Mother-in-Law Suites</span>
          </nav>
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-sm font-bold bg-rust text-white">
            ❤️ Senior Friendly — $2,000 Credit
          </span>
          <h1 id="aip-h1" className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            Senior-Friendly ADUs &amp; Mother-in-Law Suites
          </h1>
          <p className="text-orange-100/70 text-lg max-w-2xl mb-6">
            Keep your family close. We build secure, accessible, independent backyard homes designed for comfort, safety, and lasting quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/book?service=Aging-in-Place" className="btn-rust">
              Schedule Free Site Consultation
            </Link>
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}>
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </section>

      <TrustStrip />

      <section className="section bg-cream">
        <div className="container-site">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-heading font-black text-2xl md:text-3xl text-espresso mb-4">
                  Accessible, Safe, and Independent Living
                </h2>
                
                {/* Embed the beautiful ADU interior photo */}
                <div className="my-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                  <img
                    src="/adu-interior.png"
                    alt="Senior friendly open concept ADU interior with wide kitchen and sliding glass door"
                    className="w-full h-auto object-cover max-h-[400px]"
                  />
                </div>

                <p className="text-[#6B5E52] leading-relaxed mb-4">
                  Building a backyard home (ADU) is the perfect solution for families wanting to keep aging parents close by while preserving independence and privacy for both households. Instead of expensive assisted living facilities, an ADU builds long-term property wealth and creates a custom-tailored environment.
                </p>
                <p className="text-[#6B5E52] leading-relaxed">
                  KustomXworks specializes in Universal Design. We translate accessibility needs into elegant, high-end architectural layouts. Our senior-friendly builds eliminate fall risks, ensure seamless wheelchair turning radiuses, and match the aesthetic style of your main residence.
                </p>
              </div>

              {/* Features grid */}
              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-6">Key Accessibility Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {modifications.map((mod) => (
                    <div key={mod.name} className="card p-5 flex gap-4 bg-white">
                      <div className="text-2xl flex-shrink-0" aria-hidden="true">{mod.icon}</div>
                      <div>
                        <h3 className="font-heading font-bold text-espresso mb-1">{mod.name}</h3>
                        <p className="text-sm text-[#6B5E52]">{mod.desc}</p>
                      </div>
                    </div>
                  ))}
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
                preselectedService="Aging-in-Place"
                title="Schedule a Site Analysis"
                subtitle="We will review your lot dimensions, setbacks, and utilities at no charge."
              />
              <div className="card p-5 border-l-4 bg-white" style={{ borderColor: "#C1502E" }}>
                <p className="font-heading font-bold text-espresso mb-2">Senior &amp; Veteran Credit</p>
                <p className="text-[#6B5E52] text-sm">
                  We offer a $2,000 design credit to help seniors and veterans cover the cost of customizing their ADU blueprints for accessibility.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to Keep Your Family Close?"
        subheading="Book a free backyard site analysis — no obligation, no pressure."
      />
    </>
  );
}
