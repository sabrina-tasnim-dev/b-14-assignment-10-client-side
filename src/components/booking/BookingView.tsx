import Link from "next/link";
import {
  BadgeCheckIcon,
  ClipboardListIcon,
  CreditCardIcon,
  UtensilsCrossedIcon,
} from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Package } from "@/types";
import { BookingForm } from "./BookingForm";

type BookingViewProps = {
  packageId: string;
  pkg?: Package | null;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

const nextSteps = [
  {
    icon: ClipboardListIcon,
    title: "Send your event details",
    description: "Share the date, location and guest count for this package.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Manager reviews your request",
    description:
      "A catering manager confirms availability and final pricing.",
  },
  {
    icon: CreditCardIcon,
    title: "Confirm your booking",
    description:
      "You receive a confirmation — no payment is due until after your event.",
  },
];

function SummarySkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading package summary"
      className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10"
    >
      <Skeleton className="h-4 w-28" />
      <Skeleton className="mt-4 h-6 w-3/4" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
      <Skeleton className="mt-5 h-20 w-full rounded-xl" />
    </div>
  );
}

function PackageSummary({ pkg }: { pkg: Package }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10">
      <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
        Your package
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {pkg.category?.name && (
          <Badge variant="secondary">{pkg.category.name}</Badge>
        )}
        {pkg.isFeatured && <Badge>Featured</Badge>}
      </div>

      <h2 className="mt-3 font-heading text-2xl font-semibold text-brand-charcoal">
        {pkg.name}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-brand-forest">
        {pkg.description}
      </p>

      <dl className="mt-4 grid gap-4 rounded-xl bg-brand-cream p-4 ring-1 ring-brand-forest/10 sm:grid-cols-2">
        {typeof pkg.pricePerPerson === "number" && (
          <div>
            <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
              Price per person
            </dt>
            <dd className="mt-1 text-xl font-semibold text-brand-orange">
              {pkg.pricePerPerson}
              <span className="text-sm font-normal text-muted-foreground">
                {" "}
                / person
              </span>
            </dd>
          </div>
        )}
        {typeof pkg.minimumGuests === "number" && (
          <div>
            <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
              Minimum guests
            </dt>
            <dd className="mt-1 text-xl font-semibold text-brand-charcoal">
              {pkg.minimumGuests}
            </dd>
          </div>
        )}
      </dl>

      <p className="mt-4 rounded-lg border border-brand-forest/15 bg-brand-cream/60 px-4 py-3 text-xs leading-relaxed text-brand-forest">
        Your final total is calculated and confirmed by our team — prices are
        never calculated in the browser.
      </p>
    </div>
  );
}

function SummaryPanel({
  packageId,
  pkg,
  loading,
  error,
  onRetry,
}: BookingViewProps) {
  if (loading) return <SummarySkeleton />;

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10">
        <ErrorState
          title="Couldn't load this package"
          description={error}
          onRetry={onRetry}
        />
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10">
        <EmptyState
          icon={UtensilsCrossedIcon}
          title="Package details unavailable"
          description="Details for this package will appear here once they are available."
        />
        <p className="mt-2 break-all border-t border-brand-forest/10 pt-4 text-center text-xs text-muted-foreground">
          Package reference: {packageId}
        </p>
      </div>
    );
  }

  return <PackageSummary pkg={pkg} />;
}

function NextStepsCard() {
  return (
    <div className="rounded-2xl border border-brand-forest/15 bg-brand-cream p-6">
      <h3 className="font-heading text-lg font-semibold text-brand-charcoal">
        What happens next
      </h3>
      <ol className="mt-4 flex flex-col gap-4">
        {nextSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-semibold text-brand-forest"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand-charcoal">
                  <Icon className="size-4 text-brand-orange" />
                  {step.title}
                </span>
                <span className="mt-0.5 block text-sm leading-relaxed text-brand-forest">
                  {step.description}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function BookingView({
  packageId,
  pkg,
  loading,
  error,
  onRetry,
}: BookingViewProps) {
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
            Booking
          </li>
        </ol>
      </nav>

      <header className="mt-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
          Booking
        </p>
        <h1 className="mt-2 max-w-3xl font-heading text-4xl leading-tight font-semibold tracking-tight text-brand-charcoal sm:text-5xl">
          Book your event
        </h1>
        <p className="mt-4 max-w-2xl text-base text-brand-forest sm:text-lg">
          Share a few details about your event and our team will review
          availability for this package. No payment is taken at this stage.
        </p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-10">
        <aside
          aria-label="Package summary"
          className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start"
        >
          <SummaryPanel
            packageId={packageId}
            pkg={pkg}
            loading={loading}
            error={error}
            onRetry={onRetry}
          />
          <NextStepsCard />
        </aside>

        <BookingForm
          packageId={packageId}
          minimumGuests={pkg?.minimumGuests}
        />
      </div>
    </div>
  );
}
