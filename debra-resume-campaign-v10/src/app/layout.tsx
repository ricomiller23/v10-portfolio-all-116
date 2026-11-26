import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Debra Friednash | Resume Campaign",
    description: "Executive assistant resume email campaign manager",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={inter.variable}>
            <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body>{children}  <script src="/v10-suite.js" defer></script>
      </body>
        </html>
    );
}
