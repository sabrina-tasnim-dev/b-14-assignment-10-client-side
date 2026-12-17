import type { ReactNode } from "react";
import { PublicShell } from "@/components/layout/PublicShell";

export default function BookingLayout({ children }: { children: ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
