import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageDetailsView } from "@/components/packages/PackageDetailsView";
import {
  fetchPublicCategories,
  fetchPublicPackage,
} from "@/lib/api/packages";
import type { Category, Package } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Package Details",
  description:
    "View the description, menu items, price per person, minimum guests and booking options for this catering package.",
};

type PackageFetchResult = {
  pkg: Package | null;
  error: string | null;
};

export default async function PackageDetailsPage(
  props: PageProps<"/packages/[id]">
) {
  const { id } = await props.params;

  const [packageResult, categories] = await Promise.all([
    fetchPublicPackage(id).then(
      (pkg): PackageFetchResult => ({ pkg, error: null }),
      (error): PackageFetchResult => ({
        pkg: null,
        error:
          error instanceof Error
            ? error.message
            : "Unable to load this package.",
      })
    ),
    fetchPublicCategories().catch(() => [] as Category[]),
  ]);

  if (packageResult.error) {
    return <PackageDetailsView error={packageResult.error} />;
  }

  const pkg = packageResult.pkg;

  // Unknown ids, invalid ids and drafts all resolve to not found.
  if (!pkg || pkg.status === "draft") {
    notFound();
  }

  const category = categories.find((item) => item.id === pkg.categoryId);

  return <PackageDetailsView pkg={category ? { ...pkg, category } : pkg} />;
}
