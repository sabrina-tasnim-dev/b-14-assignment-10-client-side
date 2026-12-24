import type { Metadata } from "next";
import { PackagesView } from "@/components/packages/PackagesView";
import { parsePackagesQuery } from "@/lib/api/packages";
import type { Package } from "@/types";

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

async function getPublishedPackages(): Promise<{
  packages: Package[];
  error: string | null;
}> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

  if (!apiUrl) {
    return {
      packages: [],
      error: "API URL is not configured.",
    };
  }

  try {
    const response = await fetch(`${apiUrl}/api/packages`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const result = (await response.json()) as {
      data?: Package[];
      message?: string;
    };

    if (!response.ok) {
      throw new Error(result.message || "Failed to load packages.");
    }

    if (!Array.isArray(result.data)) {
      throw new Error("Invalid package response from server.");
    }

    return {
      packages: result.data,
      error: null,
    };
  } catch (error) {
    return {
      packages: [],
      error:
        error instanceof Error
          ? error.message
          : "Unable to load packages.",
    };
  }
}

export default async function PackagesPage({
  searchParams,
}: PackagesPageProps) {
  const query = parsePackagesQuery(await searchParams);
  const result = await getPublishedPackages();

  return (
    <PackagesView
      query={query}
      packages={result.packages}
      error={result.error}
    />
  );
}