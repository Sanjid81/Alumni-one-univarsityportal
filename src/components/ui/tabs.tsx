"use client";

import { cn } from "@/lib/cn";

export interface TabOption<T extends string = string> {
  value: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  variant?: "default" | "primary";
}

export function Tabs<T extends string>({
  options,
  value,
  onChange,
  className,
  variant = "default",
}: TabsProps<T>) {
  return (
    <div
      className={cn("flex items-start gap-6", className)}
      role="tablist"
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex flex-col gap-4 pb-0 transition-colors",
              variant === "primary" && isActive && "text-card-title-2 text-primary-blue",
              variant === "primary" && !isActive && "text-body-1 text-gray-10 hover:text-primary-blue",
              variant === "default" && isActive && "text-card-title-2 text-gray-10",
              variant === "default" && !isActive && "text-body-1 text-gray-5 hover:text-gray-10",
            )}
          >
            {option.label}
            {isActive && (
              <span
                className={cn(
                  "w-full rounded-full",
                  variant === "primary" ? "h-tab-indicator bg-primary-blue" : "h-0.5 bg-gray-10",
                )}
                aria-hidden
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
