import { ShieldCheckIcon } from "lucide-react";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminManagersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Managers"
        description="Catering manager accounts with access to package and booking tools."
      />
      <DataPanel
        isEmpty
        emptyIcon={ShieldCheckIcon}
        emptyTitle="No managers yet"
        emptyDescription="Manager accounts will appear here once the users API is connected."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Member since</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody />
        </Table>
      </DataPanel>
    </div>
  );
}
