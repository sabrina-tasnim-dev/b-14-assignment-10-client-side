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
