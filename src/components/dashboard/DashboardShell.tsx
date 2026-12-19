"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRightIcon,
  HomeIcon,
  MenuIcon,
  UtensilsCrossedIcon,
  XIcon,
} from "lucide-react";
import { cn } from "cn";
import { UserMenu } from "@/components/layout/UserMenu";
import { siteConfig } from "@/config/site";
import { dashboardPathForRole, isRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";
import { Skeleton } from "@/components/ui/skeleton";
import type { Role } from "@/types/user";
import { DASHBOARD_NAV, ROLE_LABELS, type DashboardNavItem } from "./nav";

function roleFromPathname(pathname: string): Role | null {
  const segment = pathname.split("/")[2] ?? "";
  return isRole(segment) ? segment : null;
}

function isItemActive(pathname: string, item: DashboardNavItem, basePath: string) {
  if (item.href === basePath) return pathname === basePath;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function DashboardLoadingScreen() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading dashboard"
      className="min-h-screen bg-background"
    >
      <div className="flex min-h-screen">
        <div className="hidden w-64 flex-col gap-5 border-r border-brand-forest/15 bg-brand-cream p-4 lg:flex">
          <Skeleton className="h-9 w-32 rounded-lg" />
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-9 w-full rounded-lg" />
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-4 p-4 sm:p-6 lg:p-8">
          <Skeleton className="h-8 w-56 rounded-lg" />
          <Skeleton className="h-4 w-80 max-w-full rounded-lg" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function brandLinkClasses() {
  return "flex items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-brand-forest/40";
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={brandLinkClasses()}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex items-center justify-center rounded-lg bg-brand-forest text-brand-cream",
          compact ? "size-8" : "size-9"
        )}
      >
        <UtensilsCrossedIcon className={compact ? "size-4" : "size-5"} />
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight text-brand-charcoal">
        Cater<span className="text-brand-orange">Pro</span>
      </span>
    </Link>
  );
}

function navLinkClasses(active: boolean) {
  return cn(
    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-brand-forest/40",
    active
      ? "bg-brand-light/60 text-brand-forest"
      : "text-brand-charcoal/75 hover:bg-brand-light/40 hover:text-brand-forest"
  );
}

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  const role = roleFromPathname(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace(`/login?redirectTo=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!role) {
      router.replace(
        user.role ? dashboardPathForRole(user.role) : "/unauthorized"
      );
      return;
    }
    if (user.role !== role) {
      router.replace("/unauthorized");
    }
  }, [isLoading, user, role, pathname, router]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  if (isLoading || !user || !role || user.role !== role) {
    return <DashboardLoadingScreen />;
  }

  const navItems = DASHBOARD_NAV[role];
  const basePath = dashboardPathForRole(role);
  const activeItem =
    navItems.find((item) => isItemActive(pathname, item, basePath)) ??
    navItems[0];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-brand-forest/15 bg-brand-cream lg:flex">
          <div className="flex h-16 items-center border-b border-brand-forest/15 px-4">
            <BrandMark />
          </div>
          <nav
            aria-label={`${ROLE_LABELS[role]} dashboard`}
            className="flex-1 overflow-y-auto px-3 py-4"
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                const active = isItemActive(pathname, item, basePath);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={navLinkClasses(active)}
                    >
                      <item.icon aria-hidden="true" className="size-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="border-t border-brand-forest/15 px-3 py-3">
            <Link href="/" className={navLinkClasses(false)}>
              <HomeIcon aria-hidden="true" className="size-4" />
              Back to site
            </Link>
          </div>
        </aside>

        <div className="flex w-full min-w-0 flex-col lg:pl-64">
          <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-brand-forest/15 bg-brand-cream/95 px-4 backdrop-blur lg:hidden">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="dashboard-mobile-nav"
                onClick={() => setMobileOpen((open) => !open)}
                className="flex size-9 items-center justify-center rounded-lg text-brand-charcoal outline-none transition-colors hover:bg-brand-light/50 focus-visible:ring-3 focus-visible:ring-brand-forest/40"
              >
                {mobileOpen ? (
                  <XIcon aria-hidden="true" className="size-5" />
                ) : (
                  <MenuIcon aria-hidden="true" className="size-5" />
                )}
              </button>
              <BrandMark compact />
            </div>
            <UserMenu user={user} />
          </header>

          {mobileOpen && (
            <nav
              id="dashboard-mobile-nav"
              aria-label={`${ROLE_LABELS[role]} dashboard`}
              className="sticky top-16 z-40 border-b border-brand-forest/15 bg-brand-cream px-3 py-3 lg:hidden"
            >
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const active = isItemActive(pathname, item, basePath);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={navLinkClasses(active)}
                      >
                        <item.icon aria-hidden="true" className="size-4" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={cn(navLinkClasses(false), "mt-2 border-t border-brand-forest/15 pt-3")}
              >
                <HomeIcon aria-hidden="true" className="size-4" />
                Back to site
              </Link>
            </nav>
          )}

          <header className="sticky top-0 z-30 hidden h-16 items-center justify-between gap-4 border-b border-brand-forest/15 bg-brand-cream/95 px-6 backdrop-blur lg:flex">
            <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
              <span className="truncate">{ROLE_LABELS[role]} dashboard</span>
              <ArrowRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate font-medium text-brand-charcoal">
                {activeItem.label}
              </span>
            </div>
            <UserMenu user={user} />
          </header>

          <main
            id="content"
            className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
