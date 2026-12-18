import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentsPanel } from "@/components/dashboard/PaymentsPanel";

export default function AdminTransactionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="All payment transactions recorded on the platform."
      />
      <PaymentsPanel scope="admin" />
    </div>
  );
}
