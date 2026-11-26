'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  AlertTriangle,
  Users,
  FileSearch,
  Landmark,
  FileOutput,
  Scale,
  Settings,
  ShieldAlert,
  Target,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard', desc: 'Overview & stats' },
  { href: '/incidents', icon: AlertTriangle, label: 'Incidents', desc: 'Log workplace abuses' },
  { href: '/people', icon: Users, label: 'People', desc: 'Persons of interest' },
  { href: '/evidence', icon: FileSearch, label: 'Evidence', desc: 'Document your proof' },
  { href: '/strategy', icon: Target, label: 'Strategy', desc: 'Case plan & tactics' },
  { href: '/history', icon: Landmark, label: 'Bank History', desc: 'Prior lawsuits' },
  { href: '/export', icon: FileOutput, label: 'Export Report', desc: 'Print-ready case file' },
  { href: '/settings', icon: Settings, label: 'Settings', desc: 'App configuration' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="nav-container">
      {/* Logo */}
      <div className="nav-header">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 4,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Scale size={18} color="#0a0e1a" />
          </div>
          <div>
            <div
              className="font-display"
              style={{
                fontSize: 18,
                fontWeight: 700,
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.2,
              }}
            >
              COURT DEB
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
              Legal Documentation
            </div>
          </div>
        </div>
      </div>

      {/* Confidential badge */}
      <div
        style={{
          margin: '12px 16px',
          padding: '6px 12px',
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <ShieldAlert size={12} color="var(--danger)" />
        <span style={{ fontSize: 10, color: 'var(--danger)', fontWeight: 600, letterSpacing: '0.5px' }}>
          CONFIDENTIAL
        </span>
      </div>

      {/* Nav items */}
      <div className="nav-items-container">
        {NAV_ITEMS.map(({ href, icon: Icon, label, desc }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="nav-link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 8,
                marginBottom: 2,
                textDecoration: 'none',
                transition: 'all 0.15s ease',
                background: isActive ? 'rgba(201,168,76,0.1)' : 'transparent',
                border: isActive ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }
              }}
            >
              <Icon
                size={18}
                color={isActive ? 'var(--gold)' : 'var(--text-muted)'}
                style={{ flexShrink: 0 }}
              />
              <div>
                <div
                  className="nav-item-label"
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: isActive ? 'var(--gold)' : 'var(--text-secondary)',
                    lineHeight: 1.2,
                  }}
                >
                  {label}
                </div>
                <div className="nav-item-desc">
                  {desc}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="nav-footer">
        <div style={{ fontWeight: 600, marginBottom: 2 }}>Data stored locally only</div>
        <div>Nothing leaves your browser.</div>
      </div>
    </nav>
  );
}
