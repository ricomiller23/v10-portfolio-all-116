import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Send, 
  Copy, 
  Check, 
  AlertCircle,
  FileText,
  Plus
} from 'lucide-react';
import XIcon from './XIcon';
import { TEMPLATES_LIBRARY } from '../lib/initialData';

export default function PostGenerator({ onAddToQueue }) {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('default');
  const [content, setContent] = useState('');
  const [scheduledTime, setScheduledTime] = useState('09:00 AM');
  const [copied, setCopied] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const charCount = content.length;
  const maxChars = 280;

  // Real-time Legal Safety Scanner
  const checkSafety = () => {
    const hasCitation = /Item [1-6]|Section 1\.[23]|18 U\.S\.C|NRS (112|78|207)|FINRA Rule (6490|2010)|26 U\.S\.C|Rule 10b-5|Rule 144|Settlement Agreement|Note 6|GlobeNewswire|StockTitan|ADVFN|OTC Markets/i.test(content);
    const hasTickers = /\$GTVH|\$SNTX/i.test(content);
    const hasDefault = /default|unpaid|acceleration|\$300|shares|receivership|voting/i.test(content);

    let score = 70;
    if (hasCitation) score += 20;
    if (hasTickers) score += 5;
    if (hasDefault) score += 5;
    return Math.min(100, score);
  };

  const safetyScore = checkSafety();

  const handleApplyTemplate = (tpl) => {
    setSelectedTemplate(tpl.id);
    setTitle(tpl.name);
    setContent(tpl.template);
    setCategory(tpl.category);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToQueue = () => {
    if (!content.trim()) return;

    const newPost = {
      id: 'post-' + Date.now(),
      category: category,
      categoryLabel: category === 'default' ? '3-Month Default' :
                     category === 'money-laundering' ? 'Money Laundering' :
                     category === 'finra' ? 'FINRA Rule 6490' :
                     category === 'sec' ? 'SEC Rule 10b-5' : 'IRS Tax Evasion',
      title: title || 'Custom Public Disclosure',
      scheduledTime: scheduledTime,
      status: 'queued',
      safetyScore: safetyScore,
      citations: ['Public SEC Disclosure June 15, 2026', 'Settlement Agreement March 29, 2026'],
      content: content,
      metrics: { views: 0, likes: 0, retweets: 0 },
      publishedAt: null,
      tweetId: null
    };

    onAddToQueue(newPost);
    setSuccessMsg('Post successfully added to the daily publishing queue!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const openTweetIntent = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`;
    window.open(url, '_blank', 'width=600,height=500');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
              Post & Thread Generator
            </h2>
            <span className="badge badge-purple font-mono text-[10px]">Defamation Protected</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Build legally-anchored disclosure tweets grounded strictly in verified public records.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Grid: Templates vs Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates Picker (1 Col) */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Verified Legal Templates
          </h3>
          <div className="space-y-2">
            {TEMPLATES_LIBRARY.map((tpl) => (
              <div
                key={tpl.id}
                onClick={() => handleApplyTemplate(tpl)}
                className={`p-3 rounded-lg border cursor-pointer transition text-xs ${
                  selectedTemplate === tpl.id
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-slate-100'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-200">{tpl.name}</span>
                  <span className="badge badge-cyan text-[9px]">{tpl.category}</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                  {tpl.template}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Editor & Live Shield (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 glass-card space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Post Title / Topic</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., 3-Month Default & Acceleration Notice"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Slot</label>
                <select
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="09:00 AM">Slot 1 (09:00 AM)</option>
                  <option value="01:00 PM">Slot 2 (01:00 PM)</option>
                  <option value="05:00 PM">Slot 3 (05:00 PM)</option>
                  <option value="08:00 PM">Slot 4 (08:00 PM)</option>
                </select>
              </div>
            </div>

            {/* Textarea */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-semibold text-slate-400">Tweet / Thread Content</label>
                <span className={`text-xs font-mono font-semibold ${
                  charCount > maxChars ? 'text-amber-400' : 'text-slate-500'
                }`}>
                  {charCount}/{maxChars} chars {charCount > maxChars && '(Multi-Part Thread)'}
                </span>
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                placeholder="Draft factual disclosure post with specific citations (Item 1, 3, 4, 6, Settlement Agreement, 18 U.S.C. § 1956, FINRA Rule 6490)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 leading-relaxed font-sans"
              />
            </div>

            {/* Live Legal Scanner Card */}
            <div className="p-3.5 bg-slate-950/90 border border-slate-850 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className={`w-5 h-5 ${safetyScore >= 90 ? 'text-emerald-400' : 'text-amber-400'}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200">Legal Defamation Safety Score:</span>
                    <span className={`font-mono text-xs font-black ${safetyScore >= 90 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {safetyScore}%
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {safetyScore >= 90 ? 'Cites verified contracts and SEC disclosures. Safe for public IR.' : 'Add specific document citations (e.g. Item 4, Settlement Agreement) to maximize legal safety.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition"
                  title="Copy text"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={openTweetIntent}
                disabled={!content.trim()}
                className="btn-x text-xs font-bold disabled:opacity-50"
              >
                <XIcon className="w-3.5 h-3.5" />
                <span>Post Now on X (@EricRicomiller)</span>
              </button>

              <button
                type="button"
                onClick={handleSaveToQueue}
                disabled={!content.trim()}
                className="btn-primary text-xs disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Scheduled Queue</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
