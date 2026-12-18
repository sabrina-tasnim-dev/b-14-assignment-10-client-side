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
  bookings = [],
  loading = false,
  error = null,
  onRetry,
}: BookingsPanelProps) {
  const copy = COPY[scope];
  const showCustomer = scope !== "customer";

  return (
    <DataPanel
      title={copy.title}
      loading={loading}
      loadingLabel="Loading bookings"
      error={error}
      onRetry={onRetry}
      isEmpty={bookings.length === 0}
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
          {bookings.map((booking) => (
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
              <TableCell className="text-right">{booking.guestCount}</TableCell>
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
