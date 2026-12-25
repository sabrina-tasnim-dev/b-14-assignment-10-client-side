import type { Review } from "@/types";

function publicApiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!base) {
    throw new Error("API URL is not configured.");
  }
  return base;
}

export async function fetchPublicReviews(): Promise<Review[]> {
  const response = await fetch(`${publicApiBase()}/api/reviews`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  const result = (await response.json().catch(() => ({}))) as {
    data?: unknown;
    message?: string;
  };

  if (!response.ok) {
    throw new Error(result.message || "Failed to load reviews.");
  }

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid review response from server.");
  }

  return result.data as Review[];
}
