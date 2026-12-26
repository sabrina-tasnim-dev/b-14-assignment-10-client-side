import { PageHeader } from "@/components/dashboard/PageHeader";
import { CustomerPackagesPanel } from "@/components/dashboard/CustomerPackagesPanel";

export default function CustomerPackagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Packages"
        description="Browse the published catering packages and open one to view its details and book."
      />
      <CustomerPackagesPanel />
    </div>
  );
}
