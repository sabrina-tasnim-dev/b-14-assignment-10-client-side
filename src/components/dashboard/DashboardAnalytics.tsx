
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type AnalyticsData = {
  platformStats: {
    totalCustomers: number;
    totalManagers: number;
    totalPackages: number;
    totalBookings: number;
    totalCompletedBookings: number;
    totalPaidTransactions: number;
    totalRevenue: number;
  } | null;
  managerWiseTotalBookings: {
    managerId: string;
    managerName: string;
    totalBookings: number;
  }[];
  monthlyRevenue: {
    month: string;
    revenue: number;
    transactions: number;
  }[];
  bookingStatusDistribution: {
    status: string;
    count: number;
  }[];
  popularPackages: {
    packageId: string;
    packageName: string;
    totalBookings: number;
  }[];
  completedBookingsAwaitingPayment: number;
  totalRevenue: number;
};

const money = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount || 0);

function AnalyticsList({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-xl">
      <CardHeader>
        <CardTitle className="text-brand-charcoal">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function BarRow({
  label,
  value,
  max,
  suffix = "",
}: {
  label: string;
  value: number;
  max: number;
  suffix?: string;
}) {
  const width = max > 0 ? Math.max((value / max) * 100, 2) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="truncate font-medium text-brand-charcoal">
          {label}
        </span>
        <span className="shrink-0 text-muted-foreground">
          {value.toLocaleString()} {suffix}
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-brand-light/30">
        <div
          className="h-full rounded-full bg-brand-forest transition-all"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export function DashboardAnalytics({ role }: { role: string }) {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (role !== "admin" && role !== "manager") return;

    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await apiFetch("/api/dashboard/analytics");

        if (active) {
          setData(result.data as AnalyticsData);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load analytics."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [role]);

  if (role === "customer") return null;

  if (loading) {
    return (
      <section className="space-y-4">
        <h2 className="font-heading text-lg font-semibold text-brand-charcoal">
          Analytics
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-44 animate-pulse rounded-xl border bg-muted/40"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error || !data) {
    return (
      <Card>
        <CardContent className="py-5">
          <p className="text-sm text-red-600">
            {error || "Analytics data is unavailable."}
          </p>
        </CardContent>
      </Card>
    );
  }

  const maxRevenue = Math.max(
    ...data.monthlyRevenue.map((item) => item.revenue),
    0
  );

  const maxStatus = Math.max(
    ...data.bookingStatusDistribution.map((item) => item.count),
    0
  );

  const maxPopular = Math.max(
    ...data.popularPackages.map((item) => item.totalBookings),
    0
  );

  return (
    <section className="space-y-4" aria-labelledby="analytics-heading">
      <div>
        <h2
          id="analytics-heading"
          className="font-heading text-lg font-semibold text-brand-charcoal"
        >
          Analytics & Reports
        </h2>
        <p className="text-sm text-muted-foreground">
          {role === "admin"
            ? "Platform-wide catering performance and business statistics."
            : "Your catering business performance and booking statistics."}
        </p>
      </div>

      {role === "admin" && data.platformStats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Total Customers", data.platformStats.totalCustomers],
            ["Total Managers", data.platformStats.totalManagers],
            ["Total Packages", data.platformStats.totalPackages],
            ["Total Bookings", data.platformStats.totalBookings],
            ["Completed Bookings", data.platformStats.totalCompletedBookings],
            ["Paid Transactions", data.platformStats.totalPaidTransactions],
            ["Total Revenue", money(data.platformStats.totalRevenue)],
          ].map(([label, value]) => (
            <Card key={String(label)} className="rounded-xl">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-2 text-xl font-semibold text-brand-charcoal">
                  {value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="rounded-xl">
        <CardContent className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-muted-foreground">
              Completed Bookings Awaiting Payment
            </p>
            <p className="mt-1 text-2xl font-semibold text-brand-charcoal">
              {data.completedBookingsAwaitingPayment}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Completed events with unpaid payments
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <AnalyticsList
          title="Monthly Revenue"
          description="Revenue from validated successful payments."
        >
          {data.monthlyRevenue.length ? (
            <div className="space-y-5">
              {data.monthlyRevenue.map((item) => (
                <div key={item.month} className="space-y-1">
                  <BarRow
                    label={item.month}
                    value={item.revenue}
                    max={maxRevenue}
                  />
                  <p className="text-xs text-muted-foreground">
                    {money(item.revenue)} · {item.transactions} transactions
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No successful payment records yet.
            </p>
          )}
        </AnalyticsList>

        <AnalyticsList
          title="Booking Status Distribution"
          description="Bookings grouped by their current status."
        >
          {data.bookingStatusDistribution.length ? (
            <div className="space-y-5">
              {data.bookingStatusDistribution.map((item) => (
                <BarRow
                  key={item.status}
                  label={item.status.replaceAll("_", " ")}
                  value={item.count}
                  max={maxStatus}
                  suffix="bookings"
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No booking records yet.
            </p>
          )}
        </AnalyticsList>

        <AnalyticsList
          title="Most Popular Packages"
          description="Packages ranked by total booking requests."
        >
          {data.popularPackages.length ? (
            <div className="space-y-5">
              {data.popularPackages.slice(0, 5).map((item) => (
                <BarRow
                  key={item.packageId}
                  label={item.packageName}
                  value={item.totalBookings}
                  max={maxPopular}
                  suffix="bookings"
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No package bookings yet.
            </p>
          )}
        </AnalyticsList>

        <AnalyticsList
          title="Manager-wise Total Bookings"
          description={
            role === "admin"
              ? "Booking totals across all catering managers."
              : "Your total package bookings."
          }
        >
          {data.managerWiseTotalBookings.length ? (
            <div className="space-y-5">
              {data.managerWiseTotalBookings.map((item) => (
                <div
                  key={item.managerId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-brand-forest/10 p-3"
                >
                  <span className="truncate text-sm font-medium text-brand-charcoal">
                    {role === "admin" ? item.managerName : "Your bookings"}
                  </span>
                  <span className="shrink-0 font-semibold text-brand-forest">
                    {item.totalBookings}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No manager booking records yet.
            </p>
          )}
        </AnalyticsList>
      </div>
    </section>
  );
}
