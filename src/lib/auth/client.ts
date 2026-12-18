import { createAuthClient } from "better-auth/react";

const baseURL =
  process.env.NEXT_PUBLIC_AUTH_URL || process.env.NEXT_PUBLIC_API_URL || undefined;

export const authClient = createAuthClient({ baseURL });
