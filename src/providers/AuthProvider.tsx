"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authClient } from "@/lib/auth/client";
import { roleFromUser } from "@/lib/auth/session";
import type { SessionUser } from "@/types/auth";

type AuthContextValue = {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function toSessionUser(user: unknown): SessionUser | null {
  if (!user || typeof user !== "object") return null;
  const record = user as {
    id?: unknown;
    name?: unknown;
    email?: unknown;
    image?: unknown;
    emailVerified?: unknown;
  };

  if (typeof record.id !== "string") return null;

  return {
    id: record.id,
    name: typeof record.name === "string" ? record.name : "",
    email: typeof record.email === "string" ? record.email : "",
    image:
      typeof record.image === "string"
        ? record.image
        : record.image === null
          ? null
          : undefined,
    emailVerified: Boolean(record.emailVerified),
    role: roleFromUser(user),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isPending, error, refetch } = authClient.useSession();

  // Better Auth flips `isPending` on every session fetch — including the
  // background refetches it runs on window focus, connectivity changes and
  // cross-tab broadcasts — and only clears it when that request settles.
  // `isLoading` must describe the initial session load only, otherwise the
  // navbar swaps the Login/Register links for skeletons on every tab focus.
  const [sessionResolved, setSessionResolved] = useState(false);

  if (!isPending && !sessionResolved) {
    setSessionResolved(true);
  }

  const user = useMemo(
    () => (data ? toSessionUser(data.user) : null),
    [data]
  );

  const signOut = useCallback(async () => {
    const { error } = await authClient.signOut();
    await refetch();
    if (error) {
      throw new Error(error.message || "We couldn't sign you out.");
    }
  }, [refetch]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading: isPending && !sessionResolved,
      error: error ? (error.message ?? null) : null,
      signOut,
    }),
    [user, isPending, sessionResolved, error, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
