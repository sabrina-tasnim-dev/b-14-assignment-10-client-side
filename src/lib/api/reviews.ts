import { apiFetch } from "@/lib/api";
import type { CreateReviewInput, Review } from "@/types";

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

export async function createReview(
  input: CreateReviewInput
): Promise<{ review: Review; message: string }> {
  const result = (await apiFetch("/api/reviews", {
    method: "POST",
    body: JSON.stringify(input),
  })) as { data?: Review; message?: string };

  if (!result.data) {
    throw new Error("Your review could not be submitted.");
  }

  return {
    review: result.data,
    message: result.message ?? "Review submitted successfully",
  };
}
