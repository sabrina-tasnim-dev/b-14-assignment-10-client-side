import Link from "next/link";
import { ArrowRightIcon, TagIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import type { Category } from "@/types";
import { SectionHeading } from "./SectionHeading";

type PopularCategoriesProps = {
  categories?: Category[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

function CategoryTileSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 ring-1 ring-brand-forest/10">
      <Skeleton className="size-12 rounded-lg" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  );
}

export function PopularCategories({
  categories,
  loading,
  error,
  onRetry,
}: PopularCategoriesProps) {
  const items = categories ?? [];

  return (
    <section aria-labelledby="categories-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="categories-heading"
          eyebrow="Popular categories"
          title="Find catering for your occasion"
          description="Browse packages by the kind of event you are planning."
        />

        <div className="mt-10">
          {loading ? (
            <div
              role="status"
              aria-label="Loading categories"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <CategoryTileSkeleton />
              <CategoryTileSkeleton />
              <CategoryTileSkeleton />
              <CategoryTileSkeleton />
            </div>
          ) : error ? (
            <ErrorState
              title="Couldn't load categories"
              description={error}
              onRetry={onRetry}
            />
          ) : items.length === 0 ? (
            <EmptyState
              icon={TagIcon}
              title="No categories yet"
              description="Popular categories will appear here once they are published."
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/packages?category=${encodeURIComponent(
                      category.slug ?? category.id
                    )}`}
                    className="group flex items-center gap-4 rounded-xl bg-brand-cream p-5 ring-1 ring-brand-forest/10 outline-none transition-all hover:ring-brand-orange/60 focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-light text-lg font-semibold text-brand-forest transition-colors group-hover:bg-brand-orange group-hover:text-brand-charcoal"
                    >
                      {category.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-brand-charcoal">
                        {category.name}
                      </span>
                      {category.description && (
                        <span className="mt-0.5 block truncate text-xs text-brand-forest/80">
                          {category.description}
                        </span>
                      )}
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-forest/50 transition-colors group-hover:text-brand-orange"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/packages" className={buttonVariants({ variant: "outline" })}>
            View all packages
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
