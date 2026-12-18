import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentsPanel } from "@/components/dashboard/PaymentsPanel";

export default function CustomerPaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        description="Payment history for your completed bookings."
      />
      <PaymentsPanel scope="customer" />
    </div>
  );
}
