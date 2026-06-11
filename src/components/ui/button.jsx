"use client";

/**
 * @typedef {"primary" | "secondary" | "ghost"} ButtonVariant
 */

/**
 * @typedef {object} ButtonProps
 * @property {ButtonVariant} variant [optional]
 * @property {import('react').ReactNode} children
 */

/**
 * @typedef {object} ButtonLinkProps
 * @property {string} href
 * @property {ButtonVariant} variant [optional]
 * @property {string} className [optional]
 * @property {import('react').ReactNode} children
 */

/**
 * @typedef {object} SplitButtonProps
 * @property {string} label
 * @property {string} href [optional]
 * @property {() => void} onPrimaryClick [optional]
 * @property {() => void} onDropdownClick [optional]
 * @property {string} className [optional]
 */

import Link from "next/link";
import { cn } from "@/lib/cn";
function buttonClassName(variant, className) {
    return cn("inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-button-1 transition-colors", variant === "primary" && "bg-gray-10 text-white hover:bg-gray-10/90", variant === "secondary" &&
        "border border-border bg-surface text-gray-10 hover:bg-neutral-grey", variant === "ghost" &&
        "border border-border bg-surface text-gray-10 hover:bg-neutral-grey", className);
}
export function Button({ variant = "primary", className, children, onClick, ...props }) {
    const handleDefaultClick = (e) => {
        if (typeof window !== "undefined") {
            const buttonText = e.currentTarget.textContent?.trim() || "Button";
            alert(`Clicked: ${buttonText}`);
        }
    };

    return (<button type="button" className={buttonClassName(variant, className)} onClick={onClick || handleDefaultClick} {...props}>
      {children}
    </button>);
}
export function ButtonLink({ href, variant = "primary", className, children, }) {
    return (<Link href={href} className={buttonClassName(variant, className)}>
      {children}
    </Link>);
}
export function SplitButton({ label, href, onPrimaryClick, onDropdownClick, className, }) {
    const handleDefaultPrimaryClick = () => {
        if (typeof window !== "undefined") {
            alert(`Clicked: ${label}`);
        }
    };

    const handleDefaultDropdownClick = () => {
        if (typeof window !== "undefined") {
            alert(`Opened options for: ${label}`);
        }
    };

    return (<div className={cn("inline-flex items-stretch overflow-hidden rounded-md bg-gray-10", className)}>
      {href ? (<Link href={href} className="px-4 py-3 text-button-1 text-white hover:bg-gray-10/90">
          {label}
        </Link>) : (<button type="button" onClick={onPrimaryClick || handleDefaultPrimaryClick} className="px-4 py-3 text-button-1 text-white hover:bg-gray-10/90">
          {label}
        </button>)}
      <div className="w-px self-stretch bg-gray-5/60" aria-hidden/>
      <button type="button" onClick={onDropdownClick || handleDefaultDropdownClick} className="flex items-center justify-center px-3 py-3 text-white hover:bg-gray-10/90" aria-label={`${label} options`}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
          <path d="M4.5 7.5L9 12L13.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>);
}

