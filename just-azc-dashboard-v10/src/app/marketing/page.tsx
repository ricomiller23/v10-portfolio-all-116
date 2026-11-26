"use client";

import { Megaphone, Target, ArrowRight, Mail, BarChart3 } from "lucide-react";

export default function MarketingPage() {
  const CAMPAIGNS = [
    { id: "CMP-01", name: "License Holders Outreach", audience: "AZ License Holders", status: "Active", conversion: "12.4%" },
    { id: "CMP-02", name: "Identify Owners Campaign", audience: "Corporate Owners", status: "Draft", conversion: "-" },
    { id: "CMP-03", name: "Ancillary Businesses B2B", audience: "Ancillary Partners", status: "Completed", conversion: "8.1%" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marketing Funnel</h1>
          <p className="text-[var(--muted-foreground)] mt-2">
            Manage outbound campaigns, target license holders, and analyze conversion metrics.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm">
          <Megaphone className="w-4 h-4" />
          New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold tracking-tight mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[var(--primary)]" />
              Target Audiences
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between p-2 hover:bg-[var(--muted)] rounded-lg transition-colors cursor-pointer">
                <span className="font-medium">AZ License Holders</span>
                <span className="text-[var(--muted-foreground)]">412</span>
              </li>
              <li className="flex items-center justify-between p-2 hover:bg-[var(--muted)] rounded-lg transition-colors cursor-pointer">
                <span className="font-medium">Corporate Owners</span>
                <span className="text-[var(--muted-foreground)]">128</span>
              </li>
              <li className="flex items-center justify-between p-2 hover:bg-[var(--muted)] rounded-lg transition-colors cursor-pointer">
                <span className="font-medium">Ancillary Businesses</span>
                <span className="text-[var(--muted-foreground)]">845</span>
              </li>
            </ul>
            <button className="w-full mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[var(--primary)] hover:underline">
              View Database <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
             <h3 className="font-semibold tracking-tight mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-purple-500" />
              Email Templates
            </h3>
            <p className="text-sm text-[var(--muted-foreground)] mb-4 text-balance">
              Access the Just AZC SOP email templates for your outbound outreach.
            </p>
            <button className="w-full py-2 bg-[var(--muted)] hover:bg-[var(--border)] rounded-lg text-sm font-medium transition-colors">
              Browse Templates
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[var(--border)] flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                Active Campaigns
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Campaign Name</th>
                    <th className="px-6 py-4 font-medium">Target Audience</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Conversion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {CAMPAIGNS.map((camp) => (
                    <tr key={camp.id} className="hover:bg-[var(--muted)]/30 transition-colors">
                      <td className="px-6 py-4 font-medium">{camp.name}</td>
                      <td className="px-6 py-4 text-[var(--muted-foreground)]">{camp.audience}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          camp.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                          camp.status === "Draft" ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" :
                          "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        }`}>
                          {camp.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-medium">{camp.conversion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[200px]">
                <p className="text-[var(--muted-foreground)] text-sm font-medium">Funnel Visualization Placeholder</p>
             </div>
             <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[200px]">
                <p className="text-[var(--muted-foreground)] text-sm font-medium">Click-Through Rate Chart Placeholder</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
