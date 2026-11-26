import { ViewSwitcher } from "@/components/ViewSwitcher";
import { EnergyDashboard } from "@/components/EnergyDashboard";

export default function EnergyPage() {
  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-4 sm:py-6">
        <EnergyDashboard />
      </div>
    </div>
  );
}
