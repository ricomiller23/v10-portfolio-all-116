import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/shared/Sidebar";
import Header from "@/components/shared/Header";
import FooterDisclaimer from "@/components/shared/FooterDisclaimer";

export const metadata: Metadata = {
  title: "ZIRO Dealroom II • Investor & Partner Intelligence Portal",
  description: "Private corporate data room, financial models, and capital raise tracker for ZIRO Health (f/k/a Tristar Wellness Solutions, OTC: TWSI).",
  robots: {
    index: false,
    follow: false,
  },
  other: {
    "color-scheme": "dark"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="color-scheme" content="dark" />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="min-h-screen bg-[#070a10] text-[#f8fafc] flex antialiased selection:bg-[#f5d378] selection:text-[#070a10] w-full max-w-full overflow-x-hidden">
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#f5d378] focus:text-[#070a10] focus:rounded-md focus:shadow-lg focus:outline-none font-bold text-xs"
        >
          Skip to content
        </a>
        
        {/* Desktop Left Rail */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen w-full max-w-full overflow-x-hidden bg-[#070a10]">
          <Header />
          <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 lg:p-8 overflow-x-hidden">
            {children}
          </main>
          <FooterDisclaimer />
        </div>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
