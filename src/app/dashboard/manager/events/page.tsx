import { PageHeader } from "@/components/dashboard/PageHeader";
import { EventsPanel } from "@/components/dashboard/EventsPanel";

export default function ManagerEventsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Events"
        description="Keep track of upcoming and recent catering events."
      />
      <EventsPanel />
    </div>
  );
}
