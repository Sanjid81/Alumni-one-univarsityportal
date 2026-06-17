/**
 * @typedef {object} EventCardProps
 * @property {string} imageSrc
 * @property {string} category
 * @property {string} urgencyLabel
 * @property {string} title
 * @property {string} date
 * @property {string} time
 * @property {string} location
 * @property {number} rsvpCount
 * @property {string} href
 * @property {string} className [optional]
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";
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
}) {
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
          <Tag variant="career" className="text-[12px]">{category}</Tag>
          <Tag variant="urgency" className="text-[12px]">{urgencyLabel}</Tag>
        </div>

        <div className="flex flex-1 flex-col gap-3 pl-2">
          <h3 className="line-clamp-2 text-card-title-1 text-gray-10">
            {title}
          </h3>

          <div className="flex items-center gap-1.5 text-body-3 text-gray-5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.72222 12.9444C10.1587 12.9444 12.9444 10.1587 12.9444 6.72222C12.9444 3.28578 10.1587 0.5 6.72222 0.5C3.28578 0.5 0.5 3.28578 0.5 6.72222C0.5 10.1587 3.28578 12.9444 6.72222 12.9444Z"
                stroke="#4B5AF5"
              />
              <path
                d="M6.72498 2.98877L6.72461 6.72484L9.36264 9.36288"
                stroke="#4B5AF5"
              />
            </svg>
            <span>{date}</span>
            <span className="text-border" aria-hidden>
              |
            </span>
            <span>{time}</span>
          </div>

          <div className="flex items-start gap-1.5 text-body-3 text-gray-5 ml-[-2px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              
            >
              <g clip-path="url(#clip0_414_2527)">
                <path
                  d="M8 14.6668C8 14.6668 13 10.6668 13 6.3335C13 3.57206 10.7614 1.3335 8 1.3335C5.23857 1.3335 3 3.57206 3 6.3335C3 10.6668 8 14.6668 8 14.6668Z"
                  stroke="#4B5AF5"
                />
                <path
                  d="M8 8.3335C9.10457 8.3335 10 7.43806 10 6.3335C10 5.22893 9.10457 4.3335 8 4.3335C6.89543 4.3335 6 5.22893 6 6.3335C6 7.43806 6.89543 8.3335 8 8.3335Z"
                  stroke="#4B5AF5"
                />
              </g>
              <defs>
                <clipPath id="clip0_414_2527">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>

            <span>{location}</span>
          </div>

          <div className="flex items-center gap-1.5 text-body-3 text-gray-5">
            {/* <Users className="size-4 shrink-0" strokeWidth={1.5} aria-hidden/> */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.33398 2.66675H3.66732C3.66732 2.66675 4.00065 4.33341 5.66732 4.33341C7.33398 4.33341 7.66732 2.66675 7.66732 2.66675H14.6673V13.3334H7.66732C7.66732 13.3334 7.33398 11.6667 5.66732 11.6667C4.00065 11.6667 3.66732 13.3334 3.66732 13.3334H1.33398V2.66675Z"
                stroke="#4B5AF5"
              />
              <path d="M5.66797 6.3335V7.00016" stroke="#4B5AF5" />
              <path d="M5.66797 9V9.66667" stroke="#4B5AF5" />
              <path d="M8.33398 7H12.0007" stroke="#4B5AF5" />
              <path d="M8.33398 9H12.0007" stroke="#4B5AF5" />
            </svg>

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
