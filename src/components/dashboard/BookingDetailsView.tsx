"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ClipboardListIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { fetchBooking, managerNextStatuses } from "@/lib/api/bookings";
import type { Booking } from "@/types";
import { DataPanel } from "./DataPanel";
import { BookingStatusActions } from "./BookingStatusActions";
import { BookingPayButton, canPayForBooking } from "./BookingPayButton";
import {
  BOOKING_PAYMENT_STATUS_CLASSES,
  BOOKING_STATUS_CLASSES,
  formatDate,
  formatBookingStatus,
} from "./format";
import { PageHeader } from "./PageHeader";

type BookingDetailsScope = "customer" | "manager" | "admin";

const COPY: Record<
  BookingDetailsScope,
  { description: string; emptyDescription: string }
> = {
  customer: {
    description: "Review your booking details and current status.",
    emptyDescription: "This booking could not be found.",
  },
  manager: {
    description: "Review booking details before responding to the request.",
    emptyDescription: "This booking could not be found.",
  },
  admin: {
    description: "Review full booking details for any customer booking.",
    emptyDescription: "This booking could not be found.",
  },
};

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10">
      <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-brand-charcoal">{children}</dd>
    </div>
  );
}

type FetchedBooking = { id: string; booking?: Booking; error?: string };

type BookingDetailsViewProps = {
  id: string;
  scope: BookingDetailsScope;
  booking?: Booking;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

export function BookingDetailsView({
  id,
  scope,
  booking,
  loading: externalLoading,
  error: externalError,
  onRetry,
}: BookingDetailsViewProps) {
  const [fetched, setFetched] = useState<FetchedBooking | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    if (booking !== undefined) return;

    let active = true;

    fetchBooking(id)
      .then((data) => {
        if (active) setFetched({ id, booking: data });
      })
      .catch((err: unknown) => {
        if (active) {
          setFetched({
            id,
            error:
              err instanceof Error
                ? err.message
                : "Failed to load booking details",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, booking, reloadKey]);

  const copy = COPY[scope];
  const showCustomer = scope !== "customer";
  const canManage = scope === "manager";
  const isFetched = fetched?.id === id;

  const displayedBooking = booking ?? (isFetched ? fetched?.booking : undefined);
  const displayedLoading =
    externalLoading ?? (booking === undefined && !isFetched);
  const displayedError =
    externalError ?? (booking === undefined && isFetched ? fetched?.error ?? null : null);
  const handleRetry = onRetry ?? (booking === undefined ? refetch : undefined);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Booking details"
        description={`Booking #${id} — ${copy.description}`}
      />

      <DataPanel
        loading={displayedLoading}
        loadingLabel="Loading booking details"
        error={displayedError}
        onRetry={handleRetry}
        isEmpty={!displayedBooking}
        emptyIcon={ClipboardListIcon}
        emptyTitle="No booking details to show"
        emptyDescription={copy.emptyDescription}
      >
        {displayedBooking && (
          <div className="space-y-6">
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <DetailRow label="Status">
                <Badge
                  variant="outline"
                  className={BOOKING_STATUS_CLASSES[displayedBooking.status]}
                >
                  {formatBookingStatus(displayedBooking.status)}
                </Badge>
              </DetailRow>
              <DetailRow label="Event date">
                {formatDate(displayedBooking.eventDate)}
              </DetailRow>
              <DetailRow label="Location">{displayedBooking.location}</DetailRow>
              <DetailRow label="Guest count">
                {displayedBooking.guestCount}
              </DetailRow>
              <DetailRow label="Package">
                {displayedBooking.package?.name ?? "—"}
              </DetailRow>
              {showCustomer && (
                <DetailRow label="Customer">
                  {displayedBooking.customer?.name ??
                    displayedBooking.customerId}
                </DetailRow>
              )}
              <DetailRow label="Total price">
                {displayedBooking.totalPrice ?? "—"}
              </DetailRow>
              <DetailRow label="Payment">
                <Badge
                  variant="outline"
                  className={
                    displayedBooking.paymentStatus === "paid"
                      ? BOOKING_PAYMENT_STATUS_CLASSES.paid
                      : BOOKING_PAYMENT_STATUS_CLASSES.unpaid
                  }
                >
                  {displayedBooking.paymentStatus === "paid"
                    ? "Paid"
                    : "Unpaid"}
                </Badge>
              </DetailRow>
              <DetailRow label="Created">
                {formatDate(displayedBooking.createdAt)}
              </DetailRow>
              {displayedBooking.specialRequirements && (
                <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10 sm:col-span-2 lg:col-span-3">
                  <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                    Special requirements
                  </dt>
                  <dd className="mt-1 text-sm whitespace-pre-wrap text-brand-charcoal">
                    {displayedBooking.specialRequirements}
                  </dd>
                </div>
              )}
            </dl>

            {scope === "customer" && canPayForBooking(displayedBooking) && (
              <div className="rounded-lg bg-brand-cream/70 px-3 py-3 ring-1 ring-brand-forest/10">
                <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                  Payment due
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-brand-charcoal">
                    {displayedBooking.totalPrice} BDT is due for this
                    completed booking.
                  </p>
                  <BookingPayButton
                    booking={displayedBooking}
                    size="sm"
                    align="start"
                  />
                </div>
              </div>
            )}

            {canManage &&
              managerNextStatuses(displayedBooking.status).length > 0 && (
                <div className="rounded-lg bg-brand-cream/70 px-3 py-3 ring-1 ring-brand-forest/10">
                  <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                    Update status
                  </p>
                  <div className="mt-2">
                    <BookingStatusActions
                      booking={displayedBooking}
                      size="sm"
                      align="start"
                      onUpdated={refetch}
                    />
                  </div>
                </div>
              )}
          </div>
        )}
      </DataPanel>
    </div>
  );
}
