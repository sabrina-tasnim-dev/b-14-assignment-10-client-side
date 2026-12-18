import { PackageIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Package } from "@/types";
import { DataPanel } from "./DataPanel";

export type PackagesScope = "customer" | "manager" | "admin";

const COPY: Record<
  PackagesScope,
  { title: string; description: string; emptyTitle: string; emptyDescription: string }
> = {
  customer: {
    title: "My packages",
    description: "Packages you have booked for your events.",
    emptyTitle: "No packages yet",
    emptyDescription:
      "Packages you book will appear here so you can review them at any time.",
  },
  manager: {
    title: "My packages",
    description: "Manage the catering packages assigned to you.",
    emptyTitle: "No packages yet",
    emptyDescription:
      "Packages assigned to you will appear here once the package API is connected.",
  },
  admin: {
    title: "Packages",
    description: "All catering packages across the platform.",
    emptyTitle: "No packages yet",
    emptyDescription:
      "All catering packages will appear here once the package API is connected.",
  },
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
  packages = [],
  loading = false,
  error = null,
  onRetry,
}: PackagesPanelProps) {
  const copy = COPY[scope];
  const showManager = scope === "admin";

  return (
    <DataPanel
      title={copy.title}
      description={copy.description}
      loading={loading}
      loadingLabel="Loading packages"
      error={error}
      onRetry={onRetry}
      isEmpty={packages.length === 0}
      emptyIcon={PackageIcon}
      emptyTitle={copy.emptyTitle}
      emptyDescription={copy.emptyDescription}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Package</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Price per person</TableHead>
            <TableHead className="text-right">Min. guests</TableHead>
            {showManager && <TableHead>Manager</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {packages.map((pkg) => (
            <TableRow key={pkg.id}>
              <TableCell className="font-medium text-brand-charcoal">
                {pkg.name}
              </TableCell>
              <TableCell>{pkg.category?.name ?? "—"}</TableCell>
              <TableCell className="text-right">
                {pkg.pricePerPerson}
              </TableCell>
              <TableCell className="text-right">
                {pkg.minimumGuests ?? "—"}
              </TableCell>
              {showManager && (
                <TableCell>{pkg.manager?.name ?? "—"}</TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DataPanel>
  );
}
