import { apiFetch } from "@/lib/api";

export type SetupPackageDraft = {
  id: string;
  name: string;
  status?: string;
};

export type PackageDraftsSetupResult = {
  manager: {
    id: string;
    email: string;
    name: string;
    role: string;
    roleSynced: boolean;
  };
  approvedApplicationId: string;
  categories: {
    created: string[];
    existing: string[];
  };
  packages: {
    created: SetupPackageDraft[];
    existing: SetupPackageDraft[];
  };
  draftsHiddenFromPublic?: boolean;
  bookingsBlockedUntilPublished?: boolean;
};

/** Manager account the CaterPro setup targets. */
export const SETUP_MANAGER_EMAIL = "hs@manager.com";

export type PreparePackageDraftsOptions = {
  /** Explicitly synchronize the role when an approved application exists. */
  syncManagerRole?: boolean;
};

/**
 * Runs the admin-only, idempotent setup: verifies the manager account and
 * approved application, creates missing categories and seeds the four
 * unpublished draft packages.
 */
export async function preparePackageDrafts(
  options: PreparePackageDraftsOptions = {}
): Promise<PackageDraftsSetupResult> {
  const result = (await apiFetch("/api/setup/package-drafts", {
    method: "POST",
    body: JSON.stringify({
      managerEmail: SETUP_MANAGER_EMAIL,
      ...(options.syncManagerRole ? { syncManagerRole: true } : {}),
    }),
  })) as { data?: PackageDraftsSetupResult };

  if (!result.data) {
    throw new Error("The setup did not return a result.");
  }

  return result.data;
}
