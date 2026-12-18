"use client";

import Link from "next/link";
import { ArrowRightIcon, LayoutDashboardIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { dashboardPathForRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";
import { DASHBOARD_NAV, ROLE_LABELS } from "./nav";

export function DashboardOverview() {
  const { user } = useAuth();
  const role = user?.role;

  if (!user || !role) return null;

  const basePath = dashboardPathForRole(role);
  const quickLinks = DASHBOARD_NAV[role].filter(
    (item) => item.href !== basePath
  );
  const firstName = (user.name || user.email).split(/\s+/)[0] || "there";

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-orange uppercase">
          {ROLE_LABELS[role]} dashboard
        </p>
        <h1 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl">
          Welcome back, {firstName}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Jump into a section below to manage your catering activity with
          CaterPro.
        </p>
      </header>

      <section aria-labelledby="quick-links-heading">
        <h2
          id="quick-links-heading"
          className="font-heading text-base font-semibold text-brand-charcoal"
        >
          Quick links
        </h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full items-start gap-3 rounded-xl border border-brand-forest/15 bg-white p-4 outline-none transition-colors hover:border-brand-forest/30 hover:bg-brand-cream focus-visible:ring-3 focus-visible:ring-brand-forest/40"
              >
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-light/50 text-brand-forest"
                >
                  <item.icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-sm font-semibold text-brand-charcoal">
                    {item.label}
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {item.description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Card className="rounded-xl ring-brand-forest/10">
        <CardHeader>
          <CardTitle className="text-brand-charcoal">
            Dashboard insights
          </CardTitle>
          <CardDescription>
            Summary statistics and recent activity for your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={LayoutDashboardIcon}
            title="No insights to show yet"
            description="Statistics, recent activity and summary cards will appear here once the dashboard is connected to the CaterPro backend API."
          />
        </CardContent>
      </Card>
    </div>
  );
}
