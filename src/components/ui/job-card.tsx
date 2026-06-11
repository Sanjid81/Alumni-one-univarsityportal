import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";
import type { JobRecord } from "@/features/careers-hub/types";

const levelLabels: Record<JobRecord["level"], string> = {
  "entry-level": "Entry Level",
  intermediate: "Intermediate",
  expert: "Expert",
};

interface JobCardProps {
  job: JobRecord;
  modeLabel?: string;
  className?: string;
}

export function JobCard({ job, modeLabel = "On-Site", className }: JobCardProps) {
  return (
    <article
      className={cn(
        "flex h-full w-full flex-col gap-5 rounded-lg border border-border bg-white p-3",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-4 px-2">
        <div className="flex flex-col gap-2.5">
          <div className="relative h-20 w-[113px] overflow-hidden">
            <Image
              src={job.logoSrc}
              alt={`${job.companyName} logo`}
              fill
              className="object-contain object-left"
              sizes="113px"
            />
          </div>
          <h3 className="text-card-title-1 leading-[1.5] text-gray-10">{job.title}</h3>
        </div>

        <div className="flex flex-wrap gap-3">
          <Tag variant="career">{levelLabels[job.level]}</Tag>
          <Tag variant="urgency">{modeLabel}</Tag>
        </div>

        <p className="line-clamp-3 flex-1 text-body-2 text-gray-5">{job.description}</p>
      </div>

      <div className="mt-auto flex flex-col gap-2.5">
        <hr className="border-border" />
        <div className="flex items-center justify-between gap-4">
          {job.salary.type === "fixed" ? (
            <p className="shrink-0 whitespace-nowrap">
              <span className="text-card-title-1 text-gray-10">৳ {job.salary.amount}</span>
              <span className="text-body-2 text-gray-5">/mo</span>
            </p>
          ) : (
            <p className="shrink-0 text-card-title-1 text-gray-10">{job.salary.label}</p>
          )}
          <button
            type="button"
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey"
          >
            Apply Now
            <ChevronRight className="size-icon-md" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
