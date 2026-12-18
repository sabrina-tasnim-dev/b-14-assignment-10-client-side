import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthCard({
  title,
  description,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10 sm:p-8">
        <h1 className="font-heading text-2xl font-semibold text-brand-charcoal">
          {title}
        </h1>
        <p className="mt-2 text-sm text-brand-forest">{description}</p>
        <div className="mt-6">{children}</div>
      </div>
      {footer && (
        <div className="mt-4 text-center text-sm text-brand-forest">
          {footer}
        </div>
      )}
    </div>
  );
}
