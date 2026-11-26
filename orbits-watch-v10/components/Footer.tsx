import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bg-subtle border-t border-border mt-16 py-8 text-sm text-text-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="font-bold text-text">ORBITS.WATCH</div>
            <div className="text-xs text-text-faint">Part 17 of THE MONITOR SERIES — VOLUME II</div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <Link href="/method" className="hover:text-brand">Watch ≠ Alert</Link>
            <Link href="/method" className="hover:text-brand">Ordinal Scales (No Math)</Link>
            <Link href="/method" className="hover:text-brand">NET Launch Precision</Link>
            <Link href="/method" className="hover:text-brand">NOAA Server-Proxy Architecture</Link>
            <Link href="/admin" className="hover:text-brand">Feeds Status</Link>
          </div>
        </div>
        <div className="text-xs text-text-faint border-t border-border pt-4">
          Notice: Space weather scales (G, S, R) run 1–5 and are strictly ordinal categories. They are never summed or averaged. 
          Launch dates carry explicit confidence tags (NET, target, confirmed). Data proxied exclusively server-side from NOAA SWPC and Launch Library 2.
        </div>
      </div>
    </footer>
  );
}
