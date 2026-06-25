/**
 * @typedef {object} JobCardProps
 * @property {JobRecord} job
 * @property {string} modeLabel [optional]
 * @property {string} className [optional]
 */

import Image from "next/image";
import { ChevronRight, Briefcase } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";
const levelLabels = {
    "entry-level": "Entry Level",
    intermediate: "Intermediate",
    expert: "Expert",
};
export function JobCard({ job, modeLabel = "On-Site", className }) {
    return (<article className={cn("flex h-full w-full flex-col gap-5 rounded-lg border border-border bg-white p-3", className)}>
      <div className="flex flex-1 flex-col gap-4 px-2">
        <div className="flex flex-col gap-2.5">
          {job.logoSrc ? (
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-border">
              <Image src={job.logoSrc} alt={`${job.companyName} logo`} fill className="object-cover" sizes="48px"/>
            </div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent-blue/20 bg-accent-blue/10 text-accent-blue shrink-0">
              <Briefcase className="size-6" strokeWidth={1.5} />
            </div>
          )}
          <h3 className="text-card-title-1 leading-[1.5] text-gray-10">{job.title}</h3>
        </div>

        <div className="flex flex-wrap gap-3">
          <Tag variant="career" className='text-[12px] uppercase'>{job.jobType || levelLabels[job.level] || (job.employmentType === "full-time" ? "Full Time" : "Part Time")}</Tag>
          <Tag variant="urgency" className='text-[12px] uppercase'>{job.jobMode || modeLabel}</Tag>
        </div>

        <p className="line-clamp-3 flex-1 text-body-2 text-gray-5">{job.description}</p>
      </div>

      <div className="mt-auto flex flex-col gap-2.5">
        <hr className="border-border"/>
        <div className="flex items-center justify-between gap-4">
          {job.salary.type === "fixed" ? (<p className="shrink-0 whitespace-nowrap">
              <span className="text-card-title-1 text-[14px] text-gray-10">৳ {job.salary.amount}</span>
              <span className="text-body-2 text-gray-5 text-[14px]">/mo</span>
            </p>) : (<p className="shrink-0 text-card-title-1 text-[14px] text-gray-10 ">{job.salary.label}</p>)}
          {job.applyLink ? (
            <a href={job.applyLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-surface px-2 sm:px-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey text-nowrap text-[14px]">
              {job.applyText || "View More"}
              <ChevronRight className="size-icon-md" strokeWidth={1.5}/>
            </a>
          ) : (
            <button type="button" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-surface px-2 sm:px-3 text-button-1 text-gray-10 transition-colors hover:bg-neutral-grey text-nowrap text-[14px]">
              {job.applyText || "View More"}
              <ChevronRight className="size-icon-md" strokeWidth={1.5}/>
            </button>
          )}
        </div>
      </div>
    </article>);
}
