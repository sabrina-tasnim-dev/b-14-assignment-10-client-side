import { BookingDetailsView } from "@/components/dashboard/BookingDetailsView";

export default async function CustomerBookingDetailsPage({
  params,
}: PageProps<"/dashboard/customer/bookings/[id]">) {
  const { id } = await params;
  return <BookingDetailsView id={id} scope="customer" />;
}
