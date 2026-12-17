import type { User } from "./user";

export type Review = {
  id: string;
  bookingId?: string;
  packageId: string;
  customerId: string;
  customer?: User;
  rating: number;
  comment?: string;
  createdAt: string;
};
