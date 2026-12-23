export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "cancelled"
  | "refunded";

export type Payment = {
  id: string;
  bookingId: string;
  transactionId?: string;
  amount: number;
  status: PaymentStatus;
  method: string;
  createdAt: string;
  paidAt?: string;
};

export type Transaction = Payment;
