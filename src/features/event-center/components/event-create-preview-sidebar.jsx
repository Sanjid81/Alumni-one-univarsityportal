"use client";

import { EventCard } from "@/components/ui/event-card";
import { FileUploadDropzone } from "@/components/ui/file-upload-dropzone";

/**
 * @typedef {object} EventCreatePreviewSidebarProps
 * @property {object} form
 * @property {(file: File) => void} [onImageSelect]
 */

export function EventCreatePreviewSidebar({ form, onImageSelect }) {
  const urgencyLabel = form.eventStatus || "Upcoming";
  const timeLabel = form.previewTime || (form.startTime && form.endTime ? `${form.startTime} ~ ${form.endTime}` : "Time");
  const locationLabel = form.venueName && form.address ? `${form.venueName}, ${form.address}` : "Location";

  return (
    <div className="flex w-full flex-col gap-5 xl:w-[506px] xl:shrink-0">
      <h2 className="text-card-title-1 text-gray-10 px-1">Card Preview</h2>
      <div className="w-full max-w-[380px] xl:max-w-none">
        <EventCard
          imageSrc={form.previewImageSrc || "/images/event-thumb-1.jpg"}
          category={form.eventCategory || "Category"}
          urgencyLabel={urgencyLabel}
          title={form.eventTitle || "Event Title"}
          date={form.date || "Date"}
          time={timeLabel}
          location={locationLabel}
          rsvpCount={form.registrationTotal || 0}
          href="#"
        />
      </div>
      <FileUploadDropzone 
        title="Upload Event Image"
        onFileSelect={onImageSelect}
      />
    </div>
  );
}
