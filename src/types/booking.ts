import type { Package } from "./package";
import type { User } from "./user";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "completed"
  | "preparation"
  | "in_progress";

export type Booking = {
  id: string;
  packageId: string;
  package?: Package;
  customerId: string;
  customer?: User;
  eventDate: string;
  location: string;
  guestCount: number;
  specialRequirements?: string;
  status: BookingStatus;
  paymentStatus?: "unpaid" | "paid";
  totalPrice?: number;
  createdAt: string;
  updatedAt?: string;
};
