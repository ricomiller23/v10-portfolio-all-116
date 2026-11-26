"use client";

import { Users, CreditCard, MoreVertical, Plus } from "lucide-react";

export default function CRMPage() {
  const CUSTOMERS = [
    { id: "C-1001", name: "Green Leaf Co.", status: "Active", type: "License Holder", revenue: "$14,500" },
    { id: "C-1002", name: "Apex Deliveries", status: "Active", type: "Ancillary", revenue: "$8,200" },
    { id: "C-1003", name: "Oasis Extract", status: "Pending", type: "License Holder", revenue: "$0" },
    { id: "C-1004", name: "Desert Bloom", status: "Active", type: "License Holder", revenue: "$32,100" },
  ];

  const TRANSACTIONS = [
    { id: "TX-9982", customer: "Green Leaf Co.", date: "Today", amount: "$1,200", status: "Completed" },
    { id: "TX-9983", customer: "Desert Bloom", date: "Yesterday", amount: "$3,450", status: "Completed" },
    { id: "TX-9984", customer: "Apex Deliveries", date: "Yesterday", amount: "$800", status: "Processing" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CRM & Transactions</h1>
          <p className="text-[var(--muted-foreground)] mt-2">
            Manage customer relationship info, license holders, and view transaction history.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          New Customer
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[var(--border)] flex items-center gap-3">
              <Users className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-lg font-semibold tracking-tight">Customer Relationships</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
                  <tr>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-6 py-3 font-medium">Type</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">YTD Revenue</th>
                    <th className="px-6 py-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {CUSTOMERS.map((cust) => (
                    <tr key={cust.id} className="hover:bg-[var(--muted)]/30 transition-colors">
                      <td className="px-6 py-4 font-medium">{cust.name}</td>
                      <td className="px-6 py-4 text-[var(--muted-foreground)]">{cust.type}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          cust.status === "Active" 
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                        }`}>
                          {cust.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-medium">{cust.revenue}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-sm flex flex-col h-full">
            <div className="p-6 border-b border-[var(--border)] flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-lg font-semibold tracking-tight">Recent Transactions</h2>
            </div>
            <div className="p-4 flex-1 flex flex-col gap-4">
              {TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                  <div>
                    <p className="font-medium text-sm">{tx.customer}</p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{tx.id} • {tx.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{tx.amount}</p>
                    <span className={`text-[10px] font-medium uppercase tracking-wider ${
                      tx.status === "Completed" ? "text-green-500" : "text-yellow-500"
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
