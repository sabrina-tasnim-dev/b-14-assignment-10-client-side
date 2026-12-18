import type { Role } from "@/types/user";

const ROLE_DASHBOARD_PATHS: Record<Role, string> = {
  admin: "/dashboard/admin",
  manager: "/dashboard/manager",
  customer: "/dashboard/customer",
};

export function isRole(value: unknown): value is Role {
  return value === "admin" || value === "manager" || value === "customer";
}

export function dashboardPathForRole(role: Role): string {
  return ROLE_DASHBOARD_PATHS[role];
}

export function roleFromUser(user: unknown): Role | null {
  if (!user || typeof user !== "object") return null;
  const role = (user as { role?: unknown }).role;
  return isRole(role) ? role : null;
}

export function resolvePostAuthPath(
  redirectTo: string | null | undefined,
  role: Role | null
): string {
  if (redirectTo && redirectTo.startsWith("/") && !redirectTo.startsWith("//")) {
    return redirectTo;
  }
  if (role) {
    return dashboardPathForRole(role);
  }
  return "/";
}
