import { Card } from "@/components/ui/card";
import { CountdownDisplay } from "@/components/ui/countdown-display";
import { RegistrationSummaryCard } from "@/components/ui/registration-summary-card";
import { ShareEventCard } from "@/components/ui/share-event-card";
import type { EventDetail } from "@/features/event-center/types";

interface EventDetailSidebarProps {
  event: EventDetail;
}

export function EventDetailSidebar({ event }: EventDetailSidebarProps) {
  return (
    <div className="flex w-full flex-col gap-5 xl:w-[654px] xl:shrink-0">
      <Card className="p-6">
        <h2 className="mb-4 text-card-title-1 text-gray-10">Event Status</h2>
        <CountdownDisplay
          segments={[
            { value: event.countdown.days, label: "Days" },
            { value: event.countdown.hours, label: "Hours" },
            { value: event.countdown.minutes, label: "Minutes" },
            { value: event.countdown.seconds, label: "Seconds" },
          ]}
        />
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 text-card-title-1 text-gray-10">About This Event</h2>
        <p className="text-body-3 text-gray-5">{event.about}</p>
      </Card>

      <RegistrationSummaryCard
        total={event.registrationTotal}
        avatars={event.registrantAvatars}
        className="p-6"
      />
      <ShareEventCard url={event.shareUrl} className="p-6" />
    </div>
  );
}
