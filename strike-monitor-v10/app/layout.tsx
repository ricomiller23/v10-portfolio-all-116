import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppHeader } from "@/components/AppHeader";
import { FreshnessBar } from "@/components/FreshnessBar";
import { EnergyTicker } from "@/components/EnergyTicker";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"]
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"]
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFFFFF"
};

export const metadata: Metadata = {
  title: "STRIKE.MONITOR — Ukraine–Russia Strike Exchange Tracker",
  description:
    "Open-source tracking of strikes and attacks between Ukraine and Russia. 24-month archive, sourced and timestamped, with belligerent claims separated from verified reporting.",
  keywords: [
    "Ukraine Russia war",
    "strike tracker",
    "drone attacks",
    "missile waves",
    "refinery strikes",
    "deep strikes",
    "energy infrastructure",
    "OSINT",
    "Shahed",
    "Iskander"
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body className="bg-bg text-text-body font-ui min-h-screen flex flex-col antialiased selection:bg-brand-soft selection:text-brand-ink">
        <AppHeader />
        <FreshnessBar />
        <EnergyTicker />
        <main className="flex-1">{children}</main>
        <Footer />
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
