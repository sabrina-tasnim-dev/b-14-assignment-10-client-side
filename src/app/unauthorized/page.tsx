"use client";

import Link from "next/link";
import { HomeIcon, LayoutDashboardIcon, ShieldAlertIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { dashboardPathForRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";

export default function UnauthorizedPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const dashboardHref =
    isAuthenticated && user?.role ? dashboardPathForRole(user.role) : null;

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-brand-cream px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl bg-white px-6 py-10 text-center ring-1 ring-brand-forest/10 sm:px-10">
        <span
          aria-hidden="true"
          className="mx-auto flex size-14 items-center justify-center rounded-xl bg-brand-light text-brand-forest"
        >
          <ShieldAlertIcon className="size-7" />
        </span>

        <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
          Access denied
        </p>
        <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl">
          You don&apos;t have permission
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brand-forest sm:text-base">
          This page is only available to a different role, so your account
          cannot open it. Nothing was changed — you can return to the home
          page, or go back to the dashboard that matches your account.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className={`${buttonVariants({ size: "lg" })} w-full gap-2 sm:w-auto`}
          >
            <HomeIcon aria-hidden="true" className="size-4" />
            Back to home
          </Link>
          {dashboardHref && (
            <Link
              href={dashboardHref}
              className={`${buttonVariants({
                variant: "outline",
                size: "lg",
              })} w-full gap-2 border-brand-forest/25 text-brand-forest hover:bg-brand-light/40 hover:text-brand-forest sm:w-auto`}
            >
              <LayoutDashboardIcon aria-hidden="true" className="size-4" />
              Go to my dashboard
            </Link>
          )}
        </div>

        {!isLoading && !dashboardHref && (
          <p className="mt-5 text-sm text-brand-forest/80">
            <Link
              href="/login"
              className="font-semibold text-brand-orange underline-offset-4 hover:underline"
            >
              Sign in
            </Link>{" "}
            with an authorized account to reach your dashboard.
          </p>
        )}
      </div>
    </section>
  );
}
