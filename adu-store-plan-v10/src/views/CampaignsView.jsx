import React from 'react';
import { DollarSign, TrendingUp, Target, MousePointer, Award, BarChart3, CheckCircle2 } from 'lucide-react';

export default function CampaignsView() {
  const campaigns = [
    {
      channel: 'Google Search Ads',
      type: 'High Intent Search',
      budget: '$2,250',
      share: '45%',
      cpc: '$4.50',
      cpl: '$45.00',
      leads: 50,
      consults: 10,
      adGroups: ['General ADU Intent', 'Investor AB 976', 'Condo Sale AB 1033']
    },
    {
      channel: 'Meta / Instagram Ads',
      type: 'Visual & Lifestyle',
      budget: '$1,750',
      share: '35%',
      cpc: '$2.20',
      cpl: '$35.00',
      leads: 50,
      consults: 8,
      adGroups: ['Senior Care Alternative', 'Cash-Flow Engine', 'Home Office Studio']
    },
    {
      channel: 'Targeted Direct Mail',
      type: 'High-Equity Parcel Data',
      budget: '$1,000',
      share: '20%',
      cpc: '$0.85/mailer',
      cpl: '$66.66',
      leads: 15,
      consults: 3,
      adGroups: ['San Jose High-Equity', 'Santa Monica Large Lots', 'SD Unincorporated']
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Ad Campaigns & CPL Performance</h2>
          <p className="text-xs text-slate-500">Omnichannel customer acquisition model ($5,000 monthly launch ad spend).</p>
        </div>

        <div className="flex items-center space-x-2 text-xs bg-garden/10 text-garden font-bold px-3 py-2 rounded-xl border border-garden/20">
          <TrendingUp className="w-4 h-4" />
          <span>Projected ROI: 778% Net Return</span>
        </div>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campaigns.map((c) => (
          <div key={c.channel} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-amberbrand uppercase tracking-wider">{c.type}</span>
                  <h3 className="font-display font-bold text-base text-slate-900">{c.channel}</h3>
                </div>
                <span className="font-mono text-sm font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg">{c.budget}</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-paper p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[11px]">Est. CPL:</span>
                  <span className="font-bold text-slate-900 text-sm">{c.cpl}</span>
                </div>
                <div className="bg-paper p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[11px]">Quiz Leads:</span>
                  <span className="font-bold text-blueprint-600 text-sm">{c.leads} Leads</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-xs">
                <span className="text-slate-500 block font-semibold">Active Campaign Angles:</span>
                {c.adGroups.map(ag => (
                  <div key={ag} className="text-[11px] text-slate-700 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3 h-3 text-garden shrink-0" />
                    <span>{ag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Booked Consults:</span>
              <span className="font-bold text-garden text-sm">{c.consults} Slots</span>
            </div>
          </div>
        ))}
      </div>

      {/* Aggregate Economics Summary */}
      <div className="bg-pine-900 text-white p-6 rounded-2xl shadow-xl space-y-4 border border-pine-800">
        <h3 className="font-display font-bold text-lg text-white border-b border-pine-800 pb-3 flex items-center justify-between">
          <span>Ad Spend to 50% Profit Share Model</span>
          <span className="text-xs font-normal text-pine-100">$5,000 Monthly Ad Budget</span>
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-pine-100 block">Total Quiz Leads:</span>
            <span className="font-display font-bold text-2xl text-white">115 Leads</span>
            <span className="text-[11px] text-pine-100/70 block mt-0.5">Blended CPL: $43.47</span>
          </div>

          <div>
            <span className="text-pine-100 block">Booked Consults:</span>
            <span className="font-display font-bold text-2xl text-amberbrand">21 Consults</span>
            <span className="text-[11px] text-pine-100/70 block mt-0.5">18% Lead-to-Consult</span>
          </div>

          <div>
            <span className="text-pine-100 block">Closed ADU Units:</span>
            <span className="font-display font-bold text-2xl text-garden">2 ADU Units</span>
            <span className="text-[11px] text-pine-100/70 block mt-0.5">$350,000 Sales Volume</span>
          </div>

          <div>
            <span className="text-pine-100 block">TX 50% Net Profit Take:</span>
            <span className="font-display font-bold text-2xl text-garden">$43,925</span>
            <span className="text-[11px] text-garden font-bold block mt-0.5">778% Net Ad ROI</span>
          </div>
        </div>
      </div>

    </div>
  );
}
