import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'COURT DEB — Legal Documentation System',
  description: 'Private workplace abuse and discrimination documentation system',
  robots: 'noindex, nofollow',
};

export const viewport = {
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/v10-responsive.css" />
      </head>
      <body>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Navigation />
          <main className="main-content">
            {/* Ambient glow */}
            <div
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: 600,
                height: 600,
                background: 'radial-gradient(circle at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 70%)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '40px 40px',
                maxWidth: 1200,
              }}
              className="content-padding"
            >
              {children}
            </div>
          </main>
        </div>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
