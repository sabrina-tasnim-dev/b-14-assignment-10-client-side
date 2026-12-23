import { apiFetch } from "@/lib/api";
import type { Category } from "@/types";

export type CategoryPayload = {
  name: string;
  slug?: string;
  description?: string;
  image?: string;
};

export async function fetchCategories(): Promise<Category[]> {
  const result = (await apiFetch("/api/categories")) as { data?: Category[] };
  return result.data ?? [];
}

export async function createCategory(payload: CategoryPayload): Promise<string> {
  const result = (await apiFetch("/api/categories", {
    method: "POST",
    body: JSON.stringify(payload),
  })) as { message?: string };

  return result.message ?? "Category created successfully.";
}

export async function updateCategory(
  id: string,
  payload: CategoryPayload
): Promise<string> {
  const result = (await apiFetch(`/api/categories/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  })) as { message?: string };

  return result.message ?? "Category updated successfully.";
}

export async function deleteCategory(id: string): Promise<string> {
  const result = (await apiFetch(`/api/categories/${id}`, {
    method: "DELETE",
  })) as { message?: string };

  return result.message ?? "Category deleted successfully.";
}
