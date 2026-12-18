import { PageHeader } from "@/components/dashboard/PageHeader";
import { PackagesPanel } from "@/components/dashboard/PackagesPanel";

export default function CustomerPackagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Packages"
        description="Review the catering packages you have booked for your events."
      />
      <PackagesPanel scope="customer" />
    </div>
  );
}
