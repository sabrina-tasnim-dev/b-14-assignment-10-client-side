import { PageHeader } from "@/components/dashboard/PageHeader";
import { BookingsPanel } from "@/components/dashboard/BookingsPanel";

export default function AdminBookingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Bookings"
        description="Every booking submitted across the CaterPro platform."
      />
      <BookingsPanel scope="admin" />
    </div>
  );
}
