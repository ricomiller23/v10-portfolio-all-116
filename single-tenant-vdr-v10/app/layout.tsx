import './globals.css';
import React from 'react';
import Link from 'next/link';
import { getCurrentUser, getAllSimulatedUsers } from '../lib/auth/session';
import { getDbStore } from '../db';
import RoleSimulator from './components/RoleSimulator';
import { 
  FolderTree, 
  HelpCircle, 
  ListTodo, 
  ShieldCheck, 
  BarChart3, 
  Settings, 
  Sparkles, 
  Layers,
  Lock,
  Compass,
  Rocket,
  Users,
  BookOpen
} from 'lucide-react';

export const metadata = {
  title: 'Project Cliff • Virtual Data Room & M&A Cockpit',
  description: 'Single-Tenant Virtual Data Room & M&A Deal Cockpit',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentUser = await getCurrentUser();
  const availableUsers = getAllSimulatedUsers();
  const store = getDbStore();
  const deal = store.dealTerms;

  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/v10-responsive.css" /></head>
      <body>
        {/* Top Institutional Header */}
        <header className="top-nav">
          <div className="brand-section">
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div className="brand-badge">Project Cliff VDR</div>
              <span className="deal-title">{deal.dealName}</span>
            </Link>
            <span className={`deal-phase-pill phase-${deal.state}`}>
              <Lock size={12} />
              {deal.state.replace('_', ' ')}
            </span>
          </div>

          <nav className="nav-links">
            <Link href="/" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Compass size={15} />
              Overview
            </Link>
            <Link href="/filerooms" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FolderTree size={15} />
              Filerooms
            </Link>
            <Link href="/deal-book" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={15} />
              Deal Book
            </Link>
            {currentUser.role === 'admin' && (
              <Link href="/crm" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={15} />
                CRM
              </Link>
            )}
            {currentUser.role === 'admin' && (
              <Link href="/launchpad" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontWeight: 700 }}>
                <Rocket size={15} />
                Deal Factory
              </Link>
            )}
            {(currentUser.role === 'admin' || currentUser.role === 'seller_team') && (
              <Link href="/deal-intelligence" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8' }}>
                <Sparkles size={15} />
                Deal Cockpit
              </Link>
            )}
            <Link href="/qna" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HelpCircle size={15} />
              Q&A
            </Link>
            <Link href="/trackers" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ListTodo size={15} />
              Trackers
            </Link>
            {currentUser.role === 'admin' && (
              <Link href="/audit" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={15} />
                Audit Trail
              </Link>
            )}
            {currentUser.role === 'admin' && (
              <Link href="/analytics" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BarChart3 size={15} />
                Analytics
              </Link>
            )}
            {currentUser.role === 'admin' && (
              <Link href="/admin" className="nav-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Settings size={15} />
                Admin
              </Link>
            )}
          </nav>

          <div className="user-simulator-bar">
            <RoleSimulator currentUser={currentUser} availableUsers={availableUsers} />
          </div>
        </header>

        {/* Security & Watermark Notice Ribbon */}
        <div className="security-ribbon">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#ef4444', fontWeight: 700 }}>RESTRICTED ACCESS</span>
            <span>•</span>
            <span>All document views and interactions cryptographically watermarked & SHA-256 hashed</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span>Audited User: <strong style={{ color: '#f1f5f9' }}>{currentUser.email}</strong></span>
            <span>•</span>
            <span>IP: <code style={{ color: '#38bdf8' }}>127.0.0.1</code></span>
          </div>
        </div>

        <main>{children}</main>
        <script src="/v10-suite.js" defer></script>
      </body>
    </html>
  );
}
