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
        const isLogin = link.href === "/login";
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              buttonVariants({
                variant: "default",
                size,
              }),
              "border-transparent text-white transition-colors focus-visible:ring-brand-forest/40",
              isLogin
                ? "bg-brand-forest hover:bg-brand-forest/85"
                : "bg-brand-orange hover:bg-brand-orange/85",
              itemClassName,
              active && "ring-2 ring-brand-forest/40"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
