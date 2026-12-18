import type { Role, User } from "./user";

export type AuthSession = {
  user: User;
  expiresAt: string;
};

export type AuthState = {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
};

export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type AuthFormErrors<T> = Partial<Record<keyof T, string>>;

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  emailVerified: boolean;
  role: Role | null;
};
