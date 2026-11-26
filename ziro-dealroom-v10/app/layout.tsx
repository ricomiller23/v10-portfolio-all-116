import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/shared/Sidebar";
import Header from "@/components/shared/Header";
import FooterDisclaimer from "@/components/shared/FooterDisclaimer";

export const metadata: Metadata = {
  title: "ZIRO Health | Investor & Partner Deal Room",
  description: "Private corporate data room and capital raise tracker for ZIRO Health (f/k/a Tristar Wellness Solutions, OTC: TWSI).",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex antialiased">
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0071E3] focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none font-medium text-xs"
        >
          Skip to content
        </a>
        
        {/* Desktop Left Rail */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
          <Header />
          <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
          <FooterDisclaimer />
        </div>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
