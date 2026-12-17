export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type Payment = {
  id: string;
  bookingId: string;
  amount: number;
  status: PaymentStatus;
  method: string;
  createdAt: string;
  paidAt?: string;
};

export type Transaction = Payment;
