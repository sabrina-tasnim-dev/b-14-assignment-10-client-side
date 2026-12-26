"use client";

import { useState } from "react";
import { PackagePlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Toast, type ToastState } from "@/components/shared/Toast";
import {
  preparePackageDrafts,
  SETUP_MANAGER_EMAIL,
  type PackageDraftsSetupResult,
} from "@/lib/api/setup";

function buildSuccessMessage(result: PackageDraftsSetupResult): string {
  const parts: string[] = [];

  parts.push(
    result.packages.created.length > 0
      ? `${result.packages.created.length} draft package(s) created`
      : "all four draft packages already exist"
  );

  if (result.categories.created.length > 0) {
    parts.push(
      `${result.categories.created.length} category(ies) created: ${result.categories.created.join(", ")}`
    );
  }

  if (result.manager.roleSynced) {
    parts.push("manager role synchronized");
  }

  return `Setup complete — ${parts.join("; ")}. Drafts stay hidden until published.`;
}

export function PreparePackageDraftsButton() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen || running) return;
    setOpen(false);
    setError(null);
  }

  async function runSetup() {
    if (running) return;

    setRunning(true);
    setError(null);

    try {
      const result = await preparePackageDrafts({ syncManagerRole: true });

      setToast({ kind: "success", message: buildSuccessMessage(result) });
      setOpen(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "The setup could not be completed."
      );
    } finally {
      setRunning(false);
    }
  }

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
      >
        Prepare package drafts
        <PackagePlusIcon />
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Prepare package drafts?</DialogTitle>
            <DialogDescription>
              This admin-only setup is safe to run repeatedly.
            </DialogDescription>
          </DialogHeader>

          <ul className="list-disc space-y-1.5 pl-5 text-sm text-brand-charcoal">
            <li>
              Verifies the {SETUP_MANAGER_EMAIL} account, its approved manager
              application and manager role.
            </li>
            <li>
              If that approved application belongs to this exact user but the
              role is still customer, synchronizes the role to manager.
            </li>
            <li>Creates the Wedding, Birthday, Corporate and Family categories if missing.</li>
            <li>
              Creates the four package drafts owned by that manager, using the
              verified ImageBB images and the proposed prices.
            </li>
            <li>
              Drafts stay hidden from public listings and cannot be booked until
              a price is confirmed and an admin publishes them.
            </li>
          </ul>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={running}
            >
              Cancel
            </Button>
            <Button onClick={runSetup} disabled={running}>
              {running ? "Running setup…" : "Run setup"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toast
        toast={toast}
        onDismiss={() => setToast(null)}
      />
    </>
  );
}
