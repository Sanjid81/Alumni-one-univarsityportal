/**
 * @typedef {object} CardProps
 * @property {import('react').ReactNode} children
 * @property {string} className [optional]
 */

/**
 * @typedef {object} CardHeaderProps
 * @property {string} title
 * @property {string} titleHref [optional]
 * @property {string} description [optional]
 * @property {import('react').ReactNode} action [optional]
 * @property {string} className [optional]
 */

import Link from "next/link";
import { cn } from "@/lib/cn";
export function Card({ children, className }) {
    return (<div className={cn("rounded-md bg-white p-5", className)}>
      {children}
    </div>);
}
export function CardHeader({ title, titleHref, description, action, className, }) {
    const titleElement = (<h2 className="text-card-title-1 text-gray-10">{title}</h2>);
    return (<div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex flex-col gap-1">
        {titleHref ? (<Link href={titleHref} className="w-fit transition-colors hover:text-gray-10/80">
            {titleElement}
          </Link>) : (titleElement)}
        {description && (<p className="text-body-3 text-gray-5">{description}</p>)}
      </div>
      {action}
    </div>);
}
