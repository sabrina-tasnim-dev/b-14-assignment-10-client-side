"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDownIcon,
  LayoutDashboardIcon,
  LogOutIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { dashboardPathForRole } from "@/lib/auth/session";
import { useAuth } from "@/providers/AuthProvider";
import type { SessionUser } from "@/types/auth";

function initialsFor(name: string, email: string): string {
  const source = name.trim() || email.trim();
  if (!source) return "?";
  const parts = source.split(/\s+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
  return initials.toUpperCase() || "?";
}

type UserMenuProps = {
  user: SessionUser;
  className?: string;
};

export function UserMenu({ user, className }: UserMenuProps) {
  const router = useRouter();
  const { signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const dashboardHref = user.role ? dashboardPathForRole(user.role) : null;

  async function handleSignOut() {
    if (signingOut) return;
    setSignOutError(null);
    setSigningOut(true);
    try {
      await signOut();
      router.replace("/");
    } catch {
      setSignOutError("We couldn't sign you out. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <div className={className}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Account menu"
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 outline-none transition-colors hover:bg-brand-light/40 focus-visible:ring-3 focus-visible:ring-brand-forest/40"
        >
          <Avatar size="sm">
            {user.image && <AvatarImage src={user.image} alt="" />}
            <AvatarFallback>
              {initialsFor(user.name, user.email)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden max-w-24 truncate text-sm font-medium text-brand-charcoal sm:block">
            {user.name || user.email}
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className="size-3.5 text-brand-forest/70"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-brand-charcoal">
              <span className="block truncate text-sm font-medium">
                {user.name || "Your account"}
              </span>
              <span className="block truncate text-xs font-normal text-brand-forest">
                {user.email}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {dashboardHref && (
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => router.push(dashboardHref)}
              >
                <LayoutDashboardIcon aria-hidden="true" />
                Dashboard
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              variant="destructive"
              className="cursor-pointer"
              closeOnClick={false}
              disabled={signingOut}
              onClick={handleSignOut}
            >
              <LogOutIcon aria-hidden="true" />
              {signingOut ? "Signing out..." : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          {signOutError && (
            <p role="alert" className="px-1.5 py-2 text-xs text-destructive">
              {signOutError}
            </p>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
