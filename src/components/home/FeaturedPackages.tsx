import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, UtensilsCrossedIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import type { Package } from "@/types";
import { SectionHeading } from "./SectionHeading";

type FeaturedPackagesProps = {
  packages?: Package[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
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

export function FeaturedPackages({
  packages,
  loading,
  error,
  onRetry,
}: FeaturedPackagesProps) {
  const items = (packages ?? [])
    .filter((pkg) => pkg.status !== "draft")
    .slice(0, 4);

  return (
    <section aria-labelledby="featured-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured"
          title="Featured Packages"
          description="Hand-picked catering packages for the most celebrated occasions."
        />

        <div className="mt-10">
          {loading ? (
            <div
              role="status"
              aria-label="Loading featured packages"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              <PackageCardSkeleton />
              <PackageCardSkeleton />
              <PackageCardSkeleton />
              <PackageCardSkeleton />
            </div>
          ) : error ? (
            <ErrorState
              title="Couldn't load featured packages"
              description={error}
              onRetry={onRetry}
            />
          ) : items.length === 0 ? (
            <EmptyState
              icon={UtensilsCrossedIcon}
              title="No featured packages yet"
              description="Featured packages will appear here as soon as they are available."
              action={
                <Link
                  href="/packages"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Browse all packages
                </Link>
              }
            />
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((pkg) => (
                <li key={pkg.id} className="h-full">
                  <Card className="h-full pt-0 transition-shadow hover:shadow-lg">
                    {pkg.image ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={pkg.image}
                          alt={pkg.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex aspect-[16/10] w-full items-center justify-center bg-brand-light/60 text-brand-forest"
                      >
                        <UtensilsCrossedIcon className="size-8" />
                      </div>
                    )}
                    <CardHeader className="pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {pkg.category?.name && (
                          <Badge variant="secondary">{pkg.category.name}</Badge>
                        )}
                        <span className="text-sm font-semibold text-brand-orange">
                          {pkg.pricePerPerson}
                          <span className="font-normal text-muted-foreground">
                            {" "}
                            / person
                          </span>
                        </span>
                      </div>
                      <CardTitle className="text-base">{pkg.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {pkg.description}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Link
                        href={`/packages/${pkg.id}`}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        View details
                        <ArrowRightIcon />
                      </Link>
                    </CardFooter>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
