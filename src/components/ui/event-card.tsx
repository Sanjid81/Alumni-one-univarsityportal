import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";

export interface EventCardProps {
  imageSrc: string;
  category: string;
  urgencyLabel: string;
  title: string;
  date: string;
  time: string;
  location: string;
  rsvpCount: number;
  href: string;
  className?: string;
}

export function EventCard({
  imageSrc,
  category,
  urgencyLabel,
  title,
  date,
  time,
  location,
  rsvpCount,
  href,
  className,
}: EventCardProps) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col gap-4 rounded-lg border border-border bg-white p-3",
        className,
      )}
    >
      <div className="relative aspect-[356/190] w-full shrink-0 overflow-hidden rounded-md">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 369px"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-3 pl-2">
          <Tag variant="career">{category}</Tag>
          <Tag variant="urgency">{urgencyLabel}</Tag>
        </div>

        <div className="flex flex-1 flex-col gap-3 pl-2">
          <h3 className="line-clamp-2 text-card-title-1 text-gray-10">{title}</h3>

          <div className="flex items-center gap-1.5 text-body-3 text-gray-5">
            <Clock className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
            <span>{date}</span>
            <span className="text-border" aria-hidden>
              |
            </span>
            <span>{time}</span>
          </div>

          <div className="flex items-start gap-1.5 text-body-3 text-gray-5">
            <MapPin className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden />
            <span>{location}</span>
          </div>

          <div className="flex items-center gap-1.5 text-body-3 text-gray-5">
            <Users className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
            <span>{rsvpCount} RSVP&apos;d</span>
          </div>
        </div>

        <Link
          href={href}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
        >
          Manage Event
          <ArrowRight className="size-icon-md" strokeWidth={1.5} />
        </Link>
      </div>
    </article>
  );
}
