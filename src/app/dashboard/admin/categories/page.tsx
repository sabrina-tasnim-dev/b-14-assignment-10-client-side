import { PageHeader } from "@/components/dashboard/PageHeader";
import { CategoriesPanel } from "@/components/dashboard/CategoriesPanel";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Organize catering packages into clear categories."
      />
      <CategoriesPanel />
    </div>
  );
}
