import { BookingDetailsView } from "@/components/dashboard/BookingDetailsView";

export default async function ManagerBookingDetailsPage({
  params,
}: PageProps<"/dashboard/manager/bookings/[id]">) {
  const { id } = await params;
  return <BookingDetailsView id={id} scope="manager" />;
}
