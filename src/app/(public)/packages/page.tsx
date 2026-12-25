import type { Metadata } from "next";
import { PackagesView } from "@/components/packages/PackagesView";
import {
  applyPackagesQuery,
  attachPackageCategories,
  fetchPublicCategories,
  fetchPublicPackages,
  parsePackagesQuery,
} from "@/lib/api/packages";
import type { Category, Package } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Browse catering packages with search, category and price filters, sorting and pagination to find the right menu for your event.",
};

type PackagesPageProps = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function PackagesPage({
  searchParams,
}: PackagesPageProps) {
  const query = parsePackagesQuery(await searchParams);

  let packages: Package[] = [];
  let categories: Category[] = [];
  let error: string | null = null;

  try {
    const [rawPackages, fetchedCategories] = await Promise.all([
      fetchPublicPackages(),
      fetchPublicCategories().catch(() => [] as Category[]),
    ]);
    categories = fetchedCategories;
    packages = attachPackageCategories(rawPackages, categories);
  } catch (loadError) {
    error =
      loadError instanceof Error ? loadError.message : "Unable to load packages.";
  }

  if (error) {
    return <PackagesView query={query} error={error} />;
  }

  const { items, pagination } = applyPackagesQuery(packages, query);

  return (
    <PackagesView
      query={query}
      packages={items}
      categories={categories}
      pagination={pagination}
    />
  );
}
