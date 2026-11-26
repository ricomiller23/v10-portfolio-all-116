import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { CITIES } from "@/content/cities";
import { SERVICE_CATEGORIES } from "@/content/services";
import { PhoneIcon, MailIcon, ClockIcon, ShieldCheckIcon, MapPinIcon } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const serviceLinks = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.services.slice(0, 3)
  ).slice(0, 8);

  return (
    <footer className="bg-espresso text-espresso-text" style={{ backgroundColor: "#2A211A", color: "#F7F1E8" }}>
      {/* Main footer grid */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-rust flex items-center justify-center flex-shrink-0">
                <span className="text-white font-heading font-black text-lg">A</span>
              </div>
              <div>
                <div className="font-heading font-black text-white text-lg leading-tight">KustomXworks</div>
                <div className="text-xs font-semibold leading-tight text-white/70">Custom ADU Builders</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#9CA3AF" }}>
              {BUSINESS.tagline}. Serving {BUSINESS.cityCount} cities across the Inland Empire &amp; Coachella Valley with licensed, insured turnkey ADU construction.
            </p>
            <div className="space-y-3">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-2 text-sm font-bold hover:text-rust transition-colors"
                style={{ color: "#F7F1E8" }}
              >
                <PhoneIcon size={16} className="text-rust" aria-hidden="true" />
                {BUSINESS.phone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 text-sm hover:text-rust transition-colors"
                style={{ color: "#9CA3AF" }}
              >
                <MailIcon size={16} style={{ color: "#C1502E" }} aria-hidden="true" />
                {BUSINESS.email}
              </a>
              <div className="flex items-start gap-2 text-sm" style={{ color: "#9CA3AF" }}>
                <ClockIcon size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#C1502E" }} aria-hidden="true" />
                <div>
                  <div>{BUSINESS.hours.weekdays}</div>
                  <div>{BUSINESS.hours.sunday}</div>
                  <div className="font-semibold" style={{ color: "#F7F1E8" }}>{BUSINESS.hours.emergency}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "All Services", href: "/services" },
                { label: "Book Online", href: "/book" },
                { label: "Pricing", href: "/pricing" },
                { label: "Gallery", href: "/gallery" },
                { label: "Reviews", href: "/reviews" },
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-rust transition-colors"
                    style={{ color: "#9CA3AF" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services#${svc.id}`}
                    className="text-sm hover:text-rust transition-colors"
                    style={{ color: "#9CA3AF" }}
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/aging-in-place" className="text-sm hover:text-rust transition-colors" style={{ color: "#9CA3AF" }}>
                  Aging-in-Place
                </Link>
              </li>
              <li>
                <Link href="/services/property-management" className="text-sm hover:text-rust transition-colors" style={{ color: "#9CA3AF" }}>
                  Property Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-5">Service Areas</h3>
            <ul className="space-y-2.5">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/adu-builder/${city.slug}`}
                    className="flex items-center gap-1.5 text-sm hover:text-rust transition-colors"
                    style={{ color: "#9CA3AF" }}
                  >
                    <MapPinIcon size={12} aria-hidden="true" />
                    {city.name}, {city.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Trust row */}
      <div className="border-t py-6" style={{ borderColor: "#3D3028" }}>
        <div className="container-site flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon size={16} style={{ color: "#C1502E" }} aria-hidden="true" />
            <span style={{ color: "#9CA3AF" }}>
              Licensed &amp; Insured — CSLB #{BUSINESS.licenseNumber}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ color: "#C1502E" }}>★</span>
            <span style={{ color: "#9CA3AF" }}>
              {BUSINESS.rating} Stars · {BUSINESS.reviewCount} Reviews
            </span>
          </div>
          <div style={{ color: "#9CA3AF" }}>
            Satisfaction Guaranteed
          </div>
          <div style={{ color: "#9CA3AF" }}>
            Background-Checked Pros
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t py-5" style={{ borderColor: "#3D3028" }}>
        <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "#6B5E52" }}>
          <p>© {currentYear} {BUSINESS.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-rust transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-rust transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-rust transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
