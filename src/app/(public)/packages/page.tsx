import type { Metadata } from "next";
import { PackagesView } from "@/components/packages/PackagesView";
import { parsePackagesQuery } from "@/lib/api/packages";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Browse catering packages with search, category and price filters, sorting and pagination to find the right menu for your event.",
};

type PackagesPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function PackagesPage({
  searchParams,
}: PackagesPageProps) {
  const query = parsePackagesQuery(await searchParams);

  return <PackagesView query={query} />;
}
