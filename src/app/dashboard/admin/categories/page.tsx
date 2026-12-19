import { TagsIcon } from "lucide-react";
import { DataPanel } from "@/components/dashboard/DataPanel";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Organize catering packages into clear categories."
      />
      <DataPanel
        isEmpty
        emptyIcon={TagsIcon}
        emptyTitle="No categories yet"
        emptyDescription="Package categories will appear here once the category API is connected."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody />
        </Table>
      </DataPanel>
    </div>
  );
}
