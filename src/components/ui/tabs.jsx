/**
 * @typedef {object} TabOption
 * @property {T} value
 * @property {string} label
 */

/**
 * @typedef {object} TabsProps
 * @property {readonly TabOption<T>[]} options
 * @property {T} value
 * @property {(value: T) => void} onChange
 * @property {string} className [optional]
 * @property {"default" | "primary"} variant [optional]
 */

"use client";
import { cn } from "@/lib/cn";
export function Tabs({ options, value, onChange, className, variant = "default", }) {
    return (<div className={cn("flex items-start gap-4 sm:gap-6 overflow-x-auto whitespace-nowrap pb-1 no-scrollbar w-full", className)} role="tablist">
      {options.map((option) => {
            const isActive = option.value === value;
            return (<button key={option.value} type="button" role="tab" aria-selected={isActive} onClick={() => onChange(option.value)} className={cn("flex flex-col gap-3 sm:gap-4 pb-0 transition-colors shrink-0 text-nowrap select-none", variant === "primary" && isActive && "text-card-title-2 text-primary-blue", variant === "primary" && !isActive && "text-body-1 text-gray-10 hover:text-primary-blue", variant === "default" && isActive && "text-card-title-2 text-gray-10", variant === "default" && !isActive && "text-body-1 text-gray-5 hover:text-gray-10")}>
            {option.label}
            {isActive && (<span className={cn("w-full rounded-full", variant === "primary" ? "h-tab-indicator bg-primary-blue" : "h-0.5 bg-gray-10")} aria-hidden/>)}
          </button>);
        })}
    </div>);
}
