import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import { NavProvider } from "@/context/NavContext";

export const metadata: Metadata = {
  title: "🐺 ACQUISITION — Career Penetration Agent",
  description: "Career Displacement & Market Penetration Command Center. Strategic offensive layer for market capture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body>
        <NavProvider>
          <MobileNav />
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              {children}
            </main>
          </div>
        </NavProvider>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
