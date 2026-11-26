/**
 * KustomXworks Business Configuration (ADU Division)
 * ─────────────────────────────────────────────────────────────────────────────
 * Configuration file for KustomXworks ADU Builders
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const BUSINESS = {
  name: "KustomXworks ADU Builders",
  tagline: "Custom ADUs Built for Families",
  shortName: "KustomXworks",

  // ── Contact ────────────────────────────────────────────────────────────────
  phone: "(951) 555-4238",           // contact number
  phoneRaw: "9515554238",
  email: "info@kustomxworks.com",
  website: "https://kustomxworks.vercel.app",

  // ── Licensing & Credentials ────────────────────────────────────────────────
  licenseNumber: "1098432",   // General Contracting License
  insured: true,
  backgroundChecked: true,

  // ── Social Proof ──────────────────────────────────────────────────────────
  reviewCount: "84",
  rating: "5.0",
  yearsInBusiness: "8",
  customersServed: "450+",

  // ── Hours ──────────────────────────────────────────────────────────────────
  hours: {
    weekdays: "Mon – Sat: 8AM – 6PM",
    sunday: "Sunday: Closed",
    emergency: "Consultations Available by Appointment",
  },

  // ── Service Area ───────────────────────────────────────────────────────────
  serviceArea: "Inland Empire & Coachella Valley, CA",
  cityCount: 9,

  // ── Offers ─────────────────────────────────────────────────────────────────
  offers: [
    {
      id: "free-consult",
      title: "Free On-Site Consultation",
      description: "Complimentary site analysis and zoning check for your property",
      badge: "FREE",
      eligibility: "All homeowners in the Inland Empire service area",
    },
    {
      id: "financing",
      title: "Flexible Financing Available",
      description: "Low-interest ADU financing options starting at 4.9% APR",
      badge: "4.9% APR",
      eligibility: "Subject to credit approval",
    },
    {
      id: "senior-military",
      title: "Senior & Veteran Credit",
      description: "$2,000 design credit for seniors and veterans",
      badge: "$2,000 CREDIT",
      eligibility: "Active duty military, veterans, and seniors 62+",
    },
  ],

  // ── Trust Points ───────────────────────────────────────────────────────────
  trustPoints: [
    {
      id: "licensed",
      icon: "shield",
      label: "Licensed General Contractor",
      detail: "CSLB License #1098432",
    },
    {
      id: "flat-rate",
      icon: "tag",
      label: "Guaranteed Turnkey Pricing",
      detail: "ADUs starting at $140,000",
    },
    {
      id: "custom-design",
      icon: "layout",
      label: "Custom Designs for Your Family",
      detail: "Tailored to your specific needs",
    },
    {
      id: "quality",
      icon: "hammer",
      label: "High-Quality Craftsmanship",
      detail: "Premium materials, built to last",
    },
    {
      id: "value",
      icon: "trending-up",
      label: "Increase Property Value",
      detail: "Boost equity and flexibility",
    },
    {
      id: "turnkey",
      icon: "check-circle",
      label: "Complete Turnkey Process",
      detail: "Permits, design, and construction",
    },
  ],

  // ── Testimonials ──────────────────────────────────────────────────────────
  testimonials: [
    {
      id: 1,
      quote: "KustomXworks built a beautiful 2-bedroom detached ADU in our backyard for my parents. The process was transparent, and the quality is exceptional.",
      name: "Marcus R.",
      city: "Riverside, CA",
      rating: 5,
    },
    {
      id: 2,
      quote: "We converted our old detached garage into a studio ADU. It's now rented out, covering more than half of our monthly mortgage!",
      name: "Sarah G.",
      city: "Corona, CA",
      rating: 5,
    },
    {
      id: 3,
      quote: "From pulling permits to the final inspection, the team handled everything. They finished on time and within our budget. Highly recommend!",
      name: "David K.",
      city: "Temecula, CA",
      rating: 5,
    },
    {
      id: 4,
      quote: "The design team listened to exactly what we wanted for my grandmother's home. It has wide doors, no-step entry, and looks gorgeous.",
      name: "Elena S.",
      city: "Moreno Valley, CA",
      rating: 5,
    },
    {
      id: 5,
      quote: "Exceptional craftsmanship. They matched the siding and roof of the ADU perfectly with our main house. Very professional team.",
      name: "Robert M.",
      city: "Murrieta, CA",
      rating: 5,
    },
    {
      id: 6,
      quote: "A smart investment. The property value increased immediately, and we have a beautiful guest house for when family visits.",
      name: "Jessica P.",
      city: "Menifee, CA",
      rating: 5,
    },
  ],
} as const;

export type TrustPoint = (typeof BUSINESS.trustPoints)[number];
export type Offer = (typeof BUSINESS.offers)[number];
export type Testimonial = (typeof BUSINESS.testimonials)[number];
