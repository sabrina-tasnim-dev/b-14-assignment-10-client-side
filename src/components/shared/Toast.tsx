"use client";

import { useEffect } from "react";
import { CheckCircle2Icon, TriangleAlertIcon, XIcon } from "lucide-react";
import { cn } from "cn";

export type ToastState = {
  kind: "success" | "error";
  message: string;
} | null;

type ToastProps = {
  toast: ToastState;
  onDismiss: () => void;
};

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(onDismiss, 4000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.kind === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "fixed right-4 bottom-4 z-[100] flex max-w-sm items-start gap-3 rounded-xl border bg-background px-4 py-3 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200",
        isError
          ? "border-destructive/30 text-destructive"
          : "border-brand-forest/25 text-brand-forest"
      )}
    >
      {isError ? (
        <TriangleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      ) : (
        <CheckCircle2Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      )}
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="shrink-0 rounded p-0.5 outline-none transition-opacity hover:opacity-70 focus-visible:ring-3 focus-visible:ring-brand-forest/40"
      >
        <XIcon aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
