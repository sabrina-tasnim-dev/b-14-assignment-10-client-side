import { PageHeader } from "@/components/dashboard/PageHeader";
import { PackagesPanel } from "@/components/dashboard/PackagesPanel";

export default function AdminPackagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Packages"
        description="Manage all catering packages listed on the platform."
      />
      <PackagesPanel scope="admin" />
    </div>
  );
}
