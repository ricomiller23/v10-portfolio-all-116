import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "HARVEST.WATCH — Global Food Security, Crop & Agricultural-Market Monitor",
  description: "Always-fresh public-data monitor tracking international food price indices, crop production forecasts, and IPC acute food insecurity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body className="min-h-screen flex flex-col bg-white text-text-body antialiased">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Footer />
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
