import { ViewSwitcher } from "@/components/ViewSwitcher";
import { ClaimsLedger } from "@/components/ClaimsLedger";

export default function ClaimsPage() {
  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-4 sm:py-6">
        <ClaimsLedger />
      </div>
    </div>
  );
}
