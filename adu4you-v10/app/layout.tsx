import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { EmergencyBar } from "@/components/EmergencyBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallFab } from "@/components/MobileCallFab";
import { BUSINESS } from "@/content/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.website),
  title: {
    default: `${BUSINESS.name} | Inland Empire & Desert ADU Builder`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description:
    "KustomXworks ADU Construction — Licensed, insured ADU builder serving Corona, Murrieta, Temecula, Perris, Moreno Valley, Norco, Hemet, Beaumont & Palm Springs, CA.",
  keywords: [
    "ADU builder",
    "Inland Empire ADU builder",
    "Coachella Valley ADU builder",
    "licensed ADU builder California",
    "home repair",
    "Corona ADU builder",
    "Palm Springs ADU builder",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.website,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Inland Empire & Desert ADU Builder`,
    description:
      "Licensed & insured ADU construction across the Inland Empire and Coachella Valley. Same-week service, flat-rate pricing, satisfaction guaranteed.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} | Inland Empire & Desert ADU Builder`,
    description:
      "Licensed & insured ADU builder across the Inland Empire & Coachella Valley.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        {/* GA4 / GTM placeholder */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script> */}
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="font-body bg-cream">
        <EmergencyBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallFab />
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
