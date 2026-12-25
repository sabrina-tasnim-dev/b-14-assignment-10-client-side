import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MessageCircleIcon,
  UsersIcon,
  UtensilsCrossedIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/home/SectionHeading";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Package } from "@/types";
import { resolveMenuItemImage } from "@/data/menuImages";
import { PackageGallery } from "./PackageGallery";

type PackageDetailsViewProps = {
  pkg?: Package | null;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

function ManagerAvatar({ name, image }: { name: string; image?: string | null }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full object-cover"
        unoptimized
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-base font-semibold text-brand-forest"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

function DetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading package details"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <Skeleton className="h-4 w-48" />
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Skeleton className="aspect-[4/3] w-full rounded-xl" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-10/12" />
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-10 w-64 rounded-lg" />
        </div>
      </div>
      <Skeleton className="mt-14 h-8 w-52" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl bg-white ring-1 ring-brand-forest/10"
          >
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="flex flex-col gap-2 p-5">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StateShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-center px-4 py-16 sm:px-6 lg:px-8">
      {children}
      <Link
        href="/packages"
        className={buttonVariants({ variant: "outline", size: "sm", className: "mt-4" })}
      >
        Browse all packages
      </Link>
    </div>
  );
}

export function PackageDetailsView({
  pkg,
  loading,
  error,
  onRetry,
}: PackageDetailsViewProps) {
  if (loading) return <DetailsSkeleton />;

  if (error) {
    return (
      <StateShell>
        <ErrorState
          title="Couldn't load this package"
          description={error}
          onRetry={onRetry}
        />
      </StateShell>
    );
  }

  if (!pkg) {
    return (
      <StateShell>
        <EmptyState
          icon={UtensilsCrossedIcon}
          title="Package details unavailable"
          description="Details for this package will appear here once they are available."
        />
      </StateShell>
    );
  }

  // Original package image first (full-resolution source), then any extra
  // gallery images — every existing URL is preserved, duplicates removed.
  const images = [
    ...new Set(
      [pkg.image, ...(pkg.images ?? [])].filter(
        (value): value is string => Boolean(value)
      )
    ),
  ];
  const menuSeed = pkg.manager?.id ?? pkg.id;
  const menuItems = (pkg.menuItems ?? []).map((item) =>
    item.image
      ? item
      : { ...item, image: resolveMenuItemImage(item.name, menuSeed) }
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="transition-colors hover:text-brand-orange">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/packages"
              className="transition-colors hover:text-brand-orange"
            >
              Packages
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-foreground">
            {pkg.name}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <PackageGallery images={images} alt={pkg.name} />

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            {pkg.category?.name && (
              <Badge variant="secondary">{pkg.category.name}</Badge>
            )}
            {pkg.isFeatured && <Badge>Featured</Badge>}
          </div>

          <h1 className="font-heading text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl">
            {pkg.name}
          </h1>

          <p className="text-base leading-relaxed text-brand-forest">
            {pkg.description}
          </p>

          <dl className="grid gap-4 rounded-xl bg-brand-cream p-5 ring-1 ring-brand-forest/10 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                Price per person
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-brand-orange">
                {pkg.pricePerPerson}
                <span className="text-sm font-normal text-muted-foreground">
                  {" "}
                  / person
                </span>
              </dd>
            </div>
            {typeof pkg.minimumGuests === "number" && (
              <div>
                <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                  Minimum guests
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-2xl font-semibold text-brand-charcoal">
                  <UsersIcon
                    aria-hidden="true"
                    className="size-5 text-brand-forest"
                  />
                  {pkg.minimumGuests}
                </dd>
              </div>
            )}
          </dl>

          {pkg.manager && (
            <div className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-brand-forest/10">
              <ManagerAvatar
                name={pkg.manager.name}
                image={pkg.manager.image}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                  Managed by
                </p>
                <p className="truncate text-sm font-semibold text-brand-charcoal">
                  {pkg.manager.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Catering Manager
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/packages"
              className={buttonVariants({
                variant: "ghost",
                size: "lg",
                className: "text-brand-forest",
              })}
            >
              <ArrowLeftIcon />
              Back to Packages
            </Link>
            <Link
              href={`/booking/${pkg.id}`}
              className={buttonVariants({ size: "lg" })}
            >
              Book this package
              <ArrowRightIcon />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <MessageCircleIcon />
              Ask a question
            </Link>
          </div>
        </div>
      </div>

      <section aria-labelledby="package-menu-heading" className="mt-14">
        <SectionHeading
          id="package-menu-heading"
          eyebrow="What's included"
          title="Menu items"
          description="The dishes and refreshments served as part of this package."
        />

        <div className="mt-8">
          {menuItems.length === 0 ? (
            <EmptyState
              icon={UtensilsCrossedIcon}
              title="Menu not available yet"
              description="The menu for this package will appear here once it is published."
            />
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item) => (
                <li key={item.id} className="h-full">
                  <MenuItemCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
