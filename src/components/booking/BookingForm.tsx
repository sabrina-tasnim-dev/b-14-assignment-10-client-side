"use client";

import { apiFetch } from "@/lib/api";
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CalendarCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/providers/AuthProvider";

export type BookingFormValues = {
  eventDate: string;
  location: string;
  guestCount: string;
  specialRequirements: string;
};

export type BookingRequest = {
  packageId: string;
  eventDate: string;
  location: string;
  guestCount: number;
  specialRequirements?: string;
};

type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

type BookingFormStatus =
  | "idle"
  | "notice"
  | "sent"
  | "failed"
  | "unauthorized";

type BookingFormProps = {
  packageId: string;
  minimumGuests?: number;
  onSubmit?: (request: BookingRequest) => void | Promise<void>;
};

const MIN_LOCATION_LENGTH = 5;
const MAX_REQUIREMENTS_LENGTH = 1000;
const DEFAULT_MINIMUM_GUESTS = 1;

const initialValues: BookingFormValues = {
  eventDate: "",
  location: "",
  guestCount: "",
  specialRequirements: "",
};

function todayIsoDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function validateBookingForm(
  values: BookingFormValues,
  minimumGuests: number
): BookingFormErrors {
  const errors: BookingFormErrors = {};
  const location = values.location.trim();
  const today = todayIsoDate();

  if (!values.eventDate) {
    errors.eventDate = "Please choose an event date.";
  } else if (values.eventDate < today) {
    errors.eventDate = "The event date can't be in the past.";
  }

  if (!location) {
    errors.location = "Please enter the event location or address.";
  } else if (location.length < MIN_LOCATION_LENGTH) {
    errors.location = "Please enter a full address (at least 5 characters).";
  }

  const guestCount = values.guestCount.trim();

  if (!guestCount) {
    errors.guestCount = "Please enter the expected guest count.";
  } else if (!/^\d+$/.test(guestCount) || Number(guestCount) < 1) {
    errors.guestCount = "Guest count must be a whole number of at least 1.";
  } else if (Number(guestCount) < minimumGuests) {
    errors.guestCount = `This package requires at least ${minimumGuests} guests.`;
  }

  if (values.specialRequirements.trim().length > MAX_REQUIREMENTS_LENGTH) {
    errors.specialRequirements = `Please keep special requirements under ${MAX_REQUIREMENTS_LENGTH} characters.`;
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="text-xs text-destructive">
      {message}
    </p>
  );
}

