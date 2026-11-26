import React from 'react';
import Link from 'next/link';
import { Shield, DollarSign, Send, BookOpen, Layers } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-[#FFFFFF] border-b border-[#E4E9F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black tracking-wider shadow-sm group-hover:bg-slate-800 transition">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-gray-900">ARSENAL</span>
                <span className="ml-1 text-xs font-semibold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                  Global Defence
                </span>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Expenditures & Transfers</p>
              </div>
            </Link>

            <nav className="hidden md:flex space-x-6 text-sm font-medium">
              <Link href="/" className="text-gray-700 hover:text-slate-900 transition flex items-center space-x-1">
                <Layers className="w-4 h-4" />
                <span>Overview</span>
              </Link>
              <Link href="/expenditures" className="text-gray-700 hover:text-slate-900 transition flex items-center space-x-1">
                <DollarSign className="w-4 h-4" />
                <span>Military Spending</span>
              </Link>
              <Link href="/transfers" className="text-gray-700 hover:text-slate-900 transition flex items-center space-x-1">
                <Send className="w-4 h-4" />
                <span>Arms Transfers</span>
              </Link>
              <Link href="/methodology" className="text-gray-700 hover:text-slate-900 transition flex items-center space-x-1">
                <BookOpen className="w-4 h-4" />
                <span>Unit Systems</span>
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full border border-blue-200 font-medium">
              <span>SIPRI / DSCA Verified</span>
            </div>
            <a
              href="/api/arsenal"
              target="_blank"
              className="px-3 py-1.5 rounded bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200 font-mono"
            >
              /api/arsenal
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
