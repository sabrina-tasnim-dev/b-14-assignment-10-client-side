import { BookingView } from "@/components/booking/BookingView";
import type { Metadata } from "next";
import { BookingPageClient } from "@/components/booking/BookingPageClient";

export const metadata: Metadata = {
  title: "Book Package",
  description:
    "Request a booking for this catering package by sharing your event date, location, guest count and any special requirements.",
};

export default async function BookingPage(
  props: PageProps<"/booking/[packageId]">
) {
  const { packageId } = await props.params;

  return <BookingPageClient packageId={packageId} />;
}


