import { ClientBoundary } from "@/components/ui/client-boundary";
import {
  getEventStats,
  getEventTabs,
  getEvents,
} from "@/features/event-center/api";
import { EventCenterHeader } from "@/features/event-center/components/event-center-header";
import { EventStatCardsRow } from "@/features/event-center/components/event-stat-cards-row";
import { EventsGrid } from "@/features/event-center/components/events-grid";

export async function EventCenterPage() {
  const [stats, tabs, events] = await Promise.all([
    getEventStats(),
    getEventTabs(),
    getEvents(),
  ]);

  return (
    <div className="flex flex-col gap-6 pb-6">
      <EventCenterHeader />
      <div className="flex flex-col gap-5 px-6">
        <EventStatCardsRow stats={stats} />
        <ClientBoundary>
          <EventsGrid tabs={tabs} events={events} />
        </ClientBoundary>
      </div>
    </div>
  );
}
