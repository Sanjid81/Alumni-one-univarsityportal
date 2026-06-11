import Image from "next/image";
import {
  Calendar,
  Clock,
  Eye,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { RegistrationSummaryCard } from "@/components/ui/registration-summary-card";
import { ShareEventCard } from "@/components/ui/share-event-card";
import { Tag } from "@/components/ui/tag";
import type { EventEditForm } from "@/features/event-center/types";

interface PreviewRowProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}

function PreviewRow({ icon, label, children }: PreviewRowProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex w-[130px] shrink-0 items-center gap-1.5 text-menu-2 text-gray-5">
        <span aria-hidden>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="min-w-0 flex-1 text-body-2 text-gray-10">{children}</div>
    </div>
  );
}

interface EventEditPreviewSidebarProps {
  form: EventEditForm;
}

export function EventEditPreviewSidebar({ form }: EventEditPreviewSidebarProps) {
  return (
    <div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <Card className="border border-border p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-card-title-1 text-gray-10">Event Preview</h2>
          <Tag variant="urgency">{form.eventStatus}</Tag>
        </div>

        <div className="relative mb-5 aspect-[356/190] w-full overflow-hidden rounded-md">
          <Image
            src={form.previewImageSrc}
            alt={form.eventTitle}
            fill
            className="object-cover"
            sizes="506px"
          />
        </div>

        <h3 className="mb-6 line-clamp-2 text-card-title-1 text-gray-10">
          {form.eventTitle}
        </h3>

        <div className="flex flex-col gap-5">
          <PreviewRow icon={<Calendar className="size-icon-md" strokeWidth={1.5} />} label="Date">
            {form.date}
          </PreviewRow>
          <PreviewRow icon={<Clock className="size-icon-md" strokeWidth={1.5} />} label="Time">
            {form.previewTime}
          </PreviewRow>
          <PreviewRow icon={<MapPin className="size-icon-md" strokeWidth={1.5} />} label="Location">
            <div className="flex flex-col gap-2">
              <p>{form.venueName}</p>
              <p className="text-body-3 font-normal text-gray-5">{form.address}</p>
            </div>
          </PreviewRow>
          <PreviewRow icon={<Users className="size-icon-md" strokeWidth={1.5} />} label="Audience">
            <div className="flex flex-col gap-2">
              <p>{form.audienceType}</p>
              <p className="text-body-3 font-normal text-gray-5">{form.audienceNote}</p>
            </div>
          </PreviewRow>
          <PreviewRow icon={<Users className="size-icon-md" strokeWidth={1.5} />} label="Organiser">
            {form.organiser}
          </PreviewRow>
          <PreviewRow icon={<Eye className="size-icon-md" strokeWidth={1.5} />} label="Visibility">
            {form.visibility}
          </PreviewRow>
          <PreviewRow icon={<User className="size-icon-md" strokeWidth={1.5} />} label="Created By">
            {form.createdBy}
          </PreviewRow>
        </div>
      </Card>

      <RegistrationSummaryCard
        total={form.registrationTotal}
        avatars={form.registrantAvatars}
      />
      <ShareEventCard url={form.shareUrl} />
    </div>
  );
}
