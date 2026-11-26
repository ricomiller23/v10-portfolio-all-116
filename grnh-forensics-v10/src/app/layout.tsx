import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GRNH Forensics | GreenGro Technologies Stock Anomaly & Securities Fraud Database",
  description: "Comprehensive securities fraud audit desk and evidentiary database tracking 107M+ GRNH shares, 562 hard drive source documents, certificate-to-opinion links, and the progression from legal placement to federal felony indictment.",
  keywords: ["GRNH", "GreenGro Technologies", "Ira Gaines", "James Haas", "Securities Fraud", "Rule 144", "Stock Forensics", "Transfer Agent Anomaly"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="bg-[#070a10] text-[#f3f4f6] min-h-screen antialiased selection:bg-[#f5d378]/20 selection:text-[#f5d378]">{children}  <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
