import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHOPPER STRIKE: SKY GRID | 3D Tactical Combat",
  description: "Chopper Strike, Milton Bradley, 1976 — an unofficial non-commercial tribute. Dual-layer 3D tactical aerial warfare.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body className="antialiased overflow-hidden w-screen h-screen bg-[#101311]">
        {children}
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
