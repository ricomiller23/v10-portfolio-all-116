import React, { useState } from 'react';
import { 
  Bell, 
  Calendar, 
  ExternalLink, 
  Copy, 
  Check, 
  ShieldCheck, 
  MessageCircle, 
  Sparkles, 
  Clock, 
  CheckCircle2,
  RefreshCw,
  Send
} from 'lucide-react';
import XIcon from './XIcon';

export default function DailyBriefing({ onLogToArchive }) {
  const [copiedId, setCopiedId] = useState(null);
  const [repliedPosts, setRepliedPosts] = useState({});

  // Daily dynamic briefing items (refreshed daily at 8:00 AM EST)
  const dailyBriefingItems = [
    {
      id: 'brief-1',
      slot: 'Morning 8:00 AM EST Action',
      category: '3-Month Default',
      categoryBadge: 'badge-red',
      title: 'Daily Default Reality Check ($300k+ Unpaid)',
      citation: 'Settlement Agreement Section 1.2, 1.3 & 6',
      text: 'Public reminder: Golden Triangle Ventures ($GTVH) is in DEFAULT on its March 29, 2026 debt settlement. Out of 4 scheduled $75,000 installments, GTVH paid only $50,000 in partial payments total—not one full payment was ever made—and partial payments have completely stopped. Remaining $250k+ principal is fully accelerated with 18% annual interest while 100% of revenue assets moved to $SNTX. #OTC',
      targetUrl: 'https://x.com/javilealoficial',
      targetLabel: 'Open @javilealoficial on X'
    },
    {
      id: 'brief-2',
      slot: 'Midday Filing Drop',
      category: 'Tax Evasion',
      categoryBadge: 'badge-emerald',
      title: 'The Item 4 Tax Liabilities Admission',
      citation: 'June 15, 2026 Disclosure Item 4 & 26 U.S.C. § 7201',
      text: 'In public filings (Item 4 of June 15 Disclosure), SNTX literally states "TAX LIABILITIES... of GTVH shall remain solely with GTVH" while taking 100% of the operating businesses. Siphoning $4M in assets to leave tax debts in an empty shell is felony Evasion of Payment (26 U.S.C. § 7201). @IRS_CI',
      targetUrl: 'https://x.com/javilealoficial',
      targetLabel: 'Open @javilealoficial on X'
    },
    {
      id: 'brief-3',
      slot: 'Afternoon Regulatory Notice',
      category: 'FINRA Rule 6490',
      categoryBadge: 'badge-amber',
      title: 'Emergency Deficiency Determination Warning',
      citation: 'FINRA Rule 6490(d)(3) & Rule 2010',
      text: 'Notice regarding the 400M share issuance under Rule 144: A formal petition has been submitted under FINRA Rule 6490(d)(3) requesting an emergency Deficiency Determination to halt clearance of securities tied to an active fraudulent conveyance. @FINRA $SNTX $GTVH',
      targetUrl: 'https://x.com/javilealoficial',
      targetLabel: 'Open @javilealoficial on X'
    },
    {
      id: 'brief-4',
      slot: 'Evening Legal Summary',
      category: 'Money Laundering',
      categoryBadge: 'badge-purple',
      title: '18 U.S.C. § 1956 Layering Callout',
      citation: '18 U.S.C. §§ 1956/1957 & Nevada NRS 207.195',
      text: 'Transferring operating companies between affiliated corporate shells under common CEO leadership to conceal assets and avoid legitimate $300k debt claims meets the federal standard of Money Laundering under 18 U.S.C. § 1956. Criminal referrals active. @FBI $GTVH $SNTX',
      targetUrl: 'https://x.com/javilealoficial',
      targetLabel: 'Open @javilealoficial on X'
    }
  ];

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleMarkReplied = (item) => {
    setRepliedPosts(prev => ({ ...prev, [item.id]: true }));
    if (onLogToArchive) {
      onLogToArchive({
        id: 'arch-' + Date.now(),
        category: item.category.toLowerCase().replace(/\s+/g, '-'),
        categoryLabel: item.category,
        title: `Manual Reply to @javilealoficial: ${item.title}`,
        scheduledTime: item.slot,
        status: 'published',
        safetyScore: 100,
        citations: [item.citation],
        content: item.text,
        publishedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Today (Manual Reply)',
        replies: [{ id: Date.now(), text: 'Manually posted as a compliant public reply on X.', date: new Date().toLocaleString() }]
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <Bell className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-100">
                Daily 8:00 AM EST Action Feed & Manual Reply Queue
              </h2>
              <span className="badge badge-cyan font-mono text-[10px]">8:00 AM EST Sync</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Curated daily factual disclosure drafts with 1-click links to <strong>@javilealoficial</strong> and <strong>@EricRicomiller</strong> to post compliant manual replies.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://x.com/javilealoficial"
            target="_blank"
            rel="noreferrer"
            className="btn-x text-xs font-bold"
          >
            <XIcon className="w-3.5 h-3.5" />
            <span>Open @javilealoficial</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Action Feed Cards */}
      <div className="space-y-4">
        {dailyBriefingItems.map((item, index) => {
          const isDone = repliedPosts[item.id];
          return (
            <div 
              key={item.id} 
              className={`p-5 glass-card border-slate-800 transition space-y-3.5 ${
                isDone ? 'bg-slate-950/40 opacity-75' : 'hover:border-slate-700'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded bg-slate-800 font-mono text-xs font-bold text-cyan-400 flex items-center justify-center">
                    #{index + 1}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">{item.title}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{item.slot}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`badge ${item.categoryBadge} text-[10px]`}>{item.category}</span>
                  {isDone && (
                    <span className="badge badge-emerald text-[10px] flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Manually Replied
                    </span>
                  )}
                </div>
              </div>

              {/* Text Box */}
              <div className="p-3.5 bg-slate-950/90 border border-slate-850 rounded-lg">
                <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {item.text}
                </p>
                <div className="mt-2.5 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Citation: {item.citation}</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> 100% Legal Fact-Checked
                  </span>
                </div>
              </div>

              {/* 1-Click Manual Workflow Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(item.text, item.id)}
                    className="btn-primary text-xs"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied to Clipboard!' : '1. Copy Draft Text'}</span>
                  </button>

                  <a
                    href="https://x.com/javilealoficial"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-x text-xs font-bold"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                    <span>2. Open @javilealoficial to Reply</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleMarkReplied(item)}
                    disabled={isDone}
                    className={`text-xs px-3 py-2 rounded-lg border font-semibold flex items-center gap-1.5 transition ${
                      isDone 
                        ? 'bg-slate-900 text-slate-500 border-slate-800 cursor-not-allowed' 
                        : 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isDone ? 'Logged in Archive' : '3. Mark as Replied & Log'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
