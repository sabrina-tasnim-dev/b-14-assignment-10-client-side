"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { UserMenu } from "@/components/layout/UserMenu";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/providers/AuthProvider";

type AuthNavActionsProps = {
  className?: string;
  itemClassName?: string;
  size?: "sm" | "default";
};

export function AuthNavActions({
  className,
  itemClassName,
  size = "sm",
}: AuthNavActionsProps) {
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        className={cn("flex items-center gap-2", className)}
        aria-hidden="true"
      >
        <span className="h-7 w-16 animate-pulse rounded-lg bg-brand-forest/10" />
        <span className="h-7 w-24 animate-pulse rounded-lg bg-brand-forest/10" />
      </div>
    );
  }

  if (isAuthenticated && user) {
    return <UserMenu user={user} className={className} />;
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {siteConfig.authLinks.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              buttonVariants({
                variant: link.href === "/login" ? "outline" : "default",
                size,
              }),
              itemClassName,
              active && "border-brand-forest bg-brand-light/60 text-brand-forest"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
