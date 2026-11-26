import type { Metadata, Viewport } from 'next';
import './globals.css';
import FreshnessBar from '@/components/FreshnessBar';
import Header from '@/components/Header';
import PolicyTicker from '@/components/PolicyTicker';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'MACRO.WATCH — Global Macro & Central-Bank Monitor',
  description: 'Near-real-time global macroeconomic dashboard tracking central-bank policy decisions, inflation prints, growth vintages, yields, and institutional forecasts with full data provenance.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#FFFFFF] text-[#0B1220]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] antialiased">
        <FreshnessBar />
        <Header />
        <PolicyTicker />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
          {children}
        </main>
        <Footer />
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
