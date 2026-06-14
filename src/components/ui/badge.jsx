/**
 * @typedef {"pending" | "active" | "rejected" | "count"} BadgeVariant
 */

/**
 * @typedef {object} BadgeProps
 * @property {BadgeVariant} variant
 * @property {import('react').ReactNode} children
 * @property {string} className [optional]
 * @property {"dot" | "pill"} appearance [optional]
 */

import { cn } from "@/lib/cn";
const variantStyles = {
    pending: "text-accent-orange",
    active: "text-accent-green",
    rejected: "text-accent-red",
    count: "rounded-full border border-border bg-white px-2 py-0.5 text-caption-2 text-gray-10 normal-case tracking-normal",
};
const pillStyles = {
    pending: "rounded-[10px] bg-icon-bg-orange px-[7px] py-1 text-accent-orange",
    active: "rounded-[10px] bg-icon-bg-green px-[7px] py-1 text-accent-green",
    rejected: "rounded-[10px] bg-surface px-[7px] py-1 text-accent-red",
};
const dotColors = {
    pending: "bg-accent-orange",
    active: "bg-accent-green",
    rejected: "bg-accent-red",
};

export function Badge({ variant, children, className, appearance = "dot", }) {
    if (variant === "count") {
        return (<span className={cn(variantStyles.count, className)}>{children}</span>);
    }

    const indicator = variant === "rejected" ? (
        <svg className="size-2 shrink-0 text-accent-red" fill="none" viewBox="0 0 8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" />
        </svg>
    ) : (
        <span className={cn("shrink-0 rounded-full", appearance === "pill" ? "size-2" : "size-1.5", dotColors[variant])} aria-hidden/>
    );

    return (<span className={cn("inline-flex items-center gap-1.5 text-tag-1", appearance === "pill" ? pillStyles[variant] : variantStyles[variant], className)}>
      {indicator}
      {children}
    </span>);
}
