import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentsPanel } from "@/components/dashboard/PaymentsPanel";

export default function ManagerPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        description="Payment records related to your confirmed bookings."
      />
      <PaymentsPanel scope="manager" />
    </div>
  );
}
