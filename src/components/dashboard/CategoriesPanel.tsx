"use client";

import { useCallback, useEffect, useState } from "react";
import { PencilIcon, PlusIcon, TagsIcon, Trash2Icon } from "lucide-react";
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
import { Toast, type ToastState } from "@/components/shared/Toast";
import { deleteCategory, fetchCategories } from "@/lib/api/categories";
import { useAuth } from "@/providers/AuthProvider";
import type { Category } from "@/types";
import { DataPanel } from "./DataPanel";
import { CategoryFormDialog } from "./CategoryFormDialog";

export function CategoriesPanel() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState<ToastState>(null);

  const { user, isLoading: authLoading } = useAuth();
  const isAdmin = !authLoading && user?.role === "admin";

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let active = true;

    fetchCategories()
      .then((list) => {
        if (active) {
          setCategories(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load categories"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setFormOpen(true);
  }

  function handleSaved(message: string) {
    refetch();
    setToast({ kind: "success", message });
  }

  function handleDeleteOpenChange(open: boolean) {
    if (open || deleting) return;
    setDeleteTarget(null);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);

    try {
      const message = await deleteCategory(deleteTarget.id);
      setDeleteTarget(null);
      setToast({ kind: "success", message });
      refetch();
    } catch (err) {
      setToast({
        kind: "error",
        message:
          err instanceof Error ? err.message : "Failed to delete the category.",
      });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <DataPanel
        loading={loading}
        loadingLabel="Loading categories"
        error={error}
        onRetry={refetch}
        isEmpty={categories.length === 0}
        emptyIcon={TagsIcon}
        emptyTitle="No categories yet"
        emptyDescription="Create a category to start organizing catering packages."
        emptyAction={
          isAdmin ? (
            <Button size="sm" variant="outline" onClick={openCreate}>
              Create category
              <PlusIcon />
            </Button>
          ) : undefined
        }
        actions={
          isAdmin ? (
            <Button size="sm" onClick={openCreate}>
              New category
              <PlusIcon />
            </Button>
          ) : undefined
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Description</TableHead>
              {isAdmin && <TableHead className="text-right">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium text-brand-charcoal">
                  {category.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {category.slug ?? "—"}
                </TableCell>
                <TableCell className="min-w-56 whitespace-normal text-muted-foreground">
                  {category.description ?? "—"}
                </TableCell>
                {isAdmin && (
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${category.name}`}
                        onClick={() => openEdit(category)}
                      >
                        <PencilIcon />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${category.name}`}
                        className="text-destructive"
                        onClick={() => setDeleteTarget(category)}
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
        <CategoryFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          category={editing}
          onSaved={handleSaved}
        />
      )}

      <Dialog open={deleteTarget !== null} onOpenChange={handleDeleteOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete category?</DialogTitle>
            <DialogDescription>
              This will permanently remove “{deleteTarget?.name}” from your
              categories. This action can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>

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
              {deleting ? "Deleting…" : "Delete category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
