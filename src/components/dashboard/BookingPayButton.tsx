"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Toast, type ToastState } from "@/components/shared/Toast";
import { isAlreadyPaidError, startPayment } from "@/lib/api/payments";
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
  const inFlightRef = useRef(false);
  const [toast, setToast] = useState<ToastState>(null);

  const dismissToast = useCallback(() => setToast(null), []);

  // Read as a plain string: the backend may report statuses the local
  // type does not enumerate (e.g. pending verification).
  const paymentStatus = booking.paymentStatus as string | undefined;
  const wrapperClass =
    align === "end"
      ? "flex flex-wrap items-center justify-end gap-1.5"
      : "flex flex-wrap items-center gap-2";

  if (paymentStatus === "paid") {
    return (
      <div className={wrapperClass}>
        <Button size={size} variant="outline" disabled aria-disabled="true">
          Paid
        </Button>
      </div>
    );
  }

  if (paymentStatus !== undefined && paymentStatus !== "unpaid") {
    return (
      <div className={wrapperClass}>
        <Button
          size={size}
          variant="outline"
          disabled
          aria-disabled="true"
          title="The backend has not confirmed this payment yet. No new payment attempt was created."
        >
          Payment pending
        </Button>
      </div>
    );
  }

  if (!canPayForBooking(booking)) return null;

  async function handlePay() {
    if (inFlightRef.current) return;

    inFlightRef.current = true;
    setRedirecting(true);

    try {
      const { gatewayUrl } = await startPayment(booking.id);
      window.location.assign(gatewayUrl);
    } catch (err) {
      // 409 means the backend already recorded this booking as paid.
      setToast({
        kind: "error",
        message: isAlreadyPaidError(err)
          ? "You have already paid for this booking."
          : err instanceof Error && err.message
            ? err.message
            : "Could not start the payment. Please try again.",
      });
      // The previous attempt did not go through — allow an explicit retry.
      inFlightRef.current = false;
      setRedirecting(false);
    }
  }

  return (
    <>
      <div className={wrapperClass}>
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
