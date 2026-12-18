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
  payments = [],
  loading = false,
  error = null,
  onRetry,
}: PaymentsPanelProps) {
  const copy = COPY[scope];

  return (
    <DataPanel
      title={copy.title}
      loading={loading}
      loadingLabel="Loading payments"
      error={error}
      onRetry={onRetry}
      isEmpty={payments.length === 0}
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
          {payments.map((payment) => (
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
