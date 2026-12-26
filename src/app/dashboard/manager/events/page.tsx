
"use client";

import { useCallback, useEffect, useState } from "react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { EventsPanel } from "@/components/dashboard/EventsPanel";
import { fetchBookings } from "@/lib/api/bookings";
import type { Booking } from "@/types";

const EVENT_STATUSES = new Set([
  "confirmed",
  "preparation",
  "in_progress",
  "completed",
]);

export default function ManagerEventsPage() {
  const [events, setEvents] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const handleRetry = useCallback(() => {
  setLoading(true);
  setError(null);
  setRetryKey((current) => current + 1);
}, []);

  useEffect(() => {
    let active = true;
    
    fetchBookings()
      .then((bookings) => {
        if (!active) return;

        setEvents(
          bookings.filter((booking) =>
            EVENT_STATUSES.has(booking.status)
          )
        );
      })
      .catch((err: unknown) => {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load catering events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retryKey]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Events"
        description="Keep track of upcoming and recent catering events."
      />

      <EventsPanel
        events={events}
        loading={loading}
        error={error}
        onRetry={handleRetry}
      />
    </div>
  );
}
