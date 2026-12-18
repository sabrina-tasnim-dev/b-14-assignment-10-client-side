import { BookingDetailsView } from "@/components/dashboard/BookingDetailsView";

export default async function AdminBookingDetailsPage({
  params,
}: PageProps<"/dashboard/admin/bookings/[id]">) {
  const { id } = await params;
  return <BookingDetailsView id={id} scope="admin" />;
}
