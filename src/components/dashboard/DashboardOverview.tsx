
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  LayoutDashboardIcon,
  Package,
  Users,
  Wallet,
} from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiFetch } from "@/lib/api";
import { dashboardPathForRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";
import { DASHBOARD_NAV, ROLE_LABELS } from "./nav";
import { DashboardAnalytics } from "./DashboardAnalytics";

type DashboardData = {
  role: string;
  stats: Record<string, number>;
  recentBookings: {
    id: string;
    packageName: string;
    eventDate: string | null;
    guestCount: number;
    status: string;
    paymentStatus: string;
    totalPrice: number;
    createdAt: string | null;
  }[];
  totalPaidTransactions: number;
};

const formatMoney = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (value: string | null) => {
  if (!value) return "Not scheduled";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusClass = (status: string) => {
  switch (status) {
    case "completed":
    case "confirmed":
    case "paid":
      return "bg-green-100 text-green-800";
    case "pending":
    case "preparation":
    case "in_progress":
      return "bg-amber-100 text-amber-800";
    case "rejected":
    case "cancelled":
    case "unpaid":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export function DashboardOverview() {
  const { user } = useAuth();
  const role = user?.role;

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!role) return;

    let active = true;

    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiFetch("/api/dashboard/overview");

        if (active) {
          setData(result.data as DashboardData);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load dashboard information."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, [role, retryCount]);

  if (!user || !role) return null;

  const basePath = dashboardPathForRole(role);
  const quickLinks = DASHBOARD_NAV[role].filter(
    (item) => item.href !== basePath
  );
  const firstName = (user.name || user.email).split(/\s+/)[0] || "there";

  const stats = data?.stats;

  const cards =
    role === "customer"
      ? [
          { label: "Total Bookings", value: stats?.totalBookings, icon: CalendarDays },
          { label: "Pending Requests", value: stats?.pendingBookings, icon: Clock3 },
          { label: "Confirmed Bookings", value: stats?.confirmedBookings, icon: CheckCircle2 },
          { label: "Completed Events", value: stats?.completedEvents, icon: Package },
          { label: "Total Amount Paid", value: formatMoney(stats?.totalAmountPaid ?? 0), icon: Wallet },
        ]
      : role === "manager"
  ? [
      { label: "Catering Packages", value: stats?.totalPackages, icon: Package },
      { label: "Booking Requests", value: stats?.totalBookingRequests, icon: CalendarDays },
      { label: "Confirmed Bookings", value: stats?.confirmedBookings, icon: CheckCircle2 },
      { label: "Completed Events", value: stats?.completedEvents, icon: CheckCircle2 },
      { label: "Total Revenue", value: formatMoney(stats?.totalRevenue ?? 0), icon: Wallet },
      { label: "Successful Transactions", value: data?.totalPaidTransactions ?? 0, icon: CreditCard },
      { label: "Awaiting Payment", value: stats?.completedEventsAwaitingPayment, icon: CreditCard },
    ]
        : [
            { label: "Registered Customers", value: stats?.totalCustomers, icon: Users },
            { label: "Catering Managers", value: stats?.totalManagers, icon: Users },
            { label: "Catering Packages", value: stats?.totalPackages, icon: Package },
            { label: "Total Bookings", value: stats?.totalBookings, icon: CalendarDays },
            { label: "Completed Events", value: stats?.totalCompletedEvents, icon: CheckCircle2 },
            { label: "Revenue Received", value: formatMoney(stats?.totalRevenueReceived ?? 0), icon: Wallet },
          ];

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

      <section className="space-y-4" aria-labelledby="insights-heading">
        <div>
          <h2
            id="insights-heading"
            className="font-heading text-lg font-semibold text-brand-charcoal"
          >
            Dashboard insights
          </h2>
          <p className="text-sm text-muted-foreground">
            Your account statistics and recent catering activity.

          </p>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-xl border bg-muted/40"
              />
            ))}
          </div>
        ) : error ? (
          <Card>
            <CardContent className="space-y-3 py-6">
              <p className="text-sm text-red-600">{error}</p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="rounded-lg bg-brand-forest px-4 py-2 text-sm font-medium text-white"
              >
                Try again
              </button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => {
                const Icon = card.icon;

                return (
                  <Card key={card.label} className="rounded-xl">
                    <CardContent className="flex items-center gap-4 p-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-light/50 text-brand-forest">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">
                          {card.label}
                        </p>
                        <p className="mt-1 break-words text-xl font-semibold text-brand-charcoal">
                          {card.value ?? 0}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="rounded-xl">
              <CardHeader>
                <CardTitle className="text-brand-charcoal">
                  Recent bookings
                </CardTitle>
                <CardDescription>
                  Your five latest booking activities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!data?.recentBookings?.length ? (
                  <EmptyState
                    icon={LayoutDashboardIcon}
                    title="No bookings yet"
                    description="Your recent booking activity will appear here."
                  />
                ) : (
                  <div className="space-y-3">
                    {data.recentBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex flex-col gap-3 rounded-lg border border-brand-forest/10 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-brand-charcoal">
                            {booking.packageName}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Event: {formatDate(booking.eventDate)} ·{" "}
                            {booking.guestCount} guests
                          </p>
                          <p className="mt-1 text-sm font-medium">
                            {formatMoney(booking.totalPrice)}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusClass(booking.status)}`}
                          >
                            {booking.status.replaceAll("_", " ")}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusClass(booking.paymentStatus)}`}
                          >
                            {booking.paymentStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </section>
      {(role === "admin" || role === "manager") && (
  <DashboardAnalytics role={role} />
)}
    </div>
  );
}
