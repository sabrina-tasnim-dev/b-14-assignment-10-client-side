
"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarCheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Booking } from "@/types";
import { fetchBookings } from "@/lib/api/bookings";
import { fetchPublicReviews } from "@/lib/api/reviews";
import { DataPanel } from "./DataPanel";
import { BookingStatusActions } from "./BookingStatusActions";
import { BookingPayButton } from "./BookingPayButton";
import { BookingReviewButton } from "./BookingReviewButton";
import {
  BOOKING_PAYMENT_STATUS_CLASSES,
  BOOKING_STATUS_CLASSES,
  formatDate,
  formatBookingStatus,
} from "./format";

export type BookingsScope = "customer" | "manager" | "admin";

const COPY: Record<
  BookingsScope,
  { title: string; emptyTitle: string; emptyDescription: string }
> = {
  customer: {
    title: "My bookings",
    emptyTitle: "No bookings yet",
    emptyDescription:
      "When you book a package, your booking requests will appear here.",
  },
  manager: {
    title: "Bookings",
    emptyTitle: "No bookings to review",
    emptyDescription:
      "Incoming booking requests from your catering packages will appear here.",
  },
  admin: {
    title: "All bookings",
    emptyTitle: "No bookings yet",
    emptyDescription: "All customer bookings will appear here.",
  },
};

type BookingsPanelProps = {
  scope: BookingsScope;
  bookings?: Booking[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

export function BookingsPanel({
  scope,
  bookings,
  loading: externalLoading,
  error: externalError,
  onRetry,
}: BookingsPanelProps) {
  const [fetchedBookings, setFetchedBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [reviewedBookingIds, setReviewedBookingIds] = useState<Set<string>>(
    new Set()
  );

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    if (bookings !== undefined) return;

    let active = true;

    fetchBookings()
      .then((list) => {
        if (active) {
          setFetchedBookings(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load bookings"
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [bookings, reloadKey]);

  // Which bookings already have a review (one review per booking). Only the
  // customer's bookings page needs this to hide duplicate submissions; the
  // backend is always the authority on duplicates.
  useEffect(() => {
    if (scope !== "customer") return;

    let active = true;

    fetchPublicReviews()
      .then((list) => {
        if (active) {
          setReviewedBookingIds(
            new Set(
              list
                .map((review) => review.bookingId)
                .filter((id): id is string => Boolean(id))
            )
          );
        }
      })
      .catch(() => {
        if (active) setReviewedBookingIds(new Set());
      });

    return () => {
      active = false;
    };
  }, [scope, reloadKey]);

  const copy = COPY[scope];
  const showCustomer = scope !== "customer";
  const canManage = scope === "manager";
  const showPayment = scope === "customer";

  const displayedBookings = bookings ?? fetchedBookings;
  const displayedLoading =
    externalLoading ?? (bookings === undefined ? loading : false);
  const displayedError =
    externalError ?? (bookings === undefined ? error : null);
  const handleRetry = onRetry ?? (bookings === undefined ? refetch : undefined);

  return (
    <DataPanel
      title={copy.title}
      loading={displayedLoading}
      loadingLabel="Loading bookings"
      error={displayedError}
      onRetry={handleRetry}
      isEmpty={displayedBookings.length === 0}
      emptyIcon={CalendarCheckIcon}
      emptyTitle={copy.emptyTitle}
      emptyDescription={copy.emptyDescription}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Event date</TableHead>
            {showCustomer && <TableHead>Customer</TableHead>}
            <TableHead>Package</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className="text-right">Guests</TableHead>
            <TableHead>Status</TableHead>
            {showPayment && <TableHead>Payment</TableHead>}
            {(canManage || showPayment) && (
              <TableHead className="text-right">Actions</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayedBookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableCell className="font-medium text-brand-charcoal">
                {formatDate(booking.eventDate)}
              </TableCell>
              {showCustomer && (
                <TableCell>
                  {booking.customer?.name ?? booking.customerId}
                </TableCell>
              )}
              <TableCell>{booking.package?.name ?? "—"}</TableCell>
              <TableCell className="max-w-40 truncate">
                {booking.location}
              </TableCell>
              <TableCell className="text-right">
                {booking.guestCount}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={BOOKING_STATUS_CLASSES[booking.status]}
                >
                  {formatBookingStatus(booking.status)}
                </Badge>
              </TableCell>
              {showPayment && (
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      booking.paymentStatus === "paid"
                        ? BOOKING_PAYMENT_STATUS_CLASSES.paid
                        : BOOKING_PAYMENT_STATUS_CLASSES.unpaid
                    }
                  >
                    {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                  </Badge>
                </TableCell>
              )}
              {canManage && (
                <TableCell className="text-right">
                  <BookingStatusActions booking={booking} onUpdated={refetch} />
                </TableCell>
              )}
              {showPayment && (
                <TableCell className="text-right">
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    <BookingPayButton booking={booking} />
                    <BookingReviewButton
                      booking={booking}
                      alreadyReviewed={reviewedBookingIds.has(booking.id)}
                      onSubmitted={refetch}
                    />
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataPanel>
  );
}
