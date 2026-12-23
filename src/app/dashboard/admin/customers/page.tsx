import { PageHeader } from "@/components/dashboard/PageHeader";
import { UsersPanel } from "@/components/dashboard/UsersPanel";

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="All customers registered with CaterPro."
      />
      <UsersPanel
        role="customer"
        emptyTitle="No customers yet"
        emptyDescription="Customer accounts will appear here once the users API is connected."
      />
    </div>
  );
}
