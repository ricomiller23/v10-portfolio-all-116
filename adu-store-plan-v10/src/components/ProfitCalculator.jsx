import React, { useState } from 'react';
import { DollarSign, TrendingUp, Award, CheckCircle, Calculator, PieChart } from 'lucide-react';

export default function ProfitCalculator() {
  const [unitsPerMonth, setUnitsPerMonth] = useState(5);
  const [salePrice, setSalePrice] = useState(175000);
  const [cogs, setCogs] = useState(95000);
  const [siteCosts, setSiteCosts] = useState(12000);
  const [permitting, setPermitting] = useState(5000);
  const [commissionRate, setCommissionRate] = useState(5);
  const [marketingRate, setMarketingRate] = useState(3);

  // Calculations
  const processingFee = Math.round(salePrice * 0.029); // 2.9% ACH/credit card
  const commissionCost = Math.round(salePrice * (commissionRate / 100));
  const marketingCost = Math.round(salePrice * (marketingRate / 100));

  const totalDeductions = cogs + siteCosts + permitting + processingFee + commissionCost + marketingCost;
  const netProfitPerUnit = Math.max(0, salePrice - totalDeductions);
  const txSharePerUnit = Math.round(netProfitPerUnit * 0.5);

  const monthlyTxRevenue = txSharePerUnit * unitsPerMonth;
  const annualTxRevenue = monthlyTxRevenue * 12;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-pine-900 text-white p-6 rounded-2xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-pine-800">
        <div>
          <div className="flex items-center space-x-2 text-amberbrand text-xs font-bold uppercase tracking-wider mb-1">
            <Award className="w-4 h-4" />
            <span>Rowland Development Term Sheet Agreement</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-white">50% Net Profit Share Calculator</h2>
          <p className="text-xs text-pine-100 mt-1 max-w-xl">
            Model ThinkubatorX revenue from The ADU Store flagship deployment. Under Section 6 & 7 of the term sheet, TX receives 50% of auditable Net Profits per ADU unit sold.
          </p>
        </div>

        <div className="bg-pine-800/80 p-4 rounded-xl border border-pine-700 text-right min-w-[200px]">
          <span className="text-[11px] text-pine-100 block">Projected Annual TX Take:</span>
          <span className="font-display font-bold text-3xl text-garden">${annualTxRevenue.toLocaleString()}</span>
          <span className="text-[10px] text-pine-100/70 block mt-0.5">Based on {unitsPerMonth} units/month</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Controls & Sliders */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 lg:col-span-1">
          <h3 className="font-display font-bold text-base text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Calculator className="w-5 h-5 text-blueprint-500" />
            <span>Unit Economics Controls</span>
          </h3>

          {/* Units per Month */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Monthly Units Sold:</span>
              <span className="text-blueprint-600 font-mono text-sm">{unitsPerMonth} units/mo</span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              value={unitsPerMonth}
              onChange={e => setUnitsPerMonth(parseInt(e.target.value))}
              className="w-full accent-blueprint-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Gross Sale Price */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Avg Gross Sale Price:</span>
              <span className="text-blueprint-600 font-mono text-sm">${salePrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="100000"
              max="300000"
              step="5000"
              value={salePrice}
              onChange={e => setSalePrice(parseInt(e.target.value))}
              className="w-full accent-blueprint-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Factory COGS */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Factory COGS:</span>
              <span className="text-slate-600 font-mono">${cogs.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="180000"
              step="2500"
              value={cogs}
              onChange={e => setCogs(parseInt(e.target.value))}
              className="w-full accent-slate-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Delivery & Site */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Delivery & Site Prep:</span>
              <span className="text-slate-600 font-mono">${siteCosts.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="25000"
              step="1000"
              value={siteCosts}
              onChange={e => setSiteCosts(parseInt(e.target.value))}
              className="w-full accent-slate-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Permitting */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Permitting & Pass-throughs:</span>
              <span className="text-slate-600 font-mono">${permitting.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="12000"
              step="500"
              value={permitting}
              onChange={e => setPermitting(parseInt(e.target.value))}
              className="w-full accent-slate-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Sales Commission % */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-700">Sales Commission (Cap 10%):</span>
              <span className="text-slate-600 font-mono">{commissionRate}% (${commissionCost.toLocaleString()})</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={commissionRate}
              onChange={e => setCommissionRate(parseInt(e.target.value))}
              className="w-full accent-amberbrand h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Per-Unit Waterfall Table */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 lg:col-span-2">
          <h3 className="font-display font-bold text-base text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
            <span>Per-Unit Net Profit Waterfall</span>
            <span className="text-xs font-normal text-slate-500">Term Sheet Section 7 Compliant</span>
          </h3>

          <div className="space-y-2 text-xs font-medium">
            <div className="flex justify-between p-2.5 bg-slate-100 font-bold text-slate-900 rounded-lg">
              <span>Gross Sale Price</span>
              <span className="font-mono">${salePrice.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Cost of Goods Sold (Factory)</span>
              <span className="font-mono">-${cogs.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Delivery & Site Costs (Transport, Crane)</span>
              <span className="font-mono">-${siteCosts.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Permitting Pass-Throughs</span>
              <span className="font-mono">-${permitting.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Payment Processing (2.9%)</span>
              <span className="font-mono">-${processingFee.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Sales Commissions ({commissionRate}%)</span>
              <span className="font-mono">-${commissionCost.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-2 text-red-600 pl-4 border-l-2 border-red-200">
              <span>Less: Attributable Marketing ({marketingRate}%)</span>
              <span className="font-mono">-${marketingCost.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-3 bg-garden/10 text-garden font-bold rounded-lg text-sm border border-garden/20 pt-3 mt-2">
              <span>Total Unit Net Profit</span>
              <span className="font-mono">${netProfitPerUnit.toLocaleString()}</span>
            </div>

            <div className="flex justify-between p-3.5 bg-amberbrand text-white font-bold rounded-xl text-base shadow-md">
              <span>ThinkubatorX 50% Share / Unit</span>
              <span className="font-mono">${txSharePerUnit.toLocaleString()}</span>
            </div>
          </div>

          {/* Monthly Run Rate Summary */}
          <div className="pt-4 grid grid-cols-2 gap-4">
            <div className="p-4 bg-paper rounded-xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Monthly TX Revenue ({unitsPerMonth} units)</span>
              <span className="font-display font-bold text-2xl text-blueprint-600">${monthlyTxRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 bg-paper rounded-xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Annualized Run Rate</span>
              <span className="font-display font-bold text-2xl text-garden">${annualTxRevenue.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
