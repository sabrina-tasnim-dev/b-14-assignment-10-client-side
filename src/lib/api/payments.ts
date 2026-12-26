import { apiFetch } from "@/lib/api";
import type { Payment } from "@/types";

export async function fetchPayments(): Promise<Payment[]> {
  const result = (await apiFetch("/api/payments")) as { data?: Payment[] };
  return result.data ?? [];
}

// The backend answers 409 when a booking has already been verified as paid.
export function isAlreadyPaidError(err: unknown): boolean {
  return err instanceof Error && (err as Error & { status?: number }).status === 409;
}

// Starts an SSLCommerz checkout session for one of the customer's own
// completed bookings. The server derives the amount from MongoDB.
export async function startPayment(bookingId: string): Promise<{
  gatewayUrl: string;
  transactionId: string;
}> {
  const result = (await apiFetch(
    `/api/payments/checkout/${encodeURIComponent(bookingId)}`,
    { method: "POST" }
  )) as {
    data?: { gatewayUrl?: string; transactionId?: string };
    message?: string;
  };

  if (!result.data?.gatewayUrl) {
    throw new Error(
      result.message ?? "Could not start the payment session."
    );
  }

  return {
    gatewayUrl: result.data.gatewayUrl,
    transactionId: result.data.transactionId ?? "",
  };
}
