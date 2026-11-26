import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desk 144 — restricted-securities sourcing",
  description:
    "Daily SEC Form 144 sweep: ranked OTC block-purchase targets by motivation, stuckness, and size.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body>{children}  <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
