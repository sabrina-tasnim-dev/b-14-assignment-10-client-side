
"use client";

import { useCallback, useEffect, useState } from "react";
import { BookingView } from "./BookingView";
import { fetchPublicPackage } from "@/lib/api/packages";
import type { Package } from "@/types";

type BookingPageClientProps = {
  packageId: string;
};

export function BookingPageClient({
  packageId,
}: BookingPageClientProps) {
  const [pkg, setPkg] = useState<Package | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

 const handleRetry = useCallback(() => {
  setPkg(null);
  setLoading(true);
  setError(null);
  setRetryKey((current) => current + 1);
}, []);

  useEffect(() => {
    let active = true;

    fetchPublicPackage(packageId)
      .then((data) => {
        if (!active) return;

        if (!data) {
          setError("This package is unavailable or no longer published.");
          return;
        }

        setPkg(data);
      })
      .catch((err: unknown) => {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load package details."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [packageId, retryKey]);

  return (
    <BookingView
      packageId={packageId}
      pkg={pkg}
      loading={loading}
      error={error}
      onRetry={handleRetry}
    />
  );
}
