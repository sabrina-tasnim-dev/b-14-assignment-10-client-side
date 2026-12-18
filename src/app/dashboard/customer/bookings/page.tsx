import { PageHeader } from "@/components/dashboard/PageHeader";
import { BookingsPanel } from "@/components/dashboard/BookingsPanel";

export default function CustomerBookingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Bookings"
        description="Track the status of your booking requests and event details."
      />
      <BookingsPanel scope="customer" />
    </div>
  );
}
