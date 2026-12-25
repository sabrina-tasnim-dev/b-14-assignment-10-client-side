import Link from "next/link";
import {
  ArrowRightIcon,
  MessageSquareIcon,
  QuoteIcon,
  StarIcon,
} from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import type { Review } from "@/types";
import { SectionHeading } from "./SectionHeading";

type TestimonialsProps = {
  reviews?: Review[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

function Rating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon
          key={index}
          aria-hidden="true"
          className={cn(
            "size-4",
            index < Math.round(rating)
              ? "fill-brand-orange text-brand-orange"
              : "text-brand-forest/30"
          )}
        />
      ))}
    </div>
  );
}

function TestimonialSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-6 ring-1 ring-brand-forest/10">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="mt-2 flex items-center gap-3">
        <Skeleton className="size-9 rounded-full" />
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
  );
}

function TestimonialsEmptyState() {
  return (
    <div
      role="status"
      className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl bg-brand-cream px-6 py-14 text-center ring-1 ring-brand-forest/10"
    >
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full bg-brand-light text-brand-forest"
      >
        <QuoteIcon className="size-6" />
      </span>
      <span aria-hidden="true" className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon key={index} className="size-4 text-brand-forest/30" />
        ))}
      </span>
      <div className="flex flex-col gap-1.5">
        <p className="text-base font-semibold text-brand-charcoal">
          No reviews yet
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-brand-forest/80">
          Verified reviews from customers appear here once their events are
          catered. Your experience could be the first one on this list.
        </p>
      </div>
      <Link
        href="/packages"
        className={buttonVariants({ variant: "outline", size: "sm" })}
      >
        Explore catering packages
        <ArrowRightIcon />
      </Link>
    </div>
  );
}

export function Testimonials({
  reviews,
  loading,
  error,
  onRetry,
}: TestimonialsProps) {
  const items = (reviews ?? []).slice(0, 3);

  return (
    <section aria-labelledby="testimonials-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title="What our customers say"
          description="Verified reviews from customers after their events are catered."
        />

        <div className="mt-10">
          {loading ? (
            <div
              role="status"
              aria-label="Loading testimonials"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <TestimonialSkeleton />
              <TestimonialSkeleton />
              <TestimonialSkeleton />
            </div>
          ) : error ? (
            <ErrorState
              title="Couldn't load testimonials"
              description={error}
              onRetry={onRetry}
            />
          ) : items.length === 0 ? (
            <TestimonialsEmptyState />
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((review) => (
                <li key={review.id} className="h-full">
                  <figure className="flex h-full flex-col gap-4 rounded-xl bg-brand-cream p-6 ring-1 ring-brand-forest/10">
                    <Rating rating={review.rating} />
                    {review.comment && (
                      <blockquote className="text-sm leading-relaxed text-brand-charcoal/90">
                        “{review.comment}”
                      </blockquote>
                    )}
                    <figcaption className="mt-auto flex items-center gap-3 border-t border-brand-forest/10 pt-4">
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-semibold text-brand-forest"
                      >
                        {(review.customer?.name ?? "C").charAt(0).toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-brand-charcoal">
                          {review.customer?.name ?? "CaterPro customer"}
                        </span>
                        <span className="block text-xs text-brand-forest/80">
                          {new Date(review.createdAt).toLocaleDateString(
                            undefined,
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
