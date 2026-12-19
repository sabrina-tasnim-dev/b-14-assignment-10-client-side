import type { ReactNode } from "react";

export function PagePlaceholder({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 px-4 text-center">
      <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
