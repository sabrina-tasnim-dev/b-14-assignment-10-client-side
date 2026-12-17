"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MenuIcon, UtensilsCrossedIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const linkClasses = (href: string) =>
    cn(
      "rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-brand-forest/40",
      isActivePath(pathname, href)
        ? "bg-brand-light/60 text-brand-forest"
        : "text-brand-charcoal/75 hover:bg-brand-light/40 hover:text-brand-forest"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-brand-forest/15 bg-brand-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-brand-forest/40"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-lg bg-brand-forest text-brand-cream"
          >
            <UtensilsCrossedIcon className="size-5" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-brand-charcoal">
            Cater<span className="text-brand-orange">Pro</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                  className={linkClasses(link.href)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {siteConfig.authLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  buttonVariants({
                    variant: link.href === "/login" ? "outline" : "default",
                    size: "sm",
                  }),
                  active &&
                    "border-brand-forest bg-brand-light/60 text-brand-forest"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <XIcon /> : <MenuIcon />}
        </Button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="animate-in border-t border-brand-forest/10 bg-brand-cream fade-in slide-in-from-top-1 md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
                    className={cn(linkClasses(link.href), "block")}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2 border-t border-brand-forest/10 pt-3">
              {siteConfig.authLinks.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      buttonVariants({
                        variant: link.href === "/login" ? "outline" : "default",
                      }),
                      "flex-1",
                      active &&
                        "border-brand-forest bg-brand-light/60 text-brand-forest"
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
