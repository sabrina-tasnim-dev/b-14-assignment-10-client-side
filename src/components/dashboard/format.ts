import type { BookingStatus, PaymentStatus } from "@/types";
import type { ManagerApplicationStatus } from "@/lib/api/managerApplications";

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatStatus(status: string): string {
  if (!status) return "—";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export const BOOKING_STATUS_CLASSES: Record<BookingStatus, string> = {
  pending: "border-brand-orange/40 bg-brand-orange/10 text-brand-terracotta",
  confirmed: "border-brand-forest/30 bg-brand-light/60 text-brand-forest",
  rejected: "border-destructive/40 bg-destructive/10 text-destructive",
  cancelled: "border-brand-forest/20 bg-muted text-muted-foreground",
  completed: "border-brand-forest bg-brand-forest text-brand-cream",
  preparation: "border-brand-sage/70 bg-brand-sage/30 text-brand-charcoal",
  in_progress: "border-brand-orange/60 bg-brand-orange/20 text-brand-charcoal",
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  rejected: "Rejected",
  cancelled: "Cancelled",
  completed: "Completed",
  preparation: "Preparation",
  in_progress: "In Progress",
};

export function formatBookingStatus(status: BookingStatus): string {
  return BOOKING_STATUS_LABELS[status] ?? formatStatus(status);
}

export const PAYMENT_STATUS_CLASSES: Record<PaymentStatus, string> = {
  pending: "border-brand-orange/40 bg-brand-orange/10 text-brand-terracotta",
  paid: "border-brand-forest/30 bg-brand-light/60 text-brand-forest",
  failed: "border-destructive/40 bg-destructive/10 text-destructive",
  cancelled: "border-brand-forest/20 bg-muted text-muted-foreground",
  refunded:
    "border-brand-terracotta/40 bg-brand-terracotta/10 text-brand-terracotta",
};

export const BOOKING_PAYMENT_STATUS_CLASSES: Record<
  "paid" | "unpaid",
  string
> = {
  paid: "border-brand-forest/30 bg-brand-light/60 text-brand-forest",
  unpaid: "border-brand-orange/40 bg-brand-orange/10 text-brand-terracotta",
};

export const APPLICATION_STATUS_CLASSES: Record<
  ManagerApplicationStatus,
  string
> = {
  pending: "border-brand-orange/40 bg-brand-orange/10 text-brand-terracotta",
  approved: "border-brand-forest/30 bg-brand-light/60 text-brand-forest",
  rejected: "border-destructive/40 bg-destructive/10 text-destructive",
};
