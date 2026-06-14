/**
 * @typedef {object} SegmentedControlOption
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {object} SegmentedControlProps
 * @property {SegmentedControlOption[]} options
 * @property {string} value
 * @property {(value) => void} onChange
 * @property {string} className [optional]
 */

"use client";
import { cn } from "@/lib/cn";
export function SegmentedControl({ options, value, onChange, className, }) {
    return (<div className={cn("inline-flex gap-0.5 rounded-md border border-border bg-surface p-1", className)} role="tablist">
      {options.map((option) => {
            const isActive = option.value === value;
            return (<button key={option.value} type="button" role="tab" aria-selected={isActive} onClick={() => onChange(option.value)} className={cn("rounded-tab px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-body-1 transition-colors cursor-pointer", isActive
                    ? "border border-border bg-white text-gray-10"
                    : "text-gray-5 hover:text-gray-10")}>
            {option.label}
          </button>);
        })}
    </div>);
}
