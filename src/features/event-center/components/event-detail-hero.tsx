import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronDown, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import type { EventDetail } from "@/features/event-center/types";

interface EventDetailHeroProps {
  event: EventDetail;
}

export function EventDetailHero({ event }: EventDetailHeroProps) {
  return (
    <div className="flex flex-col gap-8 rounded-md bg-white p-8 lg:flex-row lg:items-stretch lg:gap-12">
      <div className="flex flex-1 flex-col gap-8">
        <Link
          href="/event-center"
          className="inline-flex w-fit items-center gap-2 text-button-1 text-gray-10 transition-colors hover:text-gray-10/80"
        >
          <ArrowLeft className="size-icon-md" strokeWidth={1.5} aria-hidden />
          Back
        </Link>

        <div className="flex flex-1 flex-col justify-center gap-8">
          <div className="flex flex-col gap-4">
            <Tag variant="urgency">{event.statusLabel}</Tag>
            <div className="flex flex-col gap-3">
              <h1 className="text-title-1 text-gray-10">{event.title}</h1>
              <p className="text-body-1 text-gray-5">{event.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/event-center/${event.id}/edit`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gray-10 px-4 py-3 text-button-1 text-white transition-colors hover:bg-gray-10/90"
            >
              <Pencil className="size-icon-md" strokeWidth={1.5} />
              Edit Event
            </Link>
            <Button variant="secondary" className="border bg-white">
              More Options
              <ChevronDown className="size-icon-md" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>

      <div className="relative aspect-[356/190] w-full min-h-[190px] flex-1 overflow-hidden rounded-md lg:aspect-auto lg:min-h-0 lg:min-w-0 lg:self-stretch">
        <Image
          src={event.heroImageSrc}
          alt={event.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  );
}
