import type { User } from "./user";

export type AuthSession = {
  user: User;
  expiresAt: string;
};

export type AuthState = {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
};
