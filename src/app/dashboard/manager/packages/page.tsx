import { PageHeader } from "@/components/dashboard/PageHeader";
import { PackagesPanel } from "@/components/dashboard/PackagesPanel";

export default function ManagerPackagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Packages"
        description="Manage the catering packages assigned to you."
      />
      <PackagesPanel scope="manager" />
    </div>
  );
}
