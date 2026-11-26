import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Summary Judgment | Hub V3",
  description: "Active Escalations & Agent Operational Status",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        {children}
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
