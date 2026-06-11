import Image from "next/image";
import Link from "next/link";
import { GraduationCap, MoreVertical, Users } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SpaceCardProps {
  emblemSrc: string;
  title: string;
  members: number;
  executive: string;
  hasNotification?: boolean;
  href?: string;
  className?: string;
}

export function SpaceCard({
  emblemSrc,
  title,
  members,
  executive,
  hasNotification = false,
  href,
  className,
}: SpaceCardProps) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col gap-5 rounded-lg border border-border bg-white p-3",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-3 px-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <div className="relative flex w-fit items-end gap-1">
              <div className="relative h-20 w-20 overflow-hidden">
                <Image
                  src={emblemSrc}
                  alt={`${title} emblem`}
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
              {hasNotification && (
                <span
                  className="absolute -bottom-0.5 right-0 size-6 rounded-full border-[3px] border-white bg-accent-red"
                  aria-label="Notification"
                />
              )}
            </div>
            <h3 className="text-card-title-lg text-gray-10">{title}</h3>
          </div>
          <button
            type="button"
            className="shrink-0 py-2.5 text-gray-5 hover:text-gray-10"
            aria-label="Space options"
          >
            <MoreVertical className="size-icon-md" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-1 items-center gap-3 py-1.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface p-1.5">
              <Users className="size-5 text-gray-10" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-tag-1 text-gray-5">Members</span>
              <span className="text-card-title-2 text-gray-10">{members}</span>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-3 py-1.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface p-1.5">
              <GraduationCap className="size-5 text-gray-10" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-tag-1 text-gray-5">Executive</span>
              <span className="text-card-title-2 text-gray-10">{executive}</span>
            </div>
          </div>
        </div>
      </div>

      {href ? (
        <Link
          href={href}
          className="mt-auto inline-flex w-full items-center justify-center rounded-md border border-border bg-surface px-4 py-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
        >
          Access Portal
        </Link>
      ) : (
        <span
          className="mt-auto inline-flex w-full cursor-not-allowed items-center justify-center rounded-md border border-border bg-surface px-4 py-3 text-button-1 text-gray-5"
          aria-disabled="true"
          title="Space portal not available yet"
        >
          Access Portal
        </span>
      )}
    </article>
  );
}
