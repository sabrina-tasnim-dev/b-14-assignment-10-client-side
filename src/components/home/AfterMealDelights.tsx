import type { LucideIcon } from "lucide-react";
import { SparklesIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { MenuCategoryCard } from "@/components/menu/MenuCategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { afterMealCategories } from "@/data/afterMealDelights";
import type { MenuCategory } from "@/types";
import { SectionHeading } from "./SectionHeading";

type AfterMealCategoryData = MenuCategory & {
  icon?: LucideIcon;
};

type AfterMealDelightsProps = {
  categories?: AfterMealCategoryData[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

function CategoryCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-brand-forest/10">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-5">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

export function AfterMealDelights({
  categories,
  loading,
  error,
  onRetry,
}: AfterMealDelightsProps) {
  const items = categories ?? afterMealCategories;

  return (
    <section aria-labelledby="after-meal-heading" className="bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="after-meal-heading"
          eyebrow="After the meal"
          title="After Meal Delights"
          description="A Sweet & Refreshing Ending to Every Celebration"
        />

        <div className="mt-10">
          {loading ? (
            <div
              role="status"
              aria-label="Loading after meal delights"
              className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <CategoryCardSkeleton />
              <CategoryCardSkeleton />
              <CategoryCardSkeleton />
            </div>
          ) : error ? (
            <ErrorState
              title="Couldn't load after meal delights"
              description={error}
              onRetry={onRetry}
            />
          ) : items.length === 0 ? (
            <EmptyState
              icon={SparklesIcon}
              title="No delights to show yet"
              description="Desserts, drinks and other after meal delights will appear here once they are published."
            />
          ) : (
            <ul className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((category) => (
                <MenuCategoryCard
                  key={category.id}
                  category={category}
                  icon={category.icon}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
