export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  bookingParam?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "adu-models",
    name: "ADU Construction Models",
    services: [
      {
        id: "detached-adu",
        name: "Detached ADUs",
        description:
          "Standalone backyard cottages or tiny homes. Ideal for rental income, guest houses, or multi-generational family living.",
        icon: "home",
        category: "adu-models",
        bookingParam: "Detached ADU Build",
      },
      {
        id: "attached-adu",
        name: "Attached ADUs",
        description:
          "ADUs physically connected to your primary home. Perfect for extending your existing living space with a private suite.",
        icon: "layers",
        category: "adu-models",
        bookingParam: "Attached ADU Build",
      },
      {
        id: "garage-conversion",
        name: "Garage Conversions",
        description:
          "Convert your underutilized garage into a modern, fully permitted living space. The fastest and most cost-effective ADU option.",
        icon: "door-closed",
        category: "adu-models",
        bookingParam: "Garage Conversion ADU",
      },
      {
        id: "jadu",
        name: "Junior ADUs (JADUs)",
        description:
          "Smaller units (up to 500 sq ft) created within the walls of a primary residence. Perfect for single rooms or attached suites.",
        icon: "layout",
        category: "adu-models",
        bookingParam: "Junior ADU Build",
      },
    ],
  },
  {
    id: "adu-phases",
    name: "ADU Planning & Construction Phases",
    services: [
      {
        id: "design-permits",
        name: "Custom Design & Permits",
        description:
          "Our architects handle complete drafting, site analysis, local zoning compliance, and pull all municipal building permits.",
        icon: "file-text",
        category: "adu-phases",
        bookingParam: "Design & Zoning Consult",
      },
      {
        id: "turnkey-build",
        name: "Turnkey Construction",
        description:
          "From grading and foundation pouring to framing, electrical, plumbing, insulation, roofing, and luxury interior finishes.",
        icon: "hammer",
        category: "adu-phases",
        bookingParam: "Turnkey Construction Consult",
      },
      {
        id: "value-assessment",
        name: "ROI & Equity Analysis",
        description:
          "Free financial review detailing projected rental income, property tax impact, and home equity increase for your specific lot.",
        icon: "trending-up",
        category: "adu-phases",
        bookingParam: "ROI Assessment",
      },
    ],
  },
];

export const ALL_SERVICES: Service[] = SERVICE_CATEGORIES.flatMap(
  (cat) => cat.services
);

export const SERVICE_NAMES: string[] = ALL_SERVICES.map((s) => s.name);

