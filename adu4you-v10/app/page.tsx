import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { CITIES } from "@/content/cities";
import { SERVICE_CATEGORIES } from "@/content/services";
import { TrustStrip } from "@/components/TrustStrip";
import { ServiceCard } from "@/components/ServiceCard";
import { CityCard } from "@/components/CityCard";
import { OfferCard } from "@/components/OfferCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTABand } from "@/components/CTABand";
import { LeadForm } from "@/components/LeadForm";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { PhoneIcon, PlayIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Custom ADUs Built for Families | KustomXworks",
  description:
    "KustomXworks specializes in residential ADU construction. Custom designs, high-quality craftsmanship, and turnkey solutions starting at $140,000 in Corona, Murrieta, Temecula, and the Inland Empire.",
  alternates: {
    canonical: BUSINESS.website,
  },
  openGraph: {
    title: "Custom ADUs Built for Families | KustomXworks",
    description:
      "Quality construction, custom designs, and turnkey ADUs starting at $140,000. Increase property value and add space for your family today.",
    url: BUSINESS.website,
  },
};

// JSON-LD — LocalBusiness
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${BUSINESS.website}/#business`,
  name: BUSINESS.name,
  url: BUSINESS.website,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  description: BUSINESS.tagline,
  image: `${BUSINESS.website}/og-image.jpg`,
  priceRange: "$$$",
  openingHours: ["Mo-Sa 08:00-18:00"],
  areaServed: CITIES.map((c) => ({
    "@type": "City",
    name: c.name,
    addressRegion: c.state,
  })),
  address: {
    "@type": "PostalAddress",
    addressRegion: "CA",
    addressCountry: "US",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "License",
    name: `CSLB General Contracting License #${BUSINESS.licenseNumber}`,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
    bestRating: "5",
  },
};

