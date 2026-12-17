import type { ReactNode } from "react";
import { PublicShell } from "@/components/layout/PublicShell";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
