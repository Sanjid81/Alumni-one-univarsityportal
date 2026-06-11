import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getEventDetail } from "@/features/event-center/api";
import { EventDetailHero } from "@/features/event-center/components/event-detail-hero";
import { EventDetailsPanel } from "@/features/event-center/components/event-details-panel";
import { EventDetailSidebar } from "@/features/event-center/components/event-detail-sidebar";

interface EventDetailPageProps {
  id: string;
}

export async function EventDetailPage({ id }: EventDetailPageProps) {
  const event = await getEventDetail(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Event Center", href: "/event-center" },
            { label: "Events", href: "/event-center" },
            { label: event.id },
          ]}
        />
      </div>

      <div className="flex flex-col gap-5 px-6">
        <EventDetailHero event={event} />

        <div className="flex flex-col gap-5 xl:flex-row xl:items-start">
          <div className="min-w-0 flex-1">
            <EventDetailsPanel event={event} />
          </div>
          <EventDetailSidebar event={event} />
        </div>
      </div>
    </div>
  );
}
