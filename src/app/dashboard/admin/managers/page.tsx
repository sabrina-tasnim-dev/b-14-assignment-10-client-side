import { PageHeader } from "@/components/dashboard/PageHeader";
import { UsersPanel } from "@/components/dashboard/UsersPanel";

export default function AdminManagersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Managers"
        description="Catering manager accounts with access to package and booking tools."
      />
      <UsersPanel
        role="manager"
        emptyTitle="No managers yet"
        emptyDescription="Manager accounts will appear here once the users API is connected."
      />
    </div>
  );
}
