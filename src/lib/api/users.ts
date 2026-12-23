import { apiFetch } from "@/lib/api";
import type { User } from "@/types/user";

export type UserListRole = Extract<User["role"], "customer" | "manager">;

/**
 * Expected backend contract (pending implementation):
 * GET /api/users?role=customer | manager
 * Authorization: Bearer <token>
 * 200 -> { data: User[] }
 * User = { id, name, email, role, image?, createdAt }
 */
export async function fetchUsersByRole(role: UserListRole): Promise<User[]> {
  const query = `role=${encodeURIComponent(role)}`;
  const result = (await apiFetch(`/api/users?${query}`)) as {
    data?: User[];
  };

  return result.data ?? [];
}
