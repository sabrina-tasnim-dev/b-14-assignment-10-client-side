"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Toast, type ToastState } from "@/components/shared/Toast";
import { startPayment } from "@/lib/api/payments";
import type { Booking } from "@/types";

// Payment is only offered for the customer's own completed bookings that
// have not been verified as paid yet.
export function canPayForBooking(booking: Booking): boolean {
  return (
    booking.status === "completed" &&
    booking.paymentStatus !== "paid" &&
    typeof booking.totalPrice === "number" &&
    booking.totalPrice > 0
  );
}

type BookingPayButtonProps = {
  booking: Booking;
  size?: "xs" | "sm";
  align?: "start" | "end";
};

export function BookingPayButton({
  booking,
  size = "xs",
  align = "end",
}: BookingPayButtonProps) {
  const [redirecting, setRedirecting] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const dismissToast = useCallback(() => setToast(null), []);

  if (!canPayForBooking(booking)) return null;

  async function handlePay() {
    if (redirecting) return;

    setRedirecting(true);

    try {
      const { gatewayUrl } = await startPayment(booking.id);
      window.location.assign(gatewayUrl);
    } catch (err) {
      setToast({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : "Could not start the payment. Please try again.",
      });
      setRedirecting(false);
    }
  }

  return (
    <>
      <div
        className={
          align === "end"
            ? "flex flex-wrap items-center justify-end gap-1.5"
            : "flex flex-wrap items-center gap-2"
        }
      >
        <Button
          size={size}
          variant="default"
          disabled={redirecting}
          onClick={handlePay}
        >
          {redirecting ? "Redirecting…" : "Pay now"}
        </Button>
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