export default function HomePage() {
  const featuredServices = SERVICE_CATEGORIES.flatMap((c) => c.services);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1A1008 0%, #2A211A 40%, #3D2C1F 100%)",
        }}
        aria-labelledby="hero-heading"
      >
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20z' fill='%23E51D24' fill-opacity='0.15' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="container-site relative z-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              {/* Trust chips */}
              <div className="flex flex-wrap gap-2 mb-6 animate-fade-up">
                <span className="trust-chip text-xs bg-rust/20 text-white border border-rust/30">
                  ✓ CSLB Licensed General Contractor
                </span>
                <span className="trust-chip text-xs bg-rust/20 text-white border border-rust/30">
                  ✓ Inland Empire & Coachella Valley
                </span>
                <span className="trust-chip text-xs bg-rust/20 text-white border border-rust/30">
                  ✓ Turnkey Design & Build
                </span>
              </div>

              <h1
                id="hero-heading"
                className="font-heading font-black text-4xl md:text-6xl text-white leading-tight mb-5 animate-fade-up-delay-1"
              >
                CUSTOM ADUs<br />
                <span className="text-rust">BUILT FOR FAMILIES.</span>
              </h1>

              <div className="h-0.5 w-24 bg-rust mb-6" />

              <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-2 font-heading">
                Quality Construction. Custom Solutions.
              </h3>
              
              <p className="text-lg text-gray-200 mb-4 max-w-2xl leading-relaxed">
                We specialize in residential ADU construction — designed for comfort, built for lasting value.
              </p>

              <div className="inline-flex items-center gap-3 bg-[#C1502E] text-white font-heading font-black text-xl px-5 py-3 rounded-lg shadow-lg mb-8">
                <span>ADUs STARTING AT</span>
                <span className="text-2xl border-l border-white/30 pl-3">$140,000</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
                <Link href="/book" className="btn-rust text-base px-8 py-4">
                  Schedule Zoning Check
                </Link>
                <Link href="/book?type=estimate" className="btn-outline text-base px-8 py-4 border-white/40 text-white hover:bg-white/10">
                  Get Free Estimate
                </Link>
              </div>

              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-2 mt-6 text-gray-200 font-semibold hover:text-white transition-colors"
                aria-label={`Call us: ${BUSINESS.phone}`}
              >
                <PhoneIcon size={18} className="text-rust" aria-hidden="true" />
                <span>Call Us Today: <strong className="text-white">{BUSINESS.phone}</strong></span>
              </a>
            </div>

            <div className="lg:col-span-5 hidden lg:block animate-fade-in">
              <img
                src="/hero-adu.png"
                alt="KustomXworks Custom Backyard ADU"
                className="rounded-2xl shadow-2xl border-4 border-white/10 max-w-full h-auto object-cover aspect-square"
              />
            </div>
          </div>
        </div>


        {/* Diagonal cut */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: "60px" }}>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
            <path d="M0,60 L1440,0 L1440,60 Z" fill="#F7F1E8" />
          </svg>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <TrustStrip variant="tan" />

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section bg-cream" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="services-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              Turnkey ADU Solutions
            </h2>
            <p className="text-[#6B5E52] max-w-xl mx-auto">
              From garage conversions to standalone detached backyard homes, we handle everything from design to permits to construction.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredServices.map((svc) => (
              <ServiceCard key={svc.id} service={svc} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="btn-outline">
              View ADU Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA MAP ── */}
      <section className="section bg-white" aria-labelledby="areas-heading">
        <div className="container-site">
          <div className="text-center mb-10">
            <h2 id="areas-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              Serving the Inland Empire
            </h2>
            <p className="text-[#6B5E52] max-w-xl mx-auto">
              We design and build custom ADUs across the region. Click any city to view local zoning insights.
            </p>
          </div>
          <ServiceAreaMap cities={CITIES} />
        </div>
      </section>

      {/* ── WHY ADU 4 YOU ── */}
      <section className="section bg-cream" aria-labelledby="why-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="why-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              Why KustomXworks?
            </h2>
            <p className="text-[#6B5E52] max-w-xl mx-auto">
              Over {BUSINESS.customersServed} families have trusted us to build their guest houses and rentals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS.trustPoints.map((point) => (
              <div key={point.id} className="card p-6 flex gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#D8C4A8" }}
                >
                  <span className="text-rust font-black text-xl">✓</span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-espresso mb-1">{point.label}</h3>
                  <p className="text-sm text-[#6B5E52]">{point.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OFFERS ── */}
      <section className="section bg-white" aria-labelledby="offers-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="offers-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              Limited-Time Offers
            </h2>
            <p className="text-[#6B5E52]">
              We believe great service should be accessible to everyone.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section bg-cream" aria-labelledby="reviews-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="reviews-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              What Our Customers Say
            </h2>
            <p className="text-[#6B5E52]">
              {BUSINESS.rating} stars · {BUSINESS.reviewCount} reviews across Google and more
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {BUSINESS.testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/reviews" className="btn-outline">
              Read All Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CITY GRID ── */}
      <section className="section bg-white" aria-labelledby="cities-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="cities-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-3">
              Find Your City
            </h2>
            <p className="text-[#6B5E52]">
              Each city page has local-specific info about common issues, neighborhoods, and services.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CITIES.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>
        </div>
      </section>

      {/* ── LEAD FORM ── */}
      <section className="section bg-cream" id="estimate" aria-labelledby="form-heading">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 id="form-heading" className="font-heading font-black text-3xl md:text-4xl text-espresso mb-4">
                Get Your Free Estimate Today
              </h2>
              <p className="text-[#6B5E52] mb-6 text-lg">
                Tell us what you need and we&rsquo;ll get back to you same business day with a flat-rate quote — no obligation.
              </p>
              <div className="space-y-3">
                {BUSINESS.trustPoints.slice(0, 4).map((p) => (
                  <div key={p.id} className="flex items-center gap-2 text-sm font-semibold text-espresso">
                    <span className="w-5 h-5 rounded-full bg-rust flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </span>
                    {p.label}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <CTABand />
    </>
  );
}
