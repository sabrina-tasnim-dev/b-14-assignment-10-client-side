"use client";

import type { Category } from "@/types";
import {
  packageSortLabels,
  PACKAGE_SORT_VALUES,
  type PackageSort,
  type PackagesQuery,
} from "@/lib/api/packages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type PackageFilterValues = Omit<PackagesQuery, "page">;

type PackageFiltersProps = {
  value: PackageFilterValues;
  categories: Category[];
  hasActiveFilters: boolean;
  onChange: (patch: Partial<PackageFilterValues>) => void;
  onApply: (next: PackageFilterValues) => void;
  onReset: () => void;
};

const ALL_CATEGORIES = "all";

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-sm font-medium text-brand-charcoal"
    >
      {children}
    </label>
  );
}

export function PackageFilters({
  value,
  categories,
  hasActiveFilters,
  onChange,
  onApply,
  onReset,
}: PackageFiltersProps) {
  const categoryValue =
    categories.length > 0 &&
    categories.some(
      (category) => (category.slug ?? category.id) === value.category
    )
      ? value.category
      : ALL_CATEGORIES;

  function handleCategoryChange(next: string | null) {
    onApply({
      ...value,
      category: next === ALL_CATEGORIES ? "" : (next ?? ""),
    });
  }

  function handleSortChange(next: string | null) {
    if (!next || !(PACKAGE_SORT_VALUES as readonly string[]).includes(next)) {
      return;
    }
    onApply({ ...value, sort: next as PackageSort });
  }

  return (
    <form
      aria-label="Filter packages"
      onSubmit={(event) => {
        event.preventDefault();
        onApply(value);
      }}
      className="flex flex-col gap-4"
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="flex flex-col gap-1.5 sm:col-span-2 xl:col-span-1">
          <FieldLabel htmlFor="package-search">Search</FieldLabel>
          <Input
            id="package-search"
            type="search"
            placeholder="Package name"
            value={value.search}
            onChange={(event) => onChange({ search: event.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="package-category">Category</FieldLabel>
          <Select value={categoryValue} onValueChange={handleCategoryChange}>
            <SelectTrigger id="package-category" className="w-full">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_CATEGORIES}>All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem
                  key={category.id}
                  value={category.slug ?? category.id}
                >
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="package-sort">Sort by</FieldLabel>
          <Select value={value.sort} onValueChange={handleSortChange}>
            <SelectTrigger id="package-sort" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PACKAGE_SORT_VALUES.map((sort) => (
                <SelectItem key={sort} value={sort}>
                  {packageSortLabels[sort]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="package-min-price">Min price</FieldLabel>
          <Input
            id="package-min-price"
            type="number"
            min={0}
            inputMode="decimal"
            placeholder="0"
            value={value.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="package-max-price">Max price</FieldLabel>
          <Input
            id="package-max-price"
            type="number"
            min={0}
            inputMode="decimal"
            placeholder="Any"
            value={value.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-brand-forest/80">
          Press Enter or Apply filters to update the results.
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            disabled={!hasActiveFilters}
          >
            Reset
          </Button>
          <Button type="submit" size="sm">
            Apply filters
          </Button>
        </div>
      </div>
    </form>
  );
}
