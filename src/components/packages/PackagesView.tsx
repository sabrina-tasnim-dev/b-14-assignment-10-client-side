"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UtensilsCrossedIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DEFAULT_SORT,
  packagesQueryHref,
  serializePackagesQuery,
  type PackagesQuery,
} from "@/lib/api/packages";
import type { Category, Package, Pagination } from "@/types";
import { PackageCard } from "./PackageCard";
import { PackageFilters, type PackageFilterValues } from "./PackageFilters";
import { PackagesPagination } from "./PackagesPagination";

type PackagesViewProps = {
  query: PackagesQuery;
  packages?: Package[];
  categories?: Category[];
  pagination?: Pagination;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

const DEFAULT_FILTERS: PackageFilterValues = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: DEFAULT_SORT,
};

function toFilters(query: PackagesQuery): PackageFilterValues {
  return {
    search: query.search,
    category: query.category,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    sort: query.sort,
  };
}

function PackageCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="mt-2 h-8 w-32 rounded-lg" />
      </div>
    </div>
  );
}

export function PackagesView({
  query,
  packages,
  categories,
  pagination,
  loading,
  error,
  onRetry,
}: PackagesViewProps) {
  const router = useRouter();
  const queryKey = serializePackagesQuery(query);
  const [draft, setDraft] = useState<PackageFilterValues>(() =>
    toFilters(query)
  );
  const pushedKeyRef = useRef(queryKey);

  useEffect(() => {
    if (queryKey === pushedKeyRef.current) return;
    const nextFilters = toFilters(query);
    setDraft((prev) =>
      serializePackagesQuery({ ...prev, page: query.page }) === queryKey
        ? prev
        : nextFilters
    );
  }, [query, queryKey]);

  function pushFilters(next: PackageFilterValues, page = 1) {
    const nextQuery: PackagesQuery = { ...next, page };
    const nextKey = serializePackagesQuery(nextQuery);
    if (nextKey === queryKey) return;
    pushedKeyRef.current = nextKey;
    router.replace(packagesQueryHref(nextQuery), { scroll: false });
  }

  function handleFieldChange(patch: Partial<PackageFilterValues>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function handleApply(next: PackageFilterValues) {
    setDraft(next);
    const unchanged =
      serializePackagesQuery({ ...next, page: 1 }) ===
      serializePackagesQuery({ ...toFilters(query), page: 1 });
    if (unchanged) return;
    pushFilters(next);
  }

  function handleReset() {
    handleApply(DEFAULT_FILTERS);
  }

  const items = packages ?? [];
  const defaultKey = serializePackagesQuery({ ...DEFAULT_FILTERS, page: 1 });
  const hasActiveQuery =
    serializePackagesQuery({ ...query, page: 1 }) !== defaultKey;
  const hasActiveFilters =
    serializePackagesQuery({ ...draft, page: 1 }) !== defaultKey;

  return (
    <>
      <header className="bg-brand-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
            Packages
          </p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl">
            All Packages
          </h1>
          <p className="mt-3 max-w-2xl text-base text-brand-forest sm:text-lg">
            Search catering packages, compare prices per person and filter by
            category and budget to find the right fit for your event.
          </p>
        </div>
      </header>

      <section aria-label="Package listings" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-brand-cream/70 p-4 ring-1 ring-brand-forest/10 sm:p-5">
            <PackageFilters
              value={draft}
              categories={categories ?? []}
              hasActiveFilters={hasActiveFilters}
              onChange={handleFieldChange}
              onApply={handleApply}
              onReset={handleReset}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-semibold text-brand-charcoal">
              {hasActiveQuery ? "Filtered results" : "All packages"}
            </h2>
            {pagination && !loading && !error && (
              <p className="text-sm text-muted-foreground" role="status">
                {pagination.total}{" "}
                {pagination.total === 1 ? "package" : "packages"} available
              </p>
            )}
          </div>

          <div className="mt-4">
            {loading ? (
              <div
                role="status"
                aria-label="Loading packages"
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <PackageCardSkeleton />
                <PackageCardSkeleton />
                <PackageCardSkeleton />
                <PackageCardSkeleton />
                <PackageCardSkeleton />
                <PackageCardSkeleton />
              </div>
            ) : error ? (
              <ErrorState
                title="Couldn't load packages"
                description={error}
                onRetry={onRetry ?? (() => router.refresh())}
              />
            ) : items.length === 0 ? (
              <EmptyState
                icon={UtensilsCrossedIcon}
                title={
                  hasActiveQuery
                    ? "No packages match your filters"
                    : "No packages yet"
                }
                description={
                  hasActiveQuery
                    ? "Try adjusting your search, price range or category."
                    : "Packages will appear here as soon as they are available."
                }
                action={
                  hasActiveQuery ? (
                    <Button variant="outline" size="sm" onClick={handleReset}>
                      Clear filters
                    </Button>
                  ) : undefined
                }
              />
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((pkg) => (
                  <li key={pkg.id} className="h-full">
                    <PackageCard pkg={pkg} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {pagination && !loading && !error && items.length > 0 && (
            <div className="mt-8">
              <PackagesPagination
                page={query.page}
                totalPages={pagination.totalPages}
                onPageChange={(page) => pushFilters(toFilters(query), page)}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
