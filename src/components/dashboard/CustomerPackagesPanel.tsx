"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { UtensilsCrossedIcon } from "lucide-react";
import { PackageCard } from "@/components/packages/PackageCard";
import {
  PackageFilters,
  type PackageFilterValues,
} from "@/components/packages/PackageFilters";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DEFAULT_SORT,
  applyPackagesQuery,
  attachPackageCategories,
  fetchPublicCategories,
  fetchPublicPackages,
  serializePackagesQuery,
} from "@/lib/api/packages";
import type { Category, Package } from "@/types";

const DEFAULT_FILTERS: PackageFilterValues = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: DEFAULT_SORT,
};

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

export function CustomerPackagesPanel() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [draft, setDraft] = useState<PackageFilterValues>(DEFAULT_FILTERS);
  const [applied, setApplied] = useState<PackageFilterValues>(DEFAULT_FILTERS);

  useEffect(() => {
    let active = true;

    Promise.all([
      fetchPublicPackages(),
      fetchPublicCategories().catch(() => [] as Category[]),
    ])
      .then(([rawPackages, fetchedCategories]) => {
        if (!active) return;
        setCategories(fetchedCategories);
        setPackages(
          attachPackageCategories(
            rawPackages.filter((pkg) => pkg.status !== "draft"),
            fetchedCategories
          )
        );
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load packages."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retry = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }, []);

  const defaultKey = serializePackagesQuery({ ...DEFAULT_FILTERS, page: 1 });
  const hasActiveFilters =
    serializePackagesQuery({ ...applied, page: 1 }) !== defaultKey;

  const { items, pagination } = useMemo(
    () => applyPackagesQuery(packages, { ...applied, page: 1 }),
    [packages, applied]
  );

  function handleApply(next: PackageFilterValues) {
    setDraft(next);
    setApplied(next);
  }

  function handleReset() {
    handleApply(DEFAULT_FILTERS);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-brand-cream/70 p-4 ring-1 ring-brand-forest/10 sm:p-5">
        <PackageFilters
          value={draft}
          categories={categories}
          hasActiveFilters={hasActiveFilters}
          onChange={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
          onApply={handleApply}
          onReset={handleReset}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-lg font-semibold text-brand-charcoal">
          {hasActiveFilters ? "Filtered results" : "All packages"}
        </h2>
        {!loading && !error && (
          <p className="text-sm text-muted-foreground" role="status">
            {pagination.total}{" "}
            {pagination.total === 1 ? "package" : "packages"} available
          </p>
        )}
      </div>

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
          onRetry={retry}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={UtensilsCrossedIcon}
          title={
            hasActiveFilters ? "No packages match your filters" : "No packages yet"
          }
          description={
            hasActiveFilters
              ? "Try adjusting your search, price range or category."
              : "Published catering packages will appear here as soon as they are available."
          }
          action={
            hasActiveFilters ? (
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
              <PackageCard pkg={pkg} showMinimumGuests />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
