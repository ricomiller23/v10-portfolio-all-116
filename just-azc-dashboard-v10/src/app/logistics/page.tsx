"use client";

import { Calendar as CalendarIcon, CheckCircle2, XCircle, Clock, MapPin } from "lucide-react";

export default function LogisticsPage() {
  const PICKUPS = [
    { id: "P-101", date: "Today, 9:00 AM", location: "Phoenix North, AZ", client: "Green Leaf Co.", status: "Success" },
    { id: "P-102", date: "Today, 11:30 AM", location: "Scottsdale, AZ", client: "Apex Deliveries", status: "In Transit" },
    { id: "P-103", date: "Today, 2:00 PM", location: "Mesa, AZ", client: "Oasis Extract", status: "Scheduled" },
    { id: "P-104", date: "Yesterday", location: "Tempe, AZ", client: "Desert Bloom", status: "Failed" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Logistics Calendar</h1>
          <p className="text-[var(--muted-foreground)] mt-2">
            Schedule and track pickup success, failures, and routing.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm">
          <CalendarIcon className="w-4 h-4" />
          Schedule Pickup
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold tracking-tight mb-4">Calendar Overview</h3>
            <div className="aspect-square bg-[var(--muted)]/50 rounded-xl border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] flex-col gap-2">
              <CalendarIcon className="w-8 h-8 opacity-50" />
              <span className="text-sm font-medium">Interactive Calendar View</span>
            </div>
          </div>
          
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold tracking-tight mb-4">Pickup Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--muted-foreground)]">Success Rate</span>
                  <span className="font-medium text-green-500">92%</span>
                </div>
                <div className="w-full h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[92%] rounded-full" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--muted-foreground)]">On-Time Rate</span>
                  <span className="font-medium text-blue-500">88%</span>
                </div>
                <div className="w-full h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[88%] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm h-full flex flex-col">
            <div className="p-6 border-b border-[var(--border)]">
              <h2 className="text-lg font-semibold tracking-tight">Pickup Schedule & Status</h2>
            </div>
            <div className="p-0 flex-1">
              <ul className="divide-y divide-[var(--border)]">
                {PICKUPS.map((pickup) => (
                  <li key={pickup.id} className="p-6 hover:bg-[var(--muted)]/20 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className={`mt-1 shrink-0 p-2 rounded-full ${
                          pickup.status === "Success" ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" :
                          pickup.status === "Failed" ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                          "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                        }`}>
                          {pickup.status === "Success" && <CheckCircle2 className="w-5 h-5" />}
                          {pickup.status === "Failed" && <XCircle className="w-5 h-5" />}
                          {(pickup.status === "Scheduled" || pickup.status === "In Transit") && <Clock className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{pickup.client}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-[var(--muted-foreground)]">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {pickup.date}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {pickup.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Status</span>
                        <p className={`font-medium mt-1 ${
                          pickup.status === "Success" ? "text-green-500" :
                          pickup.status === "Failed" ? "text-red-500" :
                          "text-blue-500"
                        }`}>{pickup.status}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
