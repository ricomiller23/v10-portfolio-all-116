import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";

export const metadata: Metadata = {
  title: "ADU Project Gallery | KustomXworks",
  description:
    "Explore our gallery of completed detached ADUs, garage conversions, attached suites, and interior designs across the Inland Empire.",
  alternates: { canonical: `${BUSINESS.website}/gallery` },
};

// Real ADU project gallery items mapped to theadustore.com designs
const galleryItems = [
  {
    title: "Tiny Home 6 Harmony",
    location: "Corona, CA",
    image: "/tiny-home-harmony.png",
    category: "detached",
    specs: "348 sq ft · Compact Studio Cabin",
  },
  {
    title: "Tiny 2-Story",
    location: "Temecula, CA",
    image: "/adu-2story.png",
    category: "detached",
    specs: "507 sq ft · Dual-Level Cozy Cottage",
  },
  {
    title: "Tiny SH3",
    location: "Murrieta, CA",
    image: "/garage-conversion.png",
    category: "garage-conversion",
    specs: "540 sq ft · Sleek Modern Design",
  },
  {
    title: "Tiny 2BR",
    location: "Riverside, CA",
    image: "/hero-adu.png",
    category: "detached",
    specs: "564 sq ft · 2 Bedroom Modular ADU",
  },
  {
    title: "ADU 12",
    location: "Palm Springs, CA",
    image: "/palm-springs-adu.png",
    category: "detached",
    specs: "627 sq ft · Spacious Single-Story Build",
  },
  {
    title: "Modern Backyard Office Pod",
    location: "Norco, CA",
    image: "/adu-office.png",
    category: "detached",
    specs: "200 sq ft · Work-from-Home Studio",
  },
  {
    title: "Luxury ADU Bathroom Finish",
    location: "Hemet, CA",
    image: "/adu-bathroom.png",
    category: "interior-finish",
    specs: "Curbless Tile Walk-In Shower",
  },
  {
    title: "Luxury ADU Kitchen & Living",
    location: "Moreno Valley, CA",
    image: "/adu-interior.png",
    category: "interior-finish",
    specs: "Open-Concept Scandinavian Design",
  },
];



export default function GalleryPage() {
  return (
    <>
      <section
        className="py-14 px-6"
        style={{ background: "linear-gradient(135deg, #1A1008 0%, #2A211A 100%)" }}
        aria-labelledby="gallery-h1"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="breadcrumb mb-4">
            <Link href="/">Home</Link><span>/</span>
            <span aria-current="page">Gallery</span>
          </nav>
          <h1 id="gallery-h1" className="font-heading font-black text-4xl md:text-5xl text-white mb-3">
            ADU Project Gallery
          </h1>
          <p className="text-orange-100/70 text-lg">
            Beautiful, fully permitted ADU builds completed across the Inland Empire.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-label="Gallery">
        <div className="container-site">
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <article
                key={item.title + item.location}
                className="card overflow-hidden group shadow-warm hover:shadow-warm-lg transition-all duration-300"
                aria-label={`${item.title} in ${item.location}`}
              >
                {/* Image block */}
                <div className="relative h-64 overflow-hidden bg-espresso">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-rust text-white text-xs font-heading font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    {item.category.replace("-", " ")}
                  </div>
                </div>
                
                <div className="p-5 bg-white">
                  <h3 className="font-heading font-black text-lg text-espresso mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-gray-500 mb-2">
                    {item.location}
                  </p>
                  <p className="text-xs font-bold text-rust font-heading tracking-wide uppercase">
                    {item.specs}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/book" className="btn-rust">
              Schedule Free Site Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
