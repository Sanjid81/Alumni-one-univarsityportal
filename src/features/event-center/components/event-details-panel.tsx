import Link from "next/link";
import {
  Calendar,
  Clock,
  Layers,
  MapPin,
  Monitor,
  User,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { DetailRow } from "@/components/ui/detail-row";
import type { EventDetail } from "@/features/event-center/types";

interface EventDetailsPanelProps {
  event: EventDetail;
}

export function EventDetailsPanel({ event }: EventDetailsPanelProps) {
  return (
    <Card className="p-6">
      <h2 className="mb-6 text-card-title-1 text-gray-10">Event Details</h2>

      <div className="flex flex-col rounded-lg bg-surface p-4">
        <DetailRow icon={<Calendar className="size-icon-md" strokeWidth={1.5} />} label="Date">
          {event.date}
        </DetailRow>

        <DetailRow icon={<Clock className="size-icon-md" strokeWidth={1.5} />} label="Time">
          {event.time}
        </DetailRow>

        <DetailRow icon={<MapPin className="size-icon-md" strokeWidth={1.5} />} label="Location">
          <div className="flex flex-col gap-2">
            <p>{event.locationName}</p>
            <p className="text-body-3 font-normal text-gray-5">
              {event.locationAddress}{" "}
              <Link
                href={event.mapUrl}
                className="underline decoration-from-font underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Map
              </Link>
            </p>
          </div>
        </DetailRow>

        <DetailRow icon={<Users className="size-icon-md" strokeWidth={1.5} />} label="Audience">
          <div className="flex flex-col gap-2">
            <p>{event.audiencePrimary}</p>
            <p className="text-body-3 font-normal text-gray-5">
              {event.audienceSecondary}
            </p>
          </div>
        </DetailRow>

        <DetailRow icon={<Users className="size-icon-md" strokeWidth={1.5} />} label="Organiser">
          {event.organiser}
        </DetailRow>

        <DetailRow icon={<Monitor className="size-icon-md" strokeWidth={1.5} />} label="Event Mode">
          {event.eventMode}
        </DetailRow>

        <DetailRow icon={<Layers className="size-icon-md" strokeWidth={1.5} />} label="Category">
          {event.category}
        </DetailRow>

        <DetailRow
          icon={<User className="size-icon-md" strokeWidth={1.5} />}
          label="Created By"
          isLast
        >
          {event.createdBy}
        </DetailRow>
      </div>
    </Card>
  );
}
