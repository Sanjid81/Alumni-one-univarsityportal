"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { actionMenuItems } from "@/lib/action-menu-items";
import { cn } from "@/lib/cn";

interface ActionMenuProps {
  label: string;
  className?: string;
}

export function ActionMenu({ label, className }: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      const target = event.target;
      if (
        containerRef.current &&
        target instanceof Node &&
        !containerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        className="text-gray-5 hover:text-gray-10"
        aria-label={`Actions for ${label}`}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <MoreHorizontal className="size-icon-md" strokeWidth={1.5} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 min-w-[108px] rounded-md border border-border bg-white px-2.5 py-1.5 shadow-menu">
          {actionMenuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className={cn(
                  "flex w-full items-center gap-1.5 py-1 text-left text-tag-1 text-gray-5 transition-colors hover:text-gray-10",
                  index < actionMenuItems.length - 1 &&
                    "border-b border-border/50 pb-1.5",
                )}
                onClick={() => setOpen(false)}
              >
                <Icon className="size-3 shrink-0" strokeWidth={1.5} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
