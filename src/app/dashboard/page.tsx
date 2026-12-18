"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircleIcon } from "lucide-react";
import { dashboardPathForRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace(`/login?redirectTo=${encodeURIComponent("/dashboard")}`);
      return;
    }

    if (user?.role) {
      router.replace(dashboardPathForRole(user.role));
      return;
    }

    router.replace("/unauthorized");
  }, [isLoading, isAuthenticated, user, router]);

  return (
    <div
      aria-busy="true"
      aria-label="Loading dashboard"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center"
    >
      <LoaderCircleIcon
        aria-hidden="true"
        className="size-8 animate-spin text-brand-forest"
      />
      <p className="text-sm text-brand-forest">
        Taking you to your dashboard…
      </p>
    </div>
  );
}
