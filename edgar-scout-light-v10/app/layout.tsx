import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EDGAR Insider Scout | Institutional Intelligence",
  description:
    "Institutional intelligence on OTC insider activity, restricted shares, and aged debt — sourced from public SEC filings.",
};

import { CommandBar } from "@/components/v2/CommandBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0, viewport-fit=cover" />
        <meta name="color-scheme" content="dark" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body className="min-h-full flex flex-col bg-[#070a10] text-[#f8fafc] selection:bg-[#f5d378]/25 selection:text-[#f5d378]">
        <Providers>
        <TooltipProvider>
          {children}
        </TooltipProvider>
        </Providers>
        <CommandBar />
        <Toaster theme="dark" position="bottom-right" richColors />
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
