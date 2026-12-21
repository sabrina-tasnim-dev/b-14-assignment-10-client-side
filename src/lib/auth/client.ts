
import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const baseURL =
  process.env.NEXT_PUBLIC_AUTH_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  undefined;

export const authClient = createAuthClient({
  baseURL,
  plugins: [jwtClient()],
});
