import { ClientBoundary } from "@/components/ui/client-boundary";
import { getEventStats, getEvents, } from "@/features/event-center/api";
import { EventsGrid } from "@/features/event-center/components/events-grid";
export async function EventCenterPage() {
    const [stats, events] = await Promise.all([
        getEventStats(),
        getEvents(),
    ]);
    return (<ClientBoundary>
        <EventsGrid events={events} stats={stats}/>
      </ClientBoundary>);
}
