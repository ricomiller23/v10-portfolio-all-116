import type { Metadata, Viewport } from 'next';
import './globals.css';
import FreshnessHeader from '../components/FreshnessHeader';
import Navbar from '../components/Navbar';

export const metadata: Metadata = {
  title: 'THEATER — Global Armed Conflict Monitor',
  description: 'Authoritative real-time intelligence across 14 active conflict theaters. Zero unscientific averaging of casualty data; strict provenance tracking and empirical bounds.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body className="bg-[#FFFFFF] text-[#0F172A] min-h-screen flex flex-col">
        <FreshnessHeader />
        <Navbar />
        <main className="flex-1 bg-[#FFFFFF]">{children}</main>
        <footer className="border-t border-[#E4E9F0] py-6 px-4 bg-[#F6F8FB] text-xs text-gray-500 text-center">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <div>THEATER Intelligence Systems — Part of THE MONITOR SERIES. Strictly Light-Theme Public Registry.</div>
            <div className="font-mono text-[11px] text-gray-400">Parity Benchmark: Brent $103.50/bbl | ACLED: 204,605 Events</div>
          </div>
        </footer>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
