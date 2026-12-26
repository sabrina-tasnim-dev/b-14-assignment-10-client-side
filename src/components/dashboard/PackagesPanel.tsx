"use client";

import { useCallback, useEffect, useState } from "react";
import { PackageIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Package } from "@/types";
import {
  deletePackage,
  fetchCategories,
  fetchPackages,
} from "@/lib/api/packages";
import { useAuth } from "@/providers/AuthProvider";
import { Toast, type ToastState } from "@/components/shared/Toast";
import { DataPanel } from "./DataPanel";
import { PackageFormDialog } from "./PackageFormDialog";

export type PackagesScope = "customer" | "manager" | "admin";

const COPY: Record<PackagesScope, { title: string; description: string; emptyTitle: string; emptyDescription: string }> = {
  customer: { title: "My packages", description: "Packages you have booked for your events.",
    emptyTitle: "No packages yet",
    emptyDescription: "Packages you book will appear here so you can review them at any time." },
  manager: { title: "My packages", description: "Manage the catering packages assigned to you.",
    emptyTitle: "No packages yet",
    emptyDescription: "Packages you create will appear here so you can manage them." },
  admin: { title: "Packages", description: "All catering packages across the platform.",
    emptyTitle: "No packages yet",
    emptyDescription: "All catering packages will appear here once the package API is connected." },
};

type PackagesPanelProps = {
  scope: PackagesScope;
  packages?: Package[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
};

export function PackagesPanel({
  scope,
  packages,
  loading: externalLoading,
  error: externalError,
  onRetry,
}: PackagesPanelProps) {
  const [fetchedPackages, setFetchedPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [categoryNames, setCategoryNames] = useState<Record<string, string>>(
    {}
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Package | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Package | null>(null);
  const [deleteName, setDeleteName] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const { user, isLoading: authLoading } = useAuth();

  const isManager = scope === "manager";
const shouldFetch =
  (scope === "manager" || scope === "admin") &&
  packages === undefined;

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!shouldFetch) return;

    let active = true;

    fetchPackages()
      .then((list) => {
        if (active) {
          setFetchedPackages(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load packages"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    fetchCategories()
      .then((list) => {
        if (active) {
          const names: Record<string, string> = {};
          for (const category of list) {
            names[category.id] = category.name;
          }
          setCategoryNames(names);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [shouldFetch, reloadKey]);

  const copy = COPY[scope];
  const showManager = scope === "admin";

  const sourcePackages = packages ?? fetchedPackages;
  const displayedPackages = isManager
    ? sourcePackages.filter((pkg) => pkg.manager?.id === user?.id)
    : sourcePackages;

  const waitingForUser = isManager && (authLoading || user === null);
  const displayedLoading =
    (externalLoading ?? (shouldFetch ? loading : false)) || waitingForUser;
  const displayedError = externalError ?? (shouldFetch ? error : null);
  const retry = onRetry ?? (shouldFetch ? refetch : undefined);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(pkg: Package) {
    setEditing(pkg);
    setFormOpen(true);
  }

  function handleSaved(message: string) {
    refetch();
    setToast({ kind: "success", message });
  }

  function handleDeleteOpenChange(open: boolean) {
    if (open || deleting) return;
    setDeleteTarget(null);
    setDeleteError(null);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await deletePackage(deleteTarget.id);
      setDeleteTarget(null);
      setToast({
        kind: "success",
        message: `“${deleteTarget.name}” was deleted.`,
      });
      refetch();
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "Failed to delete the package."
      );
    } finally {
      setDeleting(false);
    }
  }

  function categoryName(pkg: Package): string {
    return pkg.category?.name ?? categoryNames[pkg.categoryId] ?? "—";
  }

  return (
    <>
      <DataPanel
        title={copy.title}
        description={copy.description}
        actions={
          isManager ? (
            <Button size="sm" onClick={openCreate}>
              New package
              <PlusIcon />
            </Button>
          ) : undefined
        }
        loading={displayedLoading}
        loadingLabel="Loading packages"
        error={displayedError}
        onRetry={retry}
        isEmpty={displayedPackages.length === 0}
        emptyIcon={PackageIcon}
        emptyTitle={copy.emptyTitle}
        emptyDescription={copy.emptyDescription}
        emptyAction={
          isManager ? (
            <Button size="sm" variant="outline" onClick={openCreate}>
              Create package
              <PlusIcon />
            </Button>
          ) : undefined
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Package</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price per person</TableHead>
              <TableHead className="text-right">Min. guests</TableHead>
              {showManager && <TableHead>Manager</TableHead>}
              {isManager && <TableHead className="text-right">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedPackages.map((pkg) => (
              <TableRow key={pkg.id}>
                <TableCell className="font-medium text-brand-charcoal">
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    {pkg.name}
                    {pkg.status === "draft" && (
                      <Badge variant="outline" className="text-muted-foreground">
                        Draft
                      </Badge>
                    )}
                  </span>
                </TableCell>
                <TableCell>{categoryName(pkg)}</TableCell>
                <TableCell className="text-right">{pkg.pricePerPerson}</TableCell>
                <TableCell className="text-right">
                  {pkg.minimumGuests ?? "—"}
                </TableCell>
                {showManager && <TableCell>{pkg.manager?.name ?? "—"}</TableCell>}
                {isManager && (
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${pkg.name}`}
                        onClick={() => openEdit(pkg)}
                      >
                        <PencilIcon />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${pkg.name}`}
                        className="text-destructive"
                        onClick={() => {
                          setDeleteTarget(pkg);
                          setDeleteName(pkg.name);
                          setDeleteError(null);
                        }}
                      >
                        <Trash2Icon />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DataPanel>

      {formOpen && (
        <PackageFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          pkg={editing}
          onSaved={handleSaved}
        />
      )}

      <Dialog open={deleteTarget !== null} onOpenChange={handleDeleteOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete package?</DialogTitle>
            <DialogDescription>
              This will permanently remove “{deleteName}” from your
              packages. This action can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>

          {deleteError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {deleteError}
            </p>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => handleDeleteOpenChange(false)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting…" : "Delete package"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
