import Image from "next/image";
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

const REFERENCE_IMAGES: Array<{ match: string; image: string }> = [
  { match: "wedding", image: "/images/caterpro_wedding_reference.jpg" },
  { match: "birthday", image: "/images/caterpro_birthday_reference.jpg" },
  { match: "corporate", image: "/images/caterpro_corporate_reference.jpg" },
  { match: "family", image: "/images/caterpro_family_reference.jpg" },
];

function categoryImage(category: Category, index: number): string {
  if (category.image) return category.image;

  const label = `${category.slug ?? ""} ${category.name}`.toLowerCase();
  const match = REFERENCE_IMAGES.find((entry) => label.includes(entry.match));

  return match?.image ?? REFERENCE_IMAGES[index % REFERENCE_IMAGES.length].image;
}

function CategoryTileSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-white ring-1 ring-brand-forest/10">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <Skeleton className="m-4 h-4 w-1/2" />
    </div>
  );
}

export function PopularCategories({
  categories,
  loading,
  error,
  onRetry,
}: PopularCategoriesProps) {
  const items = (categories ?? []).slice(0, 4);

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
              {items.map((category, index) => (
                <li key={category.id} className="h-full">
                  <Link
                    href={`/packages?category=${encodeURIComponent(
                      category.slug ?? category.id
                    )}`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl bg-white ring-1 ring-brand-forest/10 outline-none transition-all hover:ring-brand-orange/60 focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden bg-brand-light">
                      <Image
                        src={categoryImage(category, index)}
                        alt={category.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        unoptimized
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/85 via-brand-charcoal/25 to-transparent"
                      />
                      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <span className="truncate text-sm font-semibold text-white">
                          {category.name}
                        </span>
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-white/80 transition-colors group-hover:text-brand-orange"
                        />
                      </span>
                    </span>
                    {category.description && (
                      <span className="flex-1 bg-white px-4 py-3 text-xs leading-relaxed text-brand-forest/80">
                        {category.description}
                      </span>
                    )}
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
