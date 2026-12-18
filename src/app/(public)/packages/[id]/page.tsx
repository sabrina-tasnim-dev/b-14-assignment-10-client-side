import type { Metadata } from "next";
import { PackageDetailsView } from "@/components/packages/PackageDetailsView";

export const metadata: Metadata = {
  title: "Package Details",
  description:
    "View the description, menu items, price per person, minimum guests and booking options for this catering package.",
};

export default function PackageDetailsPage() {
  return <PackageDetailsView />;
}
