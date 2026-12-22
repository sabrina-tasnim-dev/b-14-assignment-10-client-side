import { CalendarDaysIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/types";
import { DataPanel } from "./DataPanel";
import {
  BOOKING_STATUS_CLASSES,
  formatBookingStatus,
  formatDate,
} from "./format";

type EventsPanelProps = {
  events?: Booking[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

export function EventsPanel({
  events = [],
  loading = false,
  error = null,
  onRetry,
}: EventsPanelProps) {
  return (
    <DataPanel
      title="Events"
      description="Upcoming and recent catering events from your confirmed bookings."
      loading={loading}
      loadingLabel="Loading events"
      error={error}
      onRetry={onRetry}
      isEmpty={events.length === 0}
      emptyIcon={CalendarDaysIcon}
      emptyTitle="No events yet"
      emptyDescription="Events from your accepted bookings will appear here once the booking API is connected."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <li
            key={event.id}
            className="rounded-xl border border-brand-forest/15 bg-brand-cream/60 p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                {formatDate(event.eventDate)}
              </span>
              <Badge
                variant="outline"
                className={BOOKING_STATUS_CLASSES[event.status]}
              >
                {formatBookingStatus(event.status)}
              </Badge>
            </div>
            <p className="mt-2 text-sm font-semibold text-brand-charcoal">
              {event.package?.name ?? "Catering event"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {event.location}
            </p>
            <p className="mt-2 text-xs text-brand-forest/80">
              {event.guestCount} guests
            </p>
          </li>
        ))}
      </ul>
    </DataPanel>
  );
}
