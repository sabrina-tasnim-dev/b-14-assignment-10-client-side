import { PageHeader } from "@/components/dashboard/PageHeader";
import { BookingsPanel } from "@/components/dashboard/BookingsPanel";

export default function ManagerBookingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings"
        description="Review incoming booking requests and manage their status."
      />
      <BookingsPanel scope="manager" />
    </div>
  );
}
