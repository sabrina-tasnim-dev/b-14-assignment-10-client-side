"use client";

import { useCallback, useState } from "react";
import type { FormEvent } from "react";
import { StarIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Toast, type ToastState } from "@/components/shared/Toast";
import { createReview } from "@/lib/api/reviews";
import type { Booking } from "@/types";

// Reviews are only allowed for the customer's own bookings once the event is
// completed and the backend has verified the payment as paid.
export function canReviewForBooking(booking: Booking): boolean {
  return booking.status === "completed" && booking.paymentStatus === "paid";
}

type BookingReviewButtonProps = {
  booking: Booking;
  alreadyReviewed?: boolean;
  size?: "xs" | "sm";
  align?: "start" | "end";
  onSubmitted?: () => void;
};

const RATING_LABELS = [
  "Not rated",
  "1 star",
  "2 stars",
  "3 stars",
  "4 stars",
  "5 stars",
];

export function BookingReviewButton({
  booking,
  alreadyReviewed = false,
  size = "xs",
  align = "end",
  onSubmitted,
}: BookingReviewButtonProps) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const dismissToast = useCallback(() => setToast(null), []);

  const wrapperClass =
    align === "end"
      ? "flex flex-wrap items-center justify-end gap-1.5"
      : "flex flex-wrap items-center gap-2";

  if (!canReviewForBooking(booking)) return null;

  if (alreadyReviewed) {
    return (
      <div className={wrapperClass}>
        <Button
          size={size}
          variant="outline"
          disabled
          aria-disabled="true"
          title="You have already reviewed this booking."
        >
          Reviewed
        </Button>
      </div>
    );
  }

  function openDialog() {
    setRating(0);
    setComment("");
    setFormError(null);
    setOpen(true);
  }

  function closeDialog() {
    if (submitting) return;
    setOpen(false);
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (rating < 1) {
      setFormError("Please choose a rating from 1 to 5 stars.");
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      const trimmedComment = comment.trim();
      const { message } = await createReview({
        bookingId: booking.id,
        packageId: booking.packageId,
        rating,
        ...(trimmedComment && { comment: trimmedComment }),
      });

      setOpen(false);
      setToast({ kind: "success", message });
      onSubmitted?.();
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Your review could not be submitted. Please try again.";

      // 409: the backend already has a review for this booking.
      if ((err as { status?: number } | null)?.status === 409) {
        setOpen(false);
        setToast({ kind: "error", message });
        onSubmitted?.();
      } else {
        setFormError(message);
        setToast({ kind: "error", message });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className={wrapperClass}>
        <Button size={size} variant="default" onClick={openDialog}>
          Write review
        </Button>
      </div>

      <Dialog open={open} onOpenChange={(next) => (next ? openDialog() : closeDialog())}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Write a review</DialogTitle>
            <DialogDescription>
              Share how this completed and paid booking went. One review is
              allowed per booking.
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            aria-label="Write review form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <span
                id="review-rating-label"
                className="text-sm font-medium text-brand-charcoal"
              >
                Rating{" "}
                <span aria-hidden="true" className="text-brand-orange">
                  *
                </span>
              </span>

              <div className="flex items-center gap-2">
                <div
                  role="radiogroup"
                  aria-labelledby="review-rating-label"
                  className="flex items-center gap-0.5"
                >
                  {RATING_LABELS.slice(1).map((label, index) => {
                    const value = index + 1;
                    const active = value <= rating;

                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={label}
                        disabled={submitting}
                        onClick={() => {
                          setRating(value);
                          setFormError(null);
                        }}
                        className="rounded-md p-1 transition-colors outline-none hover:bg-brand-light focus-visible:ring-2 focus-visible:ring-brand-orange/60"
                      >
                        <StarIcon
                          aria-hidden="true"
                          className={cn(
                            "size-6",
                            active
                              ? "fill-brand-orange text-brand-orange"
                              : "text-brand-forest/30"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs text-brand-forest/80">
                  {RATING_LABELS[rating]}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="review-comment"
                className="text-sm font-medium text-brand-charcoal"
              >
                Comment{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  (optional)
                </span>
              </label>
              <Textarea
                id="review-comment"
                name="comment"
                rows={4}
                placeholder="Tell others about your experience"
                value={comment}
                disabled={submitting}
                onChange={(event) => {
                  setComment(event.target.value);
                  setFormError(null);
                }}
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {formError}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={closeDialog}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit review"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
