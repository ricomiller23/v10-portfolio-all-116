import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { LeadForm } from "@/components/LeadForm";
import { TrustStrip } from "@/components/TrustStrip";
import { CTABand } from "@/components/CTABand";
import { FAQAccordion } from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Vacation Rental ADUs & Airbnb Guest Houses | KustomXworks",
  description:
    "Build a high-earning backyard guest house optimized for Airbnb & VRBO in Palm Springs or Temecula. Fully permitted, turnkey construction starting at $140,000.",
  alternates: { canonical: `${BUSINESS.website}/services/vacation-rental` },
};

const strFeatures = [
  { icon: "🏝️", title: "Indoor-Outdoor Living", desc: "Designed with large sliding glass doors leading to private patios, perfect for desert living." },
  { icon: "🍳", title: "Compact Kitchenettes", desc: "Space-saving luxury kitchens featuring full appliances, island seating, and high-end finishes." },
  { icon: "🛌", title: "Bespoke Suites", desc: "Master bedroom layouts optimized for comfort, closet space, and high guest review ratings." },
  { icon: "🧴", title: "Spa-Like Bathrooms", desc: "Curbless walk-in tile showers, floating vanities, and premium hotel-grade design aesthetics." },
  { icon: "🔒", title: "Keyless Smart Entry", desc: "Integrated smart lock systems allowing seamless remote code generation for check-ins." },
  { icon: "📈", title: "High Rental Yields", desc: "Palm Springs and Temecula ADUs average $150–$350/night, covering construction costs quickly." },
];

const faqs = [
  {
    question: "Are ADUs allowed as short-term rentals?",
    answer: "In California, state ADU laws allow homeowners to build ADUs, but local short-term rental (STR) regulations vary by city. For example, Palm Springs, Temecula, and unincorporated Riverside County have specific permit caps or owner-occupancy requirements. We review local municipal codes during our free zoning check.",
  },
  {
    question: "What design features attract the best Airbnb guests?",
    answer: "High-earning STR ADUs prioritize indoor-outdoor flow, striking modern architecture (great for photos), private patios, spa-like curbless showers, luxury bedding spaces, and integrated smart features like remote keyless locks and smart thermostats.",
  },
  {
    question: "Do you build pools or patio extensions alongside the ADU?",
    answer: "Yes. As licensed general contractors, we provide complete backyard transformations: concrete patios, pergolas, fire pits, custom landscaping, and ADU construction in a single turnkey package.",
  },
  {
    question: "How much rental income can a backyard ADU generate?",
    answer: "In high-demand tourist zones like Palm Springs (desert tourism) and Temecula (wine country), a well-designed 1-bedroom ADU can rent for $150–$300/night on weekends, generating $25,000–$45,000+ in gross annual revenue.",
  },
];

export default function VacationRentalPage() {
  return (
    <>
      <section
        className="py-14 px-6"
        style={{ background: "linear-gradient(135deg, #1A1008 0%, #2A211A 100%)" }}
        aria-labelledby="str-h1"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="breadcrumb mb-4">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/services">Services</Link><span>/</span>
            <span aria-current="page">Vacation Rental</span>
          </nav>
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-sm font-bold bg-rust text-white">
            🏖️ Turnkey Guest Houses &amp; STRs
          </span>
          <h1 id="str-h1" className="font-heading font-black text-4xl md:text-5xl text-white mb-4">
            Vacation Rental ADUs &amp; Airbnb Guest Houses
          </h1>
          <p className="text-orange-100/70 text-lg max-w-2xl mb-6">
            Build a high-earning boutique guest house in your backyard. We design and construct permitted, guest-ready ADUs in Palm Springs, Temecula, and across the Inland Empire.
          </p>
          <Link href="/book?service=Vacation+Rental" className="btn-rust">
            Schedule a Free Zoning &amp; STR Check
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
                  Turn Your Backyard into a High-Yield Destination
                </h2>
                
                {/* Embed the beautiful Palm Springs desert ADU photo */}
                <div className="my-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                  <img
                    src="/palm-springs-adu.png"
                    alt="Modern desert ADU in Palm Springs with glass doors and mountains in background"
                    className="w-full h-auto object-cover max-h-[400px]"
                  />
                </div>

                <p className="text-[#6B5E52] leading-relaxed mb-4">
                  Homeowners in Southern California tourist markets are leveraging backyard ADUs to secure substantial short-term rental yields. Whether you want to host wine tasters in Temecula or desert travelers in Palm Springs, adding a modern, standalone cottage increases your property value and builds a monthly cash-flowing asset.
                </p>
                <p className="text-[#6B5E52] leading-relaxed">
                  At KustomXworks, we don't just build walls — we build boutique hospitality spaces. Our designs maximize natural light, incorporate private outdoor decks, and feature high-end kitchens and bathrooms that stand out on booking platforms and earn 5-star reviews.
                </p>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-5">Features Built for Vacation Rentals</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {strFeatures.map((f) => (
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

              {/* FAQs */}
              <div>
                <h2 className="font-heading font-black text-2xl text-espresso mb-6">FAQ</h2>
                <FAQAccordion faqs={faqs} />
              </div>
            </div>

            <aside className="space-y-6">
              <LeadForm
                variant="compact"
                preselectedService="Vacation Rental"
                title="Request an STR Consult"
                subtitle="We will research permit availability and zoning codes for your address."
              />
            </aside>
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to Build Your Airbnb ADU?"
        subheading="Book a free backyard site analysis — no obligation, no pressure."
      />
    </>
  );
}
