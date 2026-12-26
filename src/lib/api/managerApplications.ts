import { apiFetch } from "@/lib/api";
import type { ApiResponse } from "@/types/api";

export type ManagerApplicationStatus = "pending" | "approved" | "rejected";

export type ManagerApplication = {
  id: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  message?: string;
  status: ManagerApplicationStatus;
  createdAt: string;
  updatedAt: string;
  reviewNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  /** False when the applicant's account no longer exists. */
  applicantExists?: boolean;
};

export type ManagerApplicationReview = {
  status: Exclude<ManagerApplicationStatus, "pending">;
  reviewNote?: string;
};

const DUPLICATE_APPLICATION_MESSAGE =
  "You already have a pending manager application";

export class DuplicateManagerApplicationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DuplicateManagerApplicationError";
  }
}

export async function submitManagerApplication(): Promise<string> {
  try {
    const result = (await apiFetch("/api/manager-applications", {
      method: "POST",
      body: JSON.stringify({}),
    })) as ApiResponse<ManagerApplication>;

    return result.message ?? "Manager application submitted successfully";
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === DUPLICATE_APPLICATION_MESSAGE
    ) {
      throw new DuplicateManagerApplicationError(error.message);
    }

    throw error;
  }
}

export async function fetchManagerApplications(
  status?: ManagerApplicationStatus
): Promise<ManagerApplication[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const result = (await apiFetch(
    `/api/manager-applications${query}`
  )) as { data?: ManagerApplication[] };

  return result.data ?? [];
}

export async function fetchManagerApplication(
  id: string
): Promise<ManagerApplication> {
  const result = (await apiFetch(
    `/api/manager-applications/${encodeURIComponent(id)}`
  )) as { data?: ManagerApplication };

  if (!result.data) {
    throw new Error("Manager application not found");
  }

  return result.data;
}

export async function reviewManagerApplication(
  id: string,
  review: ManagerApplicationReview
): Promise<string> {
  const result = (await apiFetch(
    `/api/manager-applications/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(review),
    }
  )) as { message?: string };

  return result.message ?? "Manager application updated";
}
