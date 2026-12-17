export type Role = "admin" | "manager" | "customer";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  image?: string | null;
  createdAt: string;
};
