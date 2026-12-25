import { apiFetch } from "@/lib/api";
import type { Category, Package, Pagination } from "@/types";

export { fetchCategories } from "./categories";

export const PACKAGE_SORT_VALUES = [
  "newest",
  "price_asc",
  "price_desc",
  "name_asc",
] as const;

export type PackageSort = (typeof PACKAGE_SORT_VALUES)[number];

export const DEFAULT_SORT: PackageSort = "newest";

export const packageSortLabels: Record<PackageSort, string> = {
  newest: "Newest",
  price_asc: "Price: low to high",
  price_desc: "Price: high to low",
  name_asc: "Name: A to Z",
};

export type PackagesQuery = {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sort: PackageSort;
  page: number;
};

export type PackagesSearchParams = Record<
  string,
  string | string[] | undefined
>;

export const DEFAULT_PACKAGES_QUERY: PackagesQuery = {
  search: "",
  category: "",
  minPrice: "",
  maxPrice: "",
  sort: DEFAULT_SORT,
  page: 1,
};

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function normalizePrice(value: string): string {
  const trimmed = value.trim();
  return /^\d+(\.\d+)?$/.test(trimmed) ? trimmed : "";
}

function normalizeSort(value: string): PackageSort {
  return (PACKAGE_SORT_VALUES as readonly string[]).includes(value)
    ? (value as PackageSort)
    : DEFAULT_SORT;
}

function normalizePage(value: string): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 1 ? parsed : 1;
}

export function parsePackagesQuery(
  params: PackagesSearchParams
): PackagesQuery {
  return {
    search: firstValue(params.search).trim(),
    category: firstValue(params.category).trim(),
    minPrice: normalizePrice(firstValue(params.minPrice)),
    maxPrice: normalizePrice(firstValue(params.maxPrice)),
    sort: normalizeSort(firstValue(params.sort)),
    page: normalizePage(firstValue(params.page)),
  };
}

export function serializePackagesQuery(query: PackagesQuery): string {
  const params = new URLSearchParams();

  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.minPrice) params.set("minPrice", query.minPrice);
  if (query.maxPrice) params.set("maxPrice", query.maxPrice);
  if (query.sort !== DEFAULT_SORT) params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));

  return params.toString();
}

export function packagesQueryHref(query: PackagesQuery): string {
  const serialized = serializePackagesQuery(query);
  return serialized ? `/packages?${serialized}` : "/packages";
}

function publicApiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!base) {
    throw new Error("API URL is not configured.");
  }
  return base;
}

async function readPublicJson(
  response: Response
): Promise<{ data?: unknown; message?: string }> {
  return response.json().catch(() => ({}));
}

export async function fetchPublicPackages(): Promise<Package[]> {
  const response = await fetch(`${publicApiBase()}/api/packages`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  const result = await readPublicJson(response);

  if (!response.ok) {
    throw new Error(result.message || "Failed to load packages.");
  }

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid package response from server.");
  }

  return result.data as Package[];
}

export async function fetchPublicPackage(id: string): Promise<Package | null> {
  if (!id) return null;

  const response = await fetch(
    `${publicApiBase()}/api/packages/${encodeURIComponent(id)}`,
    {
      headers: { Accept: "application/json" },
      cache: "no-store",
    }
  );

  // Invalid or unknown ids (and drafts, which the API hides) are not found.
  if (response.status === 400 || response.status === 404) return null;

  const result = await readPublicJson(response);

  if (!response.ok) {
    throw new Error(result.message || "Failed to load this package.");
  }

  if (!result.data || typeof result.data !== "object") {
    throw new Error("Invalid package response from server.");
  }

  return result.data as Package;
}

export async function fetchPublicCategories(): Promise<Category[]> {
  const response = await fetch(`${publicApiBase()}/api/categories`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  const result = await readPublicJson(response);

  if (!response.ok) {
    throw new Error(result.message || "Failed to load categories.");
  }

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid category response from server.");
  }

  return result.data as Category[];
}

export function attachPackageCategories(
  packages: Package[],
  categories: Category[]
): Package[] {
  const byId = new Map(categories.map((category) => [category.id, category]));

  return packages.map((pkg) =>
    pkg.category ? pkg : { ...pkg, category: byId.get(pkg.categoryId) }
  );
}

export const PACKAGES_PAGE_SIZE = 6;

export type PackagesQueryResult = {
  items: Package[];
  pagination: Pagination;
};

export function applyPackagesQuery(
  packages: Package[],
  query: PackagesQuery
): PackagesQueryResult {
  const search = query.search.trim().toLowerCase();
  const minPrice = query.minPrice === "" ? null : Number(query.minPrice);
  const maxPrice = query.maxPrice === "" ? null : Number(query.maxPrice);

  const filtered = packages.filter((pkg) => {
    // Drafts never appear in the public catalogue.
    if (pkg.status === "draft") return false;

    if (query.category) {
      const matchesCategory =
        pkg.categoryId === query.category ||
        pkg.category?.id === query.category ||
        pkg.category?.slug === query.category;
      if (!matchesCategory) return false;
    }

    if (minPrice !== null && Number.isFinite(minPrice) && pkg.pricePerPerson < minPrice) {
      return false;
    }
    if (maxPrice !== null && Number.isFinite(maxPrice) && pkg.pricePerPerson > maxPrice) {
      return false;
    }

    if (search) {
      const haystack = `${pkg.name} ${pkg.description}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    return true;
  });

  const comparators: Record<PackageSort, (a: Package, b: Package) => number> = {
    newest: (a, b) =>
      (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0),
    price_asc: (a, b) => a.pricePerPerson - b.pricePerPerson,
    price_desc: (a, b) => b.pricePerPerson - a.pricePerPerson,
    name_asc: (a, b) => a.name.localeCompare(b.name),
  };
  filtered.sort(comparators[query.sort]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PACKAGES_PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), totalPages);
  const start = (page - 1) * PACKAGES_PAGE_SIZE;

  return {
    items: filtered.slice(start, start + PACKAGES_PAGE_SIZE),
    pagination: { page, pageSize: PACKAGES_PAGE_SIZE, total, totalPages },
  };
}

export type PackagePayload = {
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: number;
  minimumGuests?: number;
  status?: "draft" | "published";
};

export async function fetchPackages(): Promise<Package[]> {
  const result = (await apiFetch("/api/packages")) as { data?: Package[] };
  return result.data ?? [];
}

export async function createPackage(payload: PackagePayload): Promise<Package> {
  const result = (await apiFetch("/api/packages", {
    method: "POST",
    body: JSON.stringify(payload),
  })) as { data?: Package };

  if (!result.data) {
    throw new Error("The package could not be created.");
  }

  return result.data;
}

export async function updatePackage(
  id: string,
  payload: PackagePayload
): Promise<Package> {
  const result = (await apiFetch(`/api/packages/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  })) as { data?: Package };

  if (!result.data) {
    throw new Error("The package could not be updated.");
  }

  return result.data;
}

export async function deletePackage(id: string): Promise<void> {
  await apiFetch(`/api/packages/${id}`, { method: "DELETE" });
}
