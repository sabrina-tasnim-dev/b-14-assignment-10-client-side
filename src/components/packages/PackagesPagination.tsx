"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

type PackagesPaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function getPageItems(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, page]);
  for (const offset of [-1, 1]) {
    const neighbor = page + offset;
    if (neighbor > 1 && neighbor < totalPages) pages.add(neighbor);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const items: (number | "ellipsis")[] = [];
  let previous = 0;

  for (const current of sorted) {
    if (current - previous > 1) items.push("ellipsis");
    items.push(current);
    previous = current;
  }

  return items;
}

export function PackagesPagination({
  page,
  totalPages,
  onPageChange,
}: PackagesPaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <nav
      aria-label="Packages pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-2"
    >
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeftIcon />
        Prev
      </Button>

      <ul className="flex items-center gap-1">
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <li
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="px-1.5 text-sm text-muted-foreground"
            >
              …
            </li>
          ) : (
            <li key={item}>
              <Button
                type="button"
                variant={item === page ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  item === page &&
                    "pointer-events-none font-semibold text-brand-charcoal"
                )}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
              >
                {item}
              </Button>
            </li>
          )
        )}
      </ul>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        Next
        <ChevronRightIcon />
      </Button>
    </nav>
  );
}
