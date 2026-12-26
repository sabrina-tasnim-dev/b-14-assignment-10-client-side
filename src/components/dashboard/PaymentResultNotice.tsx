"use client";

import { useState } from "react";
import {
  CheckCircle2Icon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { cn } from "cn";

type NoticeKind = "success" | "error" | "info";

const NOTICES: Record<string, { kind: NoticeKind; message: string }> = {
  paid: {
    kind: "success",
    message: "Payment verified successfully. Your booking is now paid.",
  },
  "already-paid": {
    kind: "success",
    message: "This booking has already been paid.",
  },
  failed: {
    kind: "error",
    message: "The payment failed. No payment was recorded — you can try again.",
  },
  cancelled: {
    kind: "info",
    message: "Payment was cancelled. No charge was made.",
  },
  pending: {
    kind: "info",
    message: "Payment is being verified. It may take a moment to reflect.",
  },
  invalid: {
    kind: "error",
    message:
      "The payment response could not be verified. If you were charged, please contact support.",
  },
};

// Backend reported a result we do not recognise — never assume success and
// never start another attempt automatically.
const UNKNOWN_NOTICE: { kind: NoticeKind; message: string } = {
  kind: "info",
  message:
    "Your payment status is pending or could not be confirmed. No new payment attempt was created — it will update once the backend verifies it.",
};

type PaymentResultNoticeProps = {
  result?: string;
  bookingId?: string;
};

// Shows the outcome the backend confirmed after an SSLCommerz redirect.
// It only renders states the server actually reported — never assumed
// success.
export function PaymentResultNotice({
  result,
  bookingId,
}: PaymentResultNoticeProps) {
  const [visible, setVisible] = useState(true);

  const notice = result ? (NOTICES[result] ?? UNKNOWN_NOTICE) : undefined;

  if (!notice || !visible) return null;

  const Icon =
    notice.kind === "success"
      ? CheckCircle2Icon
      : notice.kind === "error"
        ? TriangleAlertIcon
        : InfoIcon;

  return (
    <div
      role={notice.kind === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm",
        notice.kind === "success" &&
          "border-brand-forest/30 bg-brand-light/40 text-brand-forest",
        notice.kind === "error" &&
          "border-destructive/30 bg-destructive/5 text-destructive",
        notice.kind === "info" &&
          "border-brand-orange/40 bg-brand-orange/10 text-brand-terracotta"
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p className="flex-1">
        {notice.message}
        {bookingId ? ` (Booking #${bookingId.slice(0, 8)})` : ""}
      </p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => setVisible(false)}
        className="shrink-0 rounded p-0.5 outline-none transition-opacity hover:opacity-70 focus-visible:ring-3 focus-visible:ring-brand-forest/40"
      >
        <XIcon aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
