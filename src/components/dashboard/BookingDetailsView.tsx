import type { ReactNode } from "react";
import { ClipboardListIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/types";
import { DataPanel } from "./DataPanel";
import {
  BOOKING_STATUS_CLASSES,
  formatDate,
  formatStatus,
} from "./format";
import { PageHeader } from "./PageHeader";

type BookingDetailsScope = "customer" | "manager" | "admin";

const COPY: Record<
  BookingDetailsScope,
  { description: string; emptyDescription: string }
> = {
  customer: {
    description: "Review your booking details and current status.",
    emptyDescription:
      "Booking details will appear here once the booking API is connected to the CaterPro backend.",
  },
  manager: {
    description: "Review booking details before responding to the request.",
    emptyDescription:
      "Booking details and status actions will appear here once the booking API is connected to the CaterPro backend.",
  },
  admin: {
    description: "Review full booking details for any customer booking.",
    emptyDescription:
      "Booking details will appear here once the booking API is connected to the CaterPro backend.",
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
  loading = false,
  error = null,
  onRetry,
}: BookingDetailsViewProps) {
  const copy = COPY[scope];
  const showCustomer = scope !== "customer";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Booking details"
        description={`Booking #${id} — ${copy.description}`}
      />

      <DataPanel
        loading={loading}
        loadingLabel="Loading booking details"
        error={error}
        onRetry={onRetry}
        isEmpty={!booking}
        emptyIcon={ClipboardListIcon}
        emptyTitle="No booking details to show"
        emptyDescription={copy.emptyDescription}
      >
        {booking && (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <DetailRow label="Status">
              <Badge
                variant="outline"
                className={BOOKING_STATUS_CLASSES[booking.status]}
              >
                {formatStatus(booking.status)}
              </Badge>
            </DetailRow>
            <DetailRow label="Event date">
              {formatDate(booking.eventDate)}
            </DetailRow>
            <DetailRow label="Location">{booking.location}</DetailRow>
            <DetailRow label="Guest count">{booking.guestCount}</DetailRow>
            <DetailRow label="Package">
              {booking.package?.name ?? "—"}
            </DetailRow>
            {showCustomer && (
              <DetailRow label="Customer">
                {booking.customer?.name ?? booking.customerId}
              </DetailRow>
            )}
            <DetailRow label="Total price">
              {booking.totalPrice ?? "—"}
            </DetailRow>
            <DetailRow label="Created">
              {formatDate(booking.createdAt)}
            </DetailRow>
            {booking.specialRequirements && (
              <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10 sm:col-span-2 lg:col-span-3">
                <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                  Special requirements
                </dt>
                <dd className="mt-1 text-sm whitespace-pre-wrap text-brand-charcoal">
                  {booking.specialRequirements}
                </dd>
              </div>
            )}
          </dl>
        )}
      </DataPanel>
    </div>
  );
}
