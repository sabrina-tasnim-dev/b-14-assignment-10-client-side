import { PageHeader } from "@/components/dashboard/PageHeader";
import { PaymentsPanel } from "@/components/dashboard/PaymentsPanel";
import { PaymentResultNotice } from "@/components/dashboard/PaymentResultNotice";

export default async function CustomerPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/customer/payments">) {
  const { result, bookingId } = await searchParams;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        description="Payment history for your completed bookings."
      />
      <PaymentResultNotice
        result={typeof result === "string" ? result : undefined}
        bookingId={typeof bookingId === "string" ? bookingId : undefined}
      />
      <PaymentsPanel scope="customer" />
    </div>
  );
}
