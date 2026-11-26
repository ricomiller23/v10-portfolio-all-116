import type { Metadata, Viewport } from 'next';
import './globals.css';
import FreshnessHeader from '../components/FreshnessHeader';
import Navbar from '../components/Navbar';

export const metadata: Metadata = {
  title: 'ARSENAL — Global Defence Economy & Arms Transfers',
  description: 'Authoritative tracking of global military expenditures, arms transfers, and procurement notifications. Strict 4-unit system typing invariant.',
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
            <div>ARSENAL Intelligence Systems — Part of THE MONITOR SERIES. Strictly Light-Theme Public Registry.</div>
            <div className="font-mono text-[11px] text-gray-400">Parity Benchmark: Brent $103.50/bbl | World Milex: $2,887B</div>
          </div>
        </footer>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
