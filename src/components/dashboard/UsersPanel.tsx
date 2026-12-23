"use client";

import { useCallback, useEffect, useState } from "react";
import { ShieldCheckIcon, UsersIcon } from "lucide-react";
import { fetchUsersByRole, type UserListRole } from "@/lib/api/users";
import type { User } from "@/types/user";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataPanel } from "./DataPanel";
import { formatDate } from "./format";

const ROLE_EMPTY_ICONS: Record<UserListRole, typeof UsersIcon> = {
  customer: UsersIcon,
  manager: ShieldCheckIcon,
};

type UsersPanelProps = {
  role: UserListRole;
  emptyTitle: string;
  emptyDescription: string;
};

export function UsersPanel({
  role,
  emptyTitle,
  emptyDescription,
}: UsersPanelProps) {
  const emptyIcon = ROLE_EMPTY_ICONS[role];
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setLoading(true);
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let active = true;

    fetchUsersByRole(role)
      .then((list) => {
        if (active) {
          setUsers(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setUsers([]);
          setError(
            err instanceof Error ? err.message : `Failed to load ${role}s`
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [role, reloadKey]);

  return (
    <DataPanel
      loading={loading}
      loadingLabel={`Loading ${role}s`}
      error={error}
      onRetry={refetch}
      isEmpty={users.length === 0}
      emptyIcon={emptyIcon}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Member since</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium text-brand-charcoal">
                {user.name}
              </TableCell>
              <TableCell className="max-w-48 truncate text-muted-foreground">
                {user.email}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {formatDate(user.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataPanel>
  );
}
