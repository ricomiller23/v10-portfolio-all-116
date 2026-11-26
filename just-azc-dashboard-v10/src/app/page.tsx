import { Users, FileText, CalendarCheck, TrendingUp } from "lucide-react";

export default function DashboardOverview() {
  const stats = [
    { name: "Total Customers", value: "2,481", icon: Users, change: "+12%" },
    { name: "Compliance Docs", value: "142", icon: FileText, change: "+4%" },
    { name: "Scheduled Pickups", value: "38", icon: CalendarCheck, change: "-2%" },
    { name: "Campaign Conversions", value: "18.2%", icon: TrendingUp, change: "+5.4%" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-[var(--muted-foreground)] mt-2">
          Welcome to the Just AZC Command Center. Here is what is happening today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="w-5 h-5 text-[var(--muted-foreground)]" />
              <span
                className={`text-sm font-medium ${
                  stat.change.startsWith("+") ? "text-green-500" : "text-red-500"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-semibold tracking-tight">{stat.value}</h3>
              <p className="text-sm font-medium text-[var(--muted-foreground)] mt-1">
                {stat.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm">
          <h3 className="text-lg font-semibold tracking-tight mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[var(--primary)] mt-2 shrink-0" />
                <div>
                  <p className="text-sm font-medium">New Compliance Document uploaded</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm">
          <h3 className="text-lg font-semibold tracking-tight mb-4">Upcoming Pickups</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[var(--muted)]/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-[var(--background)]">
                    <CalendarCheck className="w-4 h-4 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">AZC Logistics Route {i}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">Tomorrow, 9:00 AM</p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                  Scheduled
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
