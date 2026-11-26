import React from 'react';
import { 
  AlertTriangle, 
  Send, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight, 
  FileCheck, 
  Sparkles, 
  ExternalLink, 
  Copy, 
  Check 
} from 'lucide-react';
import XIcon from './XIcon';

export default function Dashboard({ posts, onPublish, onScheduleTab, onGeneratorTab }) {
  const [copiedId, setCopiedId] = React.useState(null);

  const queuedPosts = posts.filter(p => p.status === 'queued');
  const publishedPosts = posts.filter(p => p.status === 'published');
  const nextPost = queuedPosts[0];

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openTweetIntent = (text) => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'width=600,height=500');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Active Default & Accelerated Claim */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wide">
                Active Default Status: $50k Partial Paid / 0 Full Payments Made
              </h2>
              <span className="badge badge-red text-[10px]">Accelerated Debt</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              GTVH executed a $300,000 settlement on March 29, 2026 (4 installments of $75,000). Only <strong className="text-slate-200">$50,000.00</strong> was paid in partial payments—not a single full payment was made—and partial payments stopped. The remaining <strong className="text-slate-200">$250,000+</strong> principal is fully accelerated with 18% annual interest and $15k late fees under Section 1.3.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={onGeneratorTab}
            className="btn-primary text-xs whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate New Post</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 glass-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Remaining Accelerated Debt</span>
            <span className="badge badge-red font-mono text-[10px]">Section 1.3</span>
          </div>
          <p className="text-2xl font-black text-slate-100 mt-2 font-mono">$250,000+</p>
          <p className="text-[11px] text-slate-500 mt-1">$50k partial paid; 0 full paid + 18% int.</p>
        </div>

        <div className="p-4 glass-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">GTVH Share Ceiling</span>
            <span className="badge badge-cyan font-mono text-[10px]">99.86% Maxed</span>
          </div>
          <p className="text-2xl font-black text-cyan-400 mt-2 font-mono">11.98B / 12B</p>
          <p className="text-[11px] text-slate-500 mt-1">Shares outstanding (March 31, 2026)</p>
        </div>

        <div className="p-4 glass-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Super-Voting Control</span>
            <span className="badge badge-amber font-mono text-[10px]">Javier Leal</span>
          </div>
          <p className="text-2xl font-black text-amber-400 mt-2 font-mono">1:1M Votes</p>
          <p className="text-[11px] text-slate-500 mt-1">100% Series F & G Preferred</p>
        </div>

        <div className="p-4 glass-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Active Queue</span>
            <span className="badge badge-emerald font-mono text-[10px]">{posts.length} Posts</span>
          </div>
          <p className="text-2xl font-black text-emerald-400 mt-2 font-mono">{queuedPosts.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Scheduled due diligence briefs</p>
        </div>
      </div>

      {/* Main Row: Spotlight Post & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spotlight Next Post (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 glass-card border-cyan-500/30 relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="badge badge-cyan">Next Up in Queue</span>
                {nextPost && (
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" /> {nextPost.scheduledTime}
                  </span>
                )}
              </div>
              {nextPost && (
                <span className="badge badge-purple text-[10px]">{nextPost.categoryLabel}</span>
              )}
            </div>

            {nextPost ? (
              <div className="space-y-3">
                <h3 className="font-bold text-slate-100 text-sm">{nextPost.title}</h3>
                
                {/* Tweet Preview Box */}
                <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-200">
                      <XIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-200">Eric Miller <span className="text-slate-500 font-normal">@EricRicomiller</span></p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                    {nextPost.content}
                  </p>
                  
                  <div className="mt-3 pt-2.5 border-t border-slate-900 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Citations: {nextPost.citations.join(' • ')}</span>
                    <span className="text-cyan-400 font-medium">Safe for Public IR</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    onClick={() => {
                      openTweetIntent(nextPost.content);
                      onPublish(nextPost.id);
                    }}
                    className="btn-x text-xs font-bold"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                    <span>Post Now on X (@EricRicomiller)</span>
                  </button>

                  <button
                    onClick={() => onPublish(nextPost.id)}
                    className="btn-secondary text-xs"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mark as Published</span>
                  </button>

                  <button
                    onClick={() => handleCopy(nextPost.content, nextPost.id)}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition"
                    title="Copy Tweet Text"
                  >
                    {copiedId === nextPost.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-200">All Scheduled Posts Completed!</p>
                <p className="text-xs text-slate-500">Use the Generator to add new disclosure threads to your daily queue.</p>
                <button onClick={onGeneratorTab} className="btn-primary text-xs mt-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate New Posts</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick Regulatory Summary */}
          <div className="p-4 glass-card space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Active Regulatory & Law Enforcement Packages Prepared
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block font-bold text-cyan-400">SEC TCR</span>
                <span className="text-[10px] text-slate-400">Rule 10b-5 / § 21F</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block font-bold text-amber-400">FINRA</span>
                <span className="text-[10px] text-slate-400">Rule 6490 Freeze</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block font-bold text-red-400">FBI / DOJ</span>
                <span className="text-[10px] text-slate-400">18 U.S.C. § 1956</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block font-bold text-emerald-400">IRS-CI</span>
                <span className="text-[10px] text-slate-400">26 U.S.C. § 7201</span>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Schedule Timeline (1 Col) */}
        <div className="space-y-4">
          <div className="p-4 glass-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Today's Publishing Schedule
              </h3>
              <button 
                onClick={onScheduleTab} 
                className="text-[11px] text-cyan-400 hover:underline font-semibold"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {posts.slice(0, 4).map((post) => {
                const isPublished = post.status === 'published';
                return (
                  <div 
                    key={post.id}
                    className={`p-2.5 rounded-lg border text-xs transition ${
                      isPublished 
                        ? 'bg-slate-950/40 border-slate-900 opacity-60' 
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[10px] text-cyan-400 font-semibold">
                        {post.scheduledTime}
                      </span>
                      <span className={`badge text-[9px] ${
                        isPublished ? 'badge-emerald' : 'badge-amber'
                      }`}>
                        {isPublished ? 'Published' : 'Queued'}
                      </span>
                    </div>
                    <p className="font-medium text-slate-200 line-clamp-1">{post.title}</p>
                    <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{post.content}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
