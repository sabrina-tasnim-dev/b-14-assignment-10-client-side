import { apiFetch } from "@/lib/api";
import type { Booking, BookingStatus } from "@/types";

export const MANAGER_STATUS_TRANSITIONS: Record<
  BookingStatus,
  readonly BookingStatus[]
> = {
  pending: ["confirmed", "rejected"],
  confirmed: ["preparation"],
  preparation: ["in_progress"],
  in_progress: ["completed"],
  rejected: [],
  cancelled: [],
  completed: [],
};

export function managerNextStatuses(
  status: BookingStatus
): readonly BookingStatus[] {
  return MANAGER_STATUS_TRANSITIONS[status] ?? [];
}

export async function fetchBookings(): Promise<Booking[]> {
  const result = (await apiFetch("/api/bookings")) as { data?: Booking[] };
  return result.data ?? [];
}

export async function fetchBooking(id: string): Promise<Booking> {
  const result = (await apiFetch(
    `/api/bookings/${encodeURIComponent(id)}`
  )) as { data?: Booking };

  if (!result.data) {
    throw new Error("Booking not found");
  }

  return result.data;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus
): Promise<{ booking: Booking; message: string }> {
  const result = (await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  })) as { data?: Booking; message?: string };

  if (!result.data) {
    throw new Error("The booking status could not be updated.");
  }

  return {
    booking: result.data,
    message: result.message ?? "Booking updated successfully",
  };
}
