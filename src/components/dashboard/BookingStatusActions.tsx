"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Toast, type ToastState } from "@/components/shared/Toast";
import { managerNextStatuses, updateBookingStatus } from "@/lib/api/bookings";
import type { Booking, BookingStatus } from "@/types";
import { formatBookingStatus } from "./format";

const ACTION_LABELS: Partial<Record<BookingStatus, string>> = {
  confirmed: "Accept",
  rejected: "Reject",
  preparation: "Start preparation",
  in_progress: "Start service",
  completed: "Mark completed",
};

const CONFIRM_TITLES: Partial<Record<BookingStatus, string>> = {
  confirmed: "Accept booking?",
  rejected: "Reject booking?",
  preparation: "Start preparation?",
  in_progress: "Start service?",
  completed: "Mark as completed?",
};

type BookingStatusActionsProps = {
  booking: Booking;
  size?: "xs" | "sm";
  align?: "start" | "end";
  onUpdated?: (booking: Booking) => void;
};

export function BookingStatusActions({
  booking,
  size = "xs",
  align = "end",
  onUpdated,
}: BookingStatusActionsProps) {
  const [target, setTarget] = useState<BookingStatus | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const options = managerNextStatuses(booking.status);
  const dismissToast = useCallback(() => setToast(null), []);

  if (options.length === 0) return null;

  const actionLabel = target ? (ACTION_LABELS[target] ?? formatBookingStatus(target)) : "";
  const isReject = target === "rejected";

  function openDialog(next: BookingStatus) {
    setActionError(null);
    setTarget(next);
  }

  function closeDialog() {
    if (submitting) return;
    setTarget(null);
    setActionError(null);
  }

  async function confirmAction() {
    if (!target || submitting) return;

    setSubmitting(true);
    setActionError(null);

    try {
      const { booking: updated, message } = await updateBookingStatus(
        booking.id,
        target
      );

      setToast({ kind: "success", message });
      setTarget(null);
      onUpdated?.(updated);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Failed to update the booking status."
      );
    } finally {
      setSubmitting(false);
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
        {options.map((next) => (
          <Button
            key={next}
            size={size}
            variant={next === "rejected" ? "destructive" : "default"}
            disabled={submitting}
            onClick={() => openDialog(next)}
          >
            {ACTION_LABELS[next] ?? formatBookingStatus(next)}
          </Button>
        ))}
      </div>

      <Dialog
        open={target !== null}
        onOpenChange={(open) => {
          if (!open) closeDialog();
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {target ? CONFIRM_TITLES[target] ?? `${actionLabel} booking?` : ""}
            </DialogTitle>
            <DialogDescription>
              Booking #{booking.id.slice(-6)} will move from{" "}
              {formatBookingStatus(booking.status)} to{" "}
              {target ? formatBookingStatus(target) : ""}.
              {isReject
                ? " The customer will no longer be able to proceed with this request."
                : ""}
            </DialogDescription>
          </DialogHeader>

          {actionError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {actionError}
            </p>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={closeDialog}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              variant={isReject ? "destructive" : "default"}
              onClick={confirmAction}
              disabled={submitting}
            >
              {submitting ? "Updating…" : actionLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
