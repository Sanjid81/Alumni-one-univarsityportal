/**
 * @typedef {object} DetailRowProps
 * @property {import('react').ReactNode} icon
 * @property {string} label
 * @property {import('react').ReactNode} children
 * @property {string} className [optional]
 * @property {boolean} isLast [optional]
 */

import { cn } from "@/lib/cn";
export function DetailRow({ icon, label, children, className, isLast = false, }) {
    return (<div className={cn("flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 pb-4 pt-4", !isLast && "border-b border-border", className)}>
      <div className="flex w-full sm:max-w-[150px] shrink-0 items-center gap-1.5 text-menu-2 text-gray-5">
        <span className="shrink-0" aria-hidden>
          {icon}
        </span>
        <span>{label}</span>
      </div>
      <div className="min-w-0 flex-1 text-body-2 text-gray-10">{children}</div>
    </div>);
}