export function BookingForm({
  packageId,
  minimumGuests,
  onSubmit,
}: BookingFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [values, setValues] = useState<BookingFormValues>(initialValues);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [status, setStatus] = useState<BookingFormStatus>("idle");
  const [submitting, setSubmitting] = useState(false);

  const minGuests = Math.max(
    minimumGuests ?? DEFAULT_MINIMUM_GUESTS,
    DEFAULT_MINIMUM_GUESTS
  );

  function handleChange(field: keyof BookingFormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value };

      setValues(next);
      setStatus("idle");

      if (Object.keys(errors).length > 0) {
        setErrors(validateBookingForm(next, minGuests));
      }
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Wait until the existing authentication session has been resolved.
    if (authLoading) return;

    // Only unauthenticated users are redirected to registration.
    if (!isAuthenticated) {
      router.push(
        `/register?redirectTo=${encodeURIComponent(pathname)}`
      );
      return;
    }

    // Only customers can submit booking requests.
    if (user?.role !== "customer") {
      setStatus("unauthorized");
      return;
    }

    const validation = validateBookingForm(values, minGuests);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      return;
    }

    const request: BookingRequest = {
      packageId,
      eventDate: values.eventDate,
      location: values.location.trim(),
      guestCount: Number(values.guestCount.trim()),
    };

    const requirements = values.specialRequirements.trim();

    if (requirements) {
      request.specialRequirements = requirements;
    }

    setSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit(request);
      } else {
        await apiFetch("/api/bookings", {
          method: "POST",
          body: JSON.stringify(request),
        });
      }

      setStatus("sent");
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10 sm:p-8">
      <h2 className="font-heading text-2xl font-semibold text-brand-charcoal">
        Booking details
      </h2>

      <p className="mt-2 text-sm text-brand-forest">
        Tell us about your event so our catering manager can review
        availability for this package.
      </p>

      <form
        ref={formRef}
        noValidate
        aria-label="Booking form"
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="booking-event-date"
              className="text-sm font-medium text-brand-charcoal"
            >
              Event date{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>

            <Input
              id="booking-event-date"
              name="eventDate"
              type="date"
              required
              min={todayIsoDate()}
              value={values.eventDate}
              onChange={handleChange("eventDate")}
              aria-invalid={Boolean(errors.eventDate)}
              aria-describedby={
                errors.eventDate ? "booking-event-date-error" : undefined
              }
            />

            <FieldError
              id="booking-event-date-error"
              message={errors.eventDate}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="booking-guest-count"
              className="text-sm font-medium text-brand-charcoal"
            >
              Guest count{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>

            <Input
              id="booking-guest-count"
              name="guestCount"
              type="number"
              inputMode="numeric"
              min={minGuests}
              step={1}
              required
              placeholder={`${minGuests}+ guests`}
              value={values.guestCount}
              onChange={handleChange("guestCount")}
              aria-invalid={Boolean(errors.guestCount)}
              aria-describedby={
                errors.guestCount ? "booking-guest-count-error" : undefined
              }
            />

            <FieldError
              id="booking-guest-count-error"
              message={errors.guestCount}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="booking-location"
            className="text-sm font-medium text-brand-charcoal"
          >
            Event location / address{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>

          <Input
            id="booking-location"
            name="location"
            type="text"
            autoComplete="street-address"
            required
            placeholder="Venue name and full address"
            value={values.location}
            onChange={handleChange("location")}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? "booking-location-error" : undefined
            }
          />

          <FieldError
            id="booking-location-error"
            message={errors.location}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="booking-special-requirements"
            className="text-sm font-medium text-brand-charcoal"
          >
            Special requirements{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (optional)
            </span>
          </label>

          <Textarea
            id="booking-special-requirements"
            name="specialRequirements"
            rows={5}
            maxLength={MAX_REQUIREMENTS_LENGTH}
            placeholder="Dietary restrictions, theme, setup time or any other details"
            value={values.specialRequirements}
            onChange={handleChange("specialRequirements")}
            aria-invalid={Boolean(errors.specialRequirements)}
            aria-describedby={
              errors.specialRequirements
                ? "booking-special-requirements-error"
                : "booking-special-requirements-hint"
            }
          />

          <p
            id="booking-special-requirements-hint"
            className="text-xs text-muted-foreground"
          >
            {values.specialRequirements.trim().length}/{MAX_REQUIREMENTS_LENGTH}{" "}
            characters
          </p>

          <FieldError
            id="booking-special-requirements-error"
            message={errors.specialRequirements}
          />
        </div>

        {status === "notice" && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            Online booking submission isn&apos;t available yet, so your request
            hasn&apos;t been sent. Please{" "}
            <Link
              href="/contact"
              className="font-medium underline underline-offset-2"
            >
              contact our team
            </Link>{" "}
            and we&apos;ll confirm your event manually.
          </p>
        )}

        {status === "unauthorized" && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            Only customer accounts can submit catering bookings.
          </p>
        )}

        {status === "failed" && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            Something went wrong while submitting your booking. Please try
            again or{" "}
            <Link
              href="/contact"
              className="font-medium underline underline-offset-2"
            >
              contact our team
            </Link>
            .
          </p>
        )}

        {status === "sent" && (
          <p
            role="status"
            className="rounded-lg border border-brand-forest/20 bg-brand-light/40 px-4 py-3 text-sm text-brand-forest"
          >
            Thanks — your booking request has been submitted. Our team will
            review it and get back to you shortly.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            No payment is required to request a booking.
          </p>

          <Button
            type="submit"
            size="lg"
            disabled={submitting || authLoading}
          >
            {submitting ? "Submitting..." : "Submit booking request"}
            <CalendarCheckIcon />
          </Button>
        </div>
      </form>
    </div>
  );
}