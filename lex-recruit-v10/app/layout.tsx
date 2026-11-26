import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEX-RECRUIT • Lateral Partner Talent Acquisition & Intelligence CRM",
  description: "Lateral legal counsel recruiting platform, portable book-of-business intelligence, lateral partner due diligence, and multi-stage confidential drip campaign manager.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full antialiased" style={{ colorScheme: "dark" }}>
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="min-h-full flex flex-col bg-[#070a10] text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
        {children}
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
