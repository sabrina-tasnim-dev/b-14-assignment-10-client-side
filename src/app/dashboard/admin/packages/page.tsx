import { PageHeader } from "@/components/dashboard/PageHeader";
import { PackagesPanel } from "@/components/dashboard/PackagesPanel";
import { PreparePackageDraftsButton } from "@/components/dashboard/PreparePackageDraftsButton";

export default function AdminPackagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Packages"
        description="Manage all catering packages listed on the platform."
        actions={<PreparePackageDraftsButton />}
      />
      <PackagesPanel scope="admin" />
    </div>
  );
}
