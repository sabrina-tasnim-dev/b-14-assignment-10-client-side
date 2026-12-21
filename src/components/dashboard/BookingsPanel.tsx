
"use client";

import { useEffect, useState } from "react";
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
import { apiFetch } from "@/lib/api";
import { DataPanel } from "./DataPanel";
import {
  BOOKING_STATUS_CLASSES,
  formatDate,
  formatStatus,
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
      "Incoming booking requests from customers will appear here.",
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

 useEffect(() => {
  if (bookings !== undefined) return;

  let active = true;

  const fetchBookings = async () => {
    try {
      setError(null);

      const result = await apiFetch("/api/bookings") as {
        data?: Booking[];
      };

      if (active) {
        setFetchedBookings(result.data ?? []);
      }
    } catch (err) {
      if (active) {
        setError(
          err instanceof Error ? err.message : "Failed to load bookings"
        );
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  };

  void fetchBookings();

  return () => {
    active = false;
  };
}, [bookings]);

  const copy = COPY[scope];
  const showCustomer = scope !== "customer";

  const displayedBookings = bookings ?? fetchedBookings;
  const displayedLoading = externalLoading ?? (
    bookings === undefined ? loading : false
  );
  const displayedError = externalError ?? (
    bookings === undefined ? error : null
  );

  return (
    <DataPanel
      title={copy.title}
      loading={displayedLoading}
      loadingLabel="Loading bookings"
      error={displayedError}
      onRetry={onRetry}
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
                  {formatStatus(booking.status)}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataPanel>
  );
}
