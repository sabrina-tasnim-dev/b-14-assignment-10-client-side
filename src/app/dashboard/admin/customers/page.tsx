import { UsersIcon } from "lucide-react";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="All customers registered with CaterPro."
      />
      <DataPanel
        isEmpty
        emptyIcon={UsersIcon}
        emptyTitle="No customers yet"
        emptyDescription="Customer accounts will appear here once the users API is connected."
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
