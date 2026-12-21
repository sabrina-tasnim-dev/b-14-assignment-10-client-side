import { apiFetch } from "@/lib/api";
import type { ApiResponse } from "@/types/api";

export type ManagerApplication = {
  id: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  message?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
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
