import { ViewSwitcher } from "@/components/ViewSwitcher";
import { SourcesRoster } from "@/components/SourcesRoster";

export default function SourcesPage() {
  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-4 sm:py-6">
        <SourcesRoster />
      </div>
    </div>
  );
}
