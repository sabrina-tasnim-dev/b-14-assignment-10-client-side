"use client";

import type { ReactNode } from "react";
import { BadgeCheckIcon, InfoIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/providers/AuthProvider";
import { PageHeader } from "./PageHeader";
import { ROLE_LABELS } from "./nav";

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

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-brand-forest/10 py-3 last:border-b-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-brand-charcoal sm:mt-0">{children}</dd>
    </div>
  );
}

export function ProfileView() {
  const { user } = useAuth();

  if (!user) return null;

  const displayName = user.name || "—";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Your account details as registered with CaterPro."
      />

      <Card className="rounded-xl ring-brand-forest/10">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar size="lg">
              {user.image && <AvatarImage src={user.image} alt="" />}
              <AvatarFallback>
                {initialsFor(user.name, user.email)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <CardTitle className="truncate text-brand-charcoal">
                {displayName}
              </CardTitle>
              <CardDescription className="truncate">
                {user.email}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <dl>
            <DetailRow label="Full name">{displayName}</DetailRow>
            <DetailRow label="Email address">{user.email}</DetailRow>
            <DetailRow label="Role">
              <Badge variant="secondary">
                {user.role ? ROLE_LABELS[user.role] : "No role assigned"}
              </Badge>
            </DetailRow>
            <DetailRow label="Email status">
              <span className="inline-flex items-center gap-1.5">
                {user.emailVerified ? (
                  <>
                    <BadgeCheckIcon
                      aria-hidden="true"
                      className="size-4 text-brand-forest"
                    />
                    Verified
                  </>
                ) : (
                  <>
                    <InfoIcon
                      aria-hidden="true"
                      className="size-4 text-brand-orange"
                    />
                    Not verified
                  </>
                )}
              </span>
            </DetailRow>
          </dl>
        </CardContent>
      </Card>

      <Card className="rounded-xl bg-brand-cream/70 ring-brand-forest/10">
        <CardHeader>
          <CardTitle className="text-brand-charcoal">
            About account changes
          </CardTitle>
          <CardDescription>
            Profile editing and password changes will be enabled once the
            backend API contract is available. Your role is assigned by CaterPro
            administrators and cannot be changed from this page.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
