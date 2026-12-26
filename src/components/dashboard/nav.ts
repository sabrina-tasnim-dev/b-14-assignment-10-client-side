import type { ComponentType, SVGProps } from "react";
import {
  CalendarDaysIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  PackageIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  TagsIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import type { Role } from "@/types/user";

export type DashboardNavItem = {
  label: string;
  href: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrator",
  manager: "Catering Manager",
  customer: "Customer",
};

const CUSTOMER_NAV: DashboardNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard/customer",
    description: "A summary of your catering activity.",
    icon: LayoutDashboardIcon,
  },
  {
    label: "My Packages",
    href: "/dashboard/customer/packages",
    description: "Browse published catering packages and view their details.",
    icon: PackageIcon,
  },
  {
    label: "My Bookings",
    href: "/dashboard/customer/bookings",
    description: "Track and review your booking requests.",
    icon: ClipboardListIcon,
  },
  {
    label: "Payments",
    href: "/dashboard/customer/payments",
    description: "Payment history for your completed bookings.",
    icon: CreditCardIcon,
  },
  {
    label: "Profile",
    href: "/dashboard/customer/profile",
    description: "Manage your personal account details.",
    icon: UserIcon,
  },
];

const MANAGER_NAV: DashboardNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard/manager",
    description: "A summary of your catering operations.",
    icon: LayoutDashboardIcon,
  },
  {
    label: "My Packages",
    href: "/dashboard/manager/packages",
    description: "Manage the packages assigned to you.",
    icon: PackageIcon,
  },
  {
    label: "Bookings",
    href: "/dashboard/manager/bookings",
    description: "Review and respond to booking requests.",
    icon: ClipboardListIcon,
  },
  {
    label: "Events",
    href: "/dashboard/manager/events",
    description: "Upcoming and recent catering events.",
    icon: CalendarDaysIcon,
  },
  {
    label: "Payments",
    href: "/dashboard/manager/payments",
    description: "Payments related to your bookings.",
    icon: CreditCardIcon,
  },
  {
    label: "Profile",
    href: "/dashboard/manager/profile",
    description: "Manage your account details.",
    icon: UserIcon,
  },
];

const ADMIN_NAV: DashboardNavItem[] = [
  {
    label: "Overview",
    href: "/dashboard/admin",
    description: "Platform-wide activity at a glance.",
    icon: LayoutDashboardIcon,
  },
  {
    label: "All Bookings",
    href: "/dashboard/admin/bookings",
    description: "Every booking across the platform.",
    icon: ClipboardListIcon,
  },
  {
    label: "Categories",
    href: "/dashboard/admin/categories",
    description: "Organize package categories.",
    icon: TagsIcon,
  },
  {
    label: "Customers",
    href: "/dashboard/admin/customers",
    description: "All registered customer accounts.",
    icon: UsersIcon,
  },
  {
    label: "Managers",
    href: "/dashboard/admin/managers",
    description: "Catering manager accounts and access.",
    icon: ShieldCheckIcon,
  },
  {
    label: "Applications",
    href: "/dashboard/admin/manager-applications",
    description: "Manager access applications for review.",
    icon: ClipboardCheckIcon,
  },
  {
    label: "Packages",
    href: "/dashboard/admin/packages",
    description: "All catering packages on the platform.",
    icon: PackageIcon,
  },
  {
    label: "Transactions",
    href: "/dashboard/admin/transactions",
    description: "Payment transactions and records.",
    icon: ReceiptIcon,
  },
  {
    label: "Profile",
    href: "/dashboard/admin/profile",
    description: "Manage your administrator account.",
    icon: UserIcon,
  },
];

export const DASHBOARD_NAV: Record<Role, DashboardNavItem[]> = {
  customer: CUSTOMER_NAV,
  manager: MANAGER_NAV,
  admin: ADMIN_NAV,
};
