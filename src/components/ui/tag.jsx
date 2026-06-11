/**
 * @typedef {"career" | "urgency"} TagVariant
 */

/**
 * @typedef {object} TagProps
 * @property {TagVariant} variant
 * @property {import('react').ReactNode} children
 * @property {string} className [optional]
 */

import { cn } from "@/lib/cn";
const variantStyles = {
    career: "bg-icon-bg-orange text-accent-orange",
    urgency: "bg-icon-bg-purple text-accent-purple",
};
export function Tag({ variant, children, className }) {
    return (<span className={cn("inline-flex items-center rounded-full px-[7px] py-1 text-caption-2 uppercase tracking-wide", variantStyles[variant], className)}>
      {children}
    </span>);
}
