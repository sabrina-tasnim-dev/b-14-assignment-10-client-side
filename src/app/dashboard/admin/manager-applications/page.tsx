import { PageHeader } from "@/components/dashboard/PageHeader";
import { ManagerApplicationsPanel } from "@/components/dashboard/ManagerApplicationsPanel";

export default function AdminManagerApplicationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manager Applications"
        description="Review customer requests to become a Catering Manager."
      />
      <ManagerApplicationsPanel />
    </div>
  );
}
