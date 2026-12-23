"use client";

import { useCallback, useEffect, useState } from "react";
import { CreditCardIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Payment } from "@/types";
import { fetchPayments } from "@/lib/api/payments";
import { DataPanel } from "./DataPanel";
import { PAYMENT_STATUS_CLASSES, formatDate, formatStatus } from "./format";

export type PaymentsScope = "customer" | "manager" | "admin";

const COPY: Record<
  PaymentsScope,
  { title: string; emptyTitle: string; emptyDescription: string }
> = {
  customer: {
    title: "Payments",
    emptyTitle: "No payments yet",
    emptyDescription:
      "Payments for your completed bookings will appear here.",
  },
  manager: {
    title: "Payments",
    emptyTitle: "No payments yet",
    emptyDescription: "Payments related to your bookings will appear here.",
  },
  admin: {
    title: "Transactions",
    emptyTitle: "No transactions yet",
    emptyDescription:
      "All payment transactions across the platform will appear here.",
  },
};

type PaymentsPanelProps = {
  scope: PaymentsScope;
  payments?: Payment[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

export function PaymentsPanel({
  scope,
  payments,
  loading: externalLoading,
  error: externalError,
  onRetry,
}: PaymentsPanelProps) {
  const [fetchedPayments, setFetchedPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    if (payments !== undefined) return;

    let active = true;

    fetchPayments()
      .then((list) => {
        if (active) {
          setFetchedPayments(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load payments"
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [payments, reloadKey]);

  const copy = COPY[scope];

  const displayedPayments = payments ?? fetchedPayments;
  const displayedLoading =
    externalLoading ?? (payments === undefined ? loading : false);
  const displayedError =
    externalError ?? (payments === undefined ? error : null);
  const handleRetry = onRetry ?? (payments === undefined ? refetch : undefined);

  return (
    <DataPanel
      title={copy.title}
      loading={displayedLoading}
      loadingLabel="Loading payments"
      error={displayedError}
      onRetry={handleRetry}
      isEmpty={displayedPayments.length === 0}
      emptyIcon={CreditCardIcon}
      emptyTitle={copy.emptyTitle}
      emptyDescription={copy.emptyDescription}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Booking</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayedPayments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell className="font-medium text-brand-charcoal">
                {formatDate(payment.createdAt)}
              </TableCell>
              <TableCell>#{payment.bookingId}</TableCell>
              <TableCell className="text-right">{payment.amount}</TableCell>
              <TableCell className="capitalize">{payment.method}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={PAYMENT_STATUS_CLASSES[payment.status]}
                >
                  {formatStatus(payment.status)}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataPanel>
  );
}
